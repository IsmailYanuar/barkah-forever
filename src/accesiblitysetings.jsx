import React, { useState, useEffect } from 'react';
import { Settings, Type, Contrast, Volume2 } from 'lucide-react';

export const useAccessibility = () => {
  const [settings, setSettings] = useState({
    fontSize: 'normal',
    contrast: 'normal',
    readAloud: false
  });

  useEffect(() => {
    // Load dari localStorage
    const saved = localStorage.getItem('accessibility_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      setSettings(parsed);
      applySettings(parsed);
    }
  }, []);

  const applySettings = (newSettings) => {
    // Apply font size
    const fontSizeMap = {
      small: '14px',
      normal: '16px',
      large: '18px',
      xlarge: '20px'
    };
    document.documentElement.style.fontSize = fontSizeMap[newSettings.fontSize];

    // Apply contrast
    if (newSettings.contrast === 'high') {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  const updateSettings = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem('accessibility_settings', JSON.stringify(newSettings));
    applySettings(newSettings);
  };

  const readText = (text) => {
    if (!settings.readAloud) return;
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return { settings, updateSettings, readText };
};

// Floating Accessibility Button
export const AccessibilityButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-purple-600 text-white p-4 rounded-full shadow-2xl hover:bg-purple-700 transition-all hover:scale-110"
        aria-label="Pengaturan Aksesibilitas"
      >
        <Settings size={24} />
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <AccessibilityPanel onClose={() => setIsOpen(false)} />
      )}
    </>
  );
};

// Accessibility Settings Panel
const AccessibilityPanel = ({ onClose }) => {
  const { settings, updateSettings } = useAccessibility();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <Settings className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Aksesibilitas
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sesuaikan pengalaman kamu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Font Size Setting */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Type className="text-blue-600 dark:text-blue-400" size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white">
              Ukuran Teks
            </h3>
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            {['small', 'normal', 'large', 'xlarge'].map((size) => (
              <button
                key={size}
                onClick={() => updateSettings('fontSize', size)}
                className={`py-3 rounded-lg font-bold text-center transition-all ${
                  settings.fontSize === size
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {size === 'small' && 'A-'}
                {size === 'normal' && 'A'}
                {size === 'large' && 'A+'}
                {size === 'xlarge' && 'A++'}
              </button>
            ))}
          </div>
          
          <div className="mt-2 text-center">
            <span 
              className="text-gray-600 dark:text-gray-400"
              style={{
                fontSize: {
                  small: '14px',
                  normal: '16px',
                  large: '18px',
                  xlarge: '20px'
                }[settings.fontSize]
              }}
            >
              Contoh teks dengan ukuran {settings.fontSize}
            </span>
          </div>
        </section>

        {/* Contrast Setting */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Contrast className="text-yellow-600 dark:text-yellow-400" size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white">
              Kontras
            </h3>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => updateSettings('contrast', 'normal')}
              className={`py-3 rounded-lg font-bold transition-all ${
                settings.contrast === 'normal'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Normal
            </button>
            
            <button
              onClick={() => updateSettings('contrast', 'high')}
              className={`py-3 rounded-lg font-bold transition-all ${
                settings.contrast === 'high'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Tinggi
            </button>
          </div>
        </section>

        {/* Read Aloud Setting */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Volume2 className="text-green-600 dark:text-green-400" size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white">
              Baca Keras
            </h3>
          </div>
          
          <button
            onClick={() => updateSettings('readAloud', !settings.readAloud)}
            className={`w-full py-3 rounded-lg font-bold transition-all ${
              settings.readAloud
                ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {settings.readAloud ? '🔊 Aktif' : '🔇 Nonaktif'}
          </button>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            Otomatis membaca teks yang di-hover
          </p>
        </section>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
            💡 Pengaturan ini akan tersimpan dan diterapkan di semua halaman
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-6 bg-gray-900 dark:bg-gray-700 text-white py-3 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-600 transition-all"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};

export const ReadableText = ({ children, text }) => {
  const { readText } = useAccessibility();
  
  return (
    <span
      onMouseEnter={() => readText(text || children)}
      className="readable-text"
    >
      {children}
    </span>
  );
};

export default AccessibilityButton;