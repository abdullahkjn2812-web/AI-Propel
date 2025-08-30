import React from 'react';
import logo from './assets/logo.png';
import  Navbar  from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA'
import Footer from './components/Footer';


function App() {
  return (
    <>
      <style>{`
        body {
            font-family: 'Inter', sans-serif;
            scroll-behavior: smooth;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        .hero-glow::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 60rem;
            height: 40rem;
            background-image: radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent 60%);
            transform: translate(-30%, -40%);
            filter: blur(120px);
            z-index: 0;
            pointer-events: none;
        }

        .cta-button {
            transition: all 0.3s ease;
        }
        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(99, 102, 241, 0.2), 0 4px 8px rgba(0, 0, 0, 0.05);
        }
        
        .feature-card {
            transition: all 0.3s ease;
        }
        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
            border-color: #c7d2fe;
        }

        .step-connector {
            position: absolute;
            left: 2rem;
            top: 4rem;
            bottom: -2rem;
            width: 2px;
            background-image: linear-gradient(to bottom, #cbd5e1 0%, #cbd5e1 50%, transparent 50%);
            background-size: 1px 12px;
            z-index: 0;
        }
        .step-card:last-child .step-connector {
            display: none;
        }
        @media (min-width: 640px) { /* sm breakpoint */
            .step-connector {
                top: 4rem;
                bottom: 0;
            }
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { opacity:0; animation: fadeIn 0.5s ease-out forwards; }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
      `}</style>
      <div className="bg-white text-slate-800">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;