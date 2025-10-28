import React, { useState } from 'react';
import { Languages, Volume2, VolumeX, Mic, MicOff, RotateCcw, Copy, Check } from 'lucide-react';
import { translatorApi } from '../apis/translatorApi.js';
import { useAppStore } from '../store/appStore.js';

const Translator = () => {
  const { translatorData, setLanguages, addTranslation, toggleVoice } = useAppStore();
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [copied, setCopied] = useState(false);

  const languages = [
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      const response = await translatorApi.translateText(
        inputText,
        translatorData.sourceLanguage,
        translatorData.targetLanguage
      );

      setTranslatedText(response.translated_text);

      // Save to history
      addTranslation({
        id: Date.now(),
        sourceText: inputText,
        translatedText: response.translated_text,
        sourceLanguage: translatorData.sourceLanguage,
        targetLanguage: translatorData.targetLanguage,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Lỗi dịch thuật. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapLanguages = () => {
    setLanguages(translatorData.targetLanguage, translatorData.sourceLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleCopyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTextToSpeech = async (text, language) => {
    try {
      const response = await translatorApi.textToSpeech(text, language);
      // Play audio from response.audio_url
      console.log('TTS response:', response);
    } catch (error) {
      console.error('TTS error:', error);
    }
  };

  const startVoiceRecording = () => {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        setIsRecording(true);
        // Voice recording logic would go here
        console.log('Voice recording started');
      })
      .catch(error => {
        console.error('Error accessing microphone:', error);
      });
  };

  const stopVoiceRecording = () => {
    setIsRecording(false);
    // Process recorded audio and translate
    console.log('Voice recording stopped');
  };

  const getLanguageName = (code) => {
    return languages.find(lang => lang.code === code)?.name || code;
  };

  const getLanguageFlag = (code) => {
    return languages.find(lang => lang.code === code)?.flag || '🌐';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Translator & Communicator</h1>
          <p className="text-gray-600">Dịch thuật đa ngôn ngữ với AI</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleVoice}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
              translatorData.voiceEnabled
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {translatorData.voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>Voice</span>
          </button>
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl mb-1">{getLanguageFlag(translatorData.sourceLanguage)}</div>
              <select
                value={translatorData.sourceLanguage}
                onChange={(e) => setLanguages(e.target.value, translatorData.targetLanguage)}
                className="text-sm font-medium text-gray-900 bg-transparent border-none focus:outline-none"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="text-2xl mb-1">{getLanguageFlag(translatorData.targetLanguage)}</div>
              <select
                value={translatorData.targetLanguage}
                onChange={(e) => setLanguages(translatorData.sourceLanguage, e.target.value)}
                className="text-sm font-medium text-gray-900 bg-transparent border-none focus:outline-none"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Translation Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Text */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">
                {getLanguageName(translatorData.sourceLanguage)}
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleTextToSpeech(inputText, translatorData.sourceLanguage)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={!inputText.trim()}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleCopyText(inputText)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={!inputText.trim()}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
          <div className="p-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Nhập văn bản bằng ${getLanguageName(translatorData.sourceLanguage)}...`}
              className="w-full h-40 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <div className="flex space-x-2">
                {translatorData.voiceEnabled && (
                  <button
                    onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors flex items-center space-x-1 ${
                      isRecording
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
                    <span>{isRecording ? 'Dừng' : 'Ghi âm'}</span>
                  </button>
                )}
              </div>
              <span className="text-xs text-gray-500">{inputText.length} ký tự</span>
            </div>
          </div>
        </div>

        {/* Translated Text */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">
                {getLanguageName(translatorData.targetLanguage)}
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleTextToSpeech(translatedText, translatorData.targetLanguage)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={!translatedText.trim()}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleCopyText(translatedText)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={!translatedText.trim()}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="w-full h-40 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="flex items-center space-x-2">
                    <div className="typing-animation"></div>
                    <div className="typing-animation"></div>
                    <div className="typing-animation"></div>
                    <span className="text-gray-500 ml-2">Đang dịch...</span>
                  </div>
                </div>
              ) : (
                <div className="text-gray-900 whitespace-pre-wrap">
                  {translatedText || 'Bản dịch sẽ xuất hiện ở đây...'}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-3">
              <button
                onClick={handleTranslate}
                disabled={!inputText.trim() || loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Đang dịch...' : 'Dịch'}
              </button>
              <span className="text-xs text-gray-500">{translatedText.length} ký tự</span>
            </div>
          </div>
        </div>
      </div>

      {/* Translation History */}
      {translatorData.translationHistory.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-medium text-gray-900">Lịch sử dịch thuật</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {translatorData.translationHistory.slice(0, 5).map((translation) => (
              <div key={translation.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 mb-1">{translation.sourceText}</p>
                    <p className="text-sm text-blue-600">{translation.translatedText}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {getLanguageName(translation.sourceLanguage)} → {getLanguageName(translation.targetLanguage)}
                    </p>
                  </div>
                  <div className="flex space-x-1 ml-4">
                    <button
                      onClick={() => handleCopyText(translation.translatedText)}
                      className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Phrases */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="font-medium text-gray-900 mb-4">Cụm từ thường dùng</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            'Xin chào',
            'Cảm ơn',
            'Xin lỗi',
            'Tạm biệt',
            'Bạn khỏe không?',
            'Tôi không hiểu',
            'Bạn có thể giúp tôi không?',
            'Tôi cần giúp đỡ'
          ].map((phrase) => (
            <button
              key={phrase}
              onClick={() => setInputText(phrase)}
              className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {phrase}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Translator;
