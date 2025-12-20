import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";


export default function LiteratureResult() {
  const [results, setResults] = useState();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.document.title = "Literature Results"
    const saved = localStorage.getItem("literatureData");
  
    if (saved) {
      const parsed = JSON.parse(saved);
      setResults(parsed.results || []);
    }
  }, []);

  if (!results || results.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg bg-gray-50">
        No literature data available.
      </div>
    );
  }

  const paper = results[currentIndex];
  const handlePrev = () => currentIndex > 0 && setCurrentIndex((prev) => prev - 1);
  const handleNext = () =>
    currentIndex < results.length - 1 && setCurrentIndex((prev) => prev + 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-900 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Literature Explorer
          </h1>
          <p className="text-gray-500 mt-2">
            {currentIndex + 1} of {results.length} papers
          </p>
        </div>

        {/* Literature Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={paper.result_id || currentIndex}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-md border border-gray-100 p-8"
          >
            {/* Title */}
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 leading-tight">
              {paper.title || "Untitled Paper"}
            </h2>

            {/* Basic Info */}
            <div className="text-sm text-gray-500 mb-6 grid sm:grid-cols-2 gap-x-6 gap-y-2">
              <p>
                <strong>Authors:</strong>{" "}
                {paper?.authors || "N/A"}
              </p>
              <p>
                <strong>Publication Info:</strong>{" "}
                {paper.publication_info || "N/A"}
              </p>
              <p>
                <strong>Cited By:</strong>{" "}
                {paper.cited_by || 0}
              </p>
              <p>
                <strong>Language:</strong>{" "}
                {paper.language || "N/A"}
              </p>
            </div>

            {/* Snippet */}
            {paper.snippet && (
              <p className="text-gray-700 text-base leading-relaxed mb-8">
                {paper.snippet}
              </p>
            )}

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              {paper.link && (
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-white font-medium shadow-md
                    bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all"
                >
                  <FiExternalLink /> View Paper
                </a>
              )}

              {paper.related_pages && (
                <a
                  href={paper.related_pages}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-indigo-600 border border-indigo-400 
                    font-medium hover:bg-indigo-50 transition-all"
                >
                  Related Works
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
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border transition-all ${currentIndex === 0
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
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border transition-all ${currentIndex === results.length - 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed bg-gray-100"
                : "text-gray-700 border-gray-300 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
          >
            Next <FiArrowRight />
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm py-10">
          Data from Google Scholar.
        </div>
      </div>
    </div>
  );
}
