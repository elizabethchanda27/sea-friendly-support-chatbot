'use client';

import { useState } from 'react';
import { Languages, CheckCircle, X } from 'lucide-react';
import { getTranslation } from '@/data/languages';

interface InterpreterRequestProps {
  language: string;
  onClose: () => void;
}

export default function InterpreterRequest({ language, onClose }: InterpreterRequestProps) {
  const [requested, setRequested] = useState(false);
  const [requesting, setRequesting] = useState(false);

  const handleRequest = () => {
    setRequesting(true);
    // Simulate API call
    setTimeout(() => {
      setRequesting(false);
      setRequested(true);
    }, 2000);
  };

  if (requested) {
    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <h3 className="text-2xl font-bold text-gray-800">
                {getTranslation(language, 'interpreterRequested')}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-lg text-gray-600 mb-6">
            {getTranslation(language, 'interpreterConfirmed') || 
              'A qualified interpreter will join your session shortly. They will help facilitate communication between you and your healthcare provider.'}
          </p>
          <button
            onClick={onClose}
            className="w-full bg-primary-600 text-white py-3 rounded-xl hover:bg-primary-700 transition-colors font-medium text-lg"
          >
            {getTranslation(language, 'close') || 'Close'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <Languages className="w-8 h-8 text-primary-600" />
            <h3 className="text-2xl font-bold text-gray-800">
              {getTranslation(language, 'interpretingService')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <p className="text-lg text-gray-600 mb-6">
          {getTranslation(language, 'interpreterDescription') || 
            'Would you like to request a live interpreter? A qualified interpreter can help you communicate more effectively with your healthcare team.'}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl hover:border-gray-400 transition-colors font-medium text-lg"
          >
            {getTranslation(language, 'cancel') || 'Cancel'}
          </button>
          <button
            onClick={handleRequest}
            disabled={requesting}
            className="flex-1 bg-primary-600 text-white py-3 rounded-xl hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium text-lg flex items-center justify-center gap-2"
          >
            {requesting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>{getTranslation(language, 'requesting')}</span>
              </>
            ) : (
              <>
                <Languages className="w-5 h-5" />
                <span>{getTranslation(language, 'requestInterpreter')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
