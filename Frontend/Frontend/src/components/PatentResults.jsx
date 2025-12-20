import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { BsFilePdf } from "react-icons/bs";

export default function PatentResult() {
  const [results, setResults] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Load patent data from localStorage
    window.document.title = "Patent Results"
    const saved = localStorage.getItem("patentData");
  
    if (saved) {
      const parsed = JSON.parse(saved);
      setResults(parsed.results || []);
    }
  }, []);

  if (!results || results.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg bg-gray-50">
        No patent data available.
      </div>
    );
  }

  const patent = results[currentIndex];

  const handlePrev = () => currentIndex > 0 && setCurrentIndex((prev) => prev - 1);
  const handleNext = () =>
    currentIndex < results.length - 1 && setCurrentIndex((prev) => prev + 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-900 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Patent Results
          </h1>
          <p className="text-gray-500 mt-2">
            {currentIndex + 1} of {results.length} patents
          </p>
        </div>

        {/* Patent Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={patent.patent_id || currentIndex}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-md border border-gray-100 p-8"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 leading-tight">
              {patent.title || "Untitled Patent"}
            </h2>

            <div className="text-sm text-gray-500 mb-6 grid sm:grid-cols-2 gap-x-6 gap-y-2">
              <p><strong>Publication #:</strong> {patent.publication_number ?? "N/A"}</p>
              <p><strong>Inventor:</strong> {patent.inventor ?? "N/A"}</p>
              <p><strong>Assignee:</strong> {patent.assignee ?? "N/A"}</p>
              <p><strong>Priority Date:</strong> {patent.priority_date ?? "N/A"}</p>
              <p><strong>Filing Date:</strong> {patent.filing_date ?? "N/A"}</p>
              <p><strong>Grant Date:</strong> {patent.grant_date ?? "N/A"}</p>
              <p><strong>Language:</strong> {patent.language ?? "N/A"}</p>
            </div>

            {patent.thumbnail && (
              <div className="flex justify-center mb-6">
                <img
                  src={patent.thumbnail}
                  alt={patent.title || "Patent Image"}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-4 max-h-80 object-contain"
                />
              </div>
            )}

            {patent.snippet && (
              <p className="text-gray-700 text-base leading-relaxed mb-8">
                {patent.snippet}
              </p>
            )}

            {patent.country_status && Object.keys(patent.country_status).length > 0 && (
              <div className="bg-indigo-50 rounded-xl p-4 mb-8 border border-indigo-100">
                <h3 className="font-medium text-indigo-700 mb-2">🌍 Country Status</h3>
                <ul className="list-disc ml-5 text-sm text-gray-700">
                  {Object.entries(patent.country_status).map(([country, status]) => (
                    <li key={country}>
                      {country}: <span className="uppercase font-semibold">{status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(patent.figures) && patent.figures.length > 0 && (
              <div className="mb-8">
                <h3 className="font-medium text-indigo-700 mb-3">🖼️ Figures</h3>
                <div className="flex overflow-x-auto gap-3 pb-3">
                  {patent.figures.slice(0, 6).map((fig, i) => (
                    <img
                      key={i}
                      src={fig.thumbnail || fig.image || "https://via.placeholder.com/100"}
                      alt={`Figure ${i + 1}`}
                      className="w-24 h-24 object-cover rounded-lg border border-gray-200 hover:shadow-sm transition-all"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              {patent.patent_link && (
                <a
                  href={patent.patent_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-white font-medium shadow-md 
                             bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all"
                >
                  <FiExternalLink /> View Patent
                </a>
              )}

              {patent.pdf && (
                <a
                  href={patent.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-indigo-600 border border-indigo-400 
                             font-medium hover:bg-indigo-50 transition-all"
                >
                  <BsFilePdf /> View PDF
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-10">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border transition-all ${
              currentIndex === 0
                ? "text-gray-400 border-gray-200 cursor-not-allowed bg-gray-100"
                : "text-gray-700 border-gray-300 hover:bg-indigo-50 hover:text-indigo-700"
            }`}
          >
            <FiArrowLeft /> Previous
          </button>

          <span className="text-gray-600 text-sm font-medium">
            {currentIndex + 1} / {results.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIndex === results.length - 1}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border transition-all ${
              currentIndex === results.length - 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed bg-gray-100"
                : "text-gray-700 border-gray-300 hover:bg-indigo-50 hover:text-indigo-700"
            }`}
          >
            Next <FiArrowRight />
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm py-10">
          Data from Google Patents.
        </div>
      </div>
    </div>
  );
}
