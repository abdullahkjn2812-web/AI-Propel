import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, beforeEach, describe, it, mock } from 'node:test';
import bcrypt from 'bcryptjs';
import express from 'express';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { otpLimiter } from '../middlewares/rateLimiter.js';
import { UserOtp } from '../models/usersotp.js';

const mongoUri = process.env.OTP_TEST_MONGO_URI;
const dbName = `ai_propel_otp_test_${randomUUID().replaceAll('-', '')}`;
const code = '123456';

describe('OTP authentication routes', { skip: !mongoUri && 'Set OTP_TEST_MONGO_URI to run against test MongoDB' }, () => {
    const emails = [];
    let server;

    before(async () => {
        mock.method(nodemailer, 'createTransport', () => ({
            sendMail: async (message) => { emails.push(message); }
        }));
        const { Authentication } = await import('../routes/authentication.js');
        await mongoose.connect(mongoUri, { dbName, serverSelectionTimeoutMS: 3000 });
        await UserOtp.init();
        const app = express();
        app.use(express.json());
        app.use('/api', Authentication);
        server = await new Promise((resolve, reject) => {
            const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
            listener.once('error', reject);
        });
    });

    beforeEach(() => otpLimiter.resetKey('127.0.0.1'));

    after(async () => {
        try {
            if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
            if (mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
        } finally {
            await mongoose.disconnect();
            mock.restoreAll();
        }
    });

    async function request(action, email, otp) {
        const response = await fetch(`http://127.0.0.1:${server.address().port}/api/auth/${action}-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp })
        });
        return { status: response.status, ...await response.json() };
    }

    async function seedOtp(email) {
        await UserOtp.collection.insertOne({
            email,
            otp: await bcrypt.hash(code, 4),
            createdAt: new Date(),
            expireAt: new Date(Date.now() + 120_000)
        });
    }

    it('issues one OTP for concurrent send requests and verifies it during cooldown', async () => {
        const email = 'fresh@example.test';
        const sends = await Promise.all([request('send', email), request('resend', email)]);
        assert.deepEqual(sends.map(result => result.status).sort(), [200, 429]);
        const sent = emails.filter(message => message.to === email);
        assert.equal(sent.length, 1);
        const otp = sent[0].html.match(/<b>(\d{6})<\/b>/)[1];
        assert.equal((await request('verify', email, otp)).success, true);
        assert.equal((await request('verify', email, otp)).success, false);
        assert.equal((await request('resend', email)).status, 429);
    });

    it('accepts an older-format OTP only once even with concurrent verification', async () => {
        const email = 'legacy@example.test';
        await seedOtp(email);
        const results = await Promise.all([request('verify', email, code), request('verify', email, code)]);
        assert.equal(results.filter(result => result.success).length, 1);
    });

    it('counts simultaneous failures and retains cooldown after the fifth failure', async () => {
        const email = 'attempts@example.test';
        await seedOtp(email);
        const failures = await Promise.all(Array.from({ length: 5 }, () => request('verify', email, '654321')));
        assert.equal(failures.filter(result => result.message === 'Invalid OTP').length, 4);
        assert.equal(failures.filter(result => result.status === 429).length, 1);
        assert.equal((await UserOtp.findOne({ email })).attempts, 5);

        // Exercise the per-code lock independently of the shared per-IP rate limiter.
        otpLimiter.resetKey('127.0.0.1');
        assert.equal((await request('verify', email, code)).status, 429);
        assert.equal((await request('resend', email)).status, 429);
        await UserOtp.updateOne({ email }, { createdAt: new Date(Date.now() - 60_000) });
        assert.equal((await request('resend', email)).success, true);
        assert.equal((await UserOtp.findOne({ email })).attempts, 0);
    });
});
