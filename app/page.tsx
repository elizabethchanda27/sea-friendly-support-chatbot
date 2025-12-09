"use client";

import { useState } from "react";
import Chatbot from "@/components/Chatbot";
import LanguageSelector from "@/components/LanguageSelector";
import InterpreterRequest from "@/components/InterpreterRequest";
import { getTranslation, translations } from "@/data/languages";
import { Languages } from "lucide-react";

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [showInterpreter, setShowInterpreter] = useState(false);

  const currentTranslations = translations[language] || translations.en;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-primary-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary-900 mb-1">
                {getTranslation(language, "mychartSupport")}
              </h1>
              <p className="text-lg text-gray-600">
                {getTranslation(language, "welcome")} - Southeast Asian
                Community
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <LanguageSelector
                selectedLanguage={language}
                onLanguageChange={setLanguage}
                currentLanguageTranslations={currentTranslations}
              />
              <button
                onClick={() => setShowInterpreter(true)}
                className="flex items-center justify-center gap-2 bg-primary-600 text-white rounded-xl px-6 py-3 hover:bg-primary-700 transition-colors shadow-sm font-medium text-lg min-h-[60px]"
                aria-label="Request interpreter"
              >
                <Languages className="w-6 h-6" />
                <span>{getTranslation(language, "requestInterpreter")}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Info Banner */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl p-6 mb-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-2">
              {getTranslation(language, "welcomeMessage") ||
                "Welcome to Your Health Support"}
            </h2>
            <p className="text-lg opacity-95">
              {getTranslation(language, "welcomeDescription") ||
                "Get help understanding your MyChart results, test meanings, and health information in your language with cultural context."}
            </p>
          </div>

          {/* Chatbot Container */}
          <div className="h-[calc(100vh-280px)] min-h-[600px]">
            <Chatbot language={language} />
          </div>

          {/* Helpful Links */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {getTranslation(language, "commonTests") || "Common Tests"}
              </h3>
              <p className="text-gray-600">
                {getTranslation(language, "commonTestsDesc") ||
                  "Learn about blood pressure, blood sugar, cholesterol, and more with cultural explanations."}
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {getTranslation(language, "understandingResults") ||
                  "Understanding Results"}
              </h3>
              <p className="text-gray-600">
                {getTranslation(language, "understandingResultsDesc") ||
                  "Get explanations in your language with cultural metaphors to better understand your health."}
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {getTranslation(language, "supportAvailable") || "24/7 Support"}
              </h3>
              <p className="text-gray-600">
                {getTranslation(language, "supportAvailableDesc") ||
                  "Ask questions anytime. Request an interpreter when you need additional help communicating."}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-primary-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p className="text-lg">
            {getTranslation(language, "footerText") ||
              "Designed with care for everyone in our community. Your health matters."}
          </p>
        </div>
      </footer>

      {/* Interpreter Modal */}
      {showInterpreter && (
        <InterpreterRequest
          language={language}
          onClose={() => setShowInterpreter(false)}
        />
      )}
    </div>
  );
}
