import React, { useState } from 'react';
import { Image, Download, Share, Trash2, Sparkles, Palette, Wand2, Loader2 } from 'lucide-react';
import { imageApi } from '../apis/imageApi.js';
import { useAppStore } from '../store/appStore.js';

const ImageCreator = () => {
  const { imageData, addGeneratedImage, setCurrentPrompt, setSelectedStyle } = useAppStore();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);
    setCurrentPrompt(prompt);

    try {
      const response = await imageApi.generateImage(prompt, imageData.selectedStyle);
      
      const newImage = {
        id: Date.now(),
        prompt: prompt,
        style: imageData.selectedStyle,
        imageUrl: response.image_url,
        createdAt: new Date()
      };

      addGeneratedImage(newImage);
      setPrompt('');
    } catch (error) {
      console.error('Image generation error:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadImage = (imageUrl, prompt) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `aura-generated-${prompt.slice(0, 20)}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShareImage = async (imageUrl, prompt) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AURA AI Generated Image',
          text: `Check out this AI-generated image: ${prompt}`,
          url: imageUrl
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(imageUrl);
      alert('Image URL copied to clipboard!');
    }
  };

  const handleDeleteImage = (imageId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ảnh này?')) {
      // Remove from store
      useAppStore.setState(state => ({
        imageData: {
          ...state.imageData,
          generatedImages: state.imageData.generatedImages.filter(img => img.id !== imageId)
        }
      }));
    }
  };

  const enhancePrompt = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await imageApi.enhancePrompt(prompt);
      setPrompt(response.enhanced_prompt);
    } catch (error) {
      console.error('Enhance prompt error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Create</h1>
          <p className="text-gray-600">Tạo ảnh minh họa với AI</p>
        </div>
      </div>

      {/* Prompt Input */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tạo ảnh với AI</h3>
        
        <div className="space-y-4">
          {/* Style Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phong cách
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {imageData.styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-3 rounded-lg border-2 transition-colors ${
                    imageData.selectedStyle === style.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <Palette className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm font-medium">{style.name}</p>
                    <p className="text-xs text-gray-500">{style.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả ảnh bạn muốn tạo
            </label>
            <div className="flex space-x-2">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ví dụ: Một con mèo dễ thương đang ngồi trên cỏ xanh..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
              />
              <button
                onClick={enhancePrompt}
                disabled={loading || !prompt.trim()}
                className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Mô tả càng chi tiết, ảnh càng đẹp. Sử dụng nút ✨ để AI cải thiện mô tả.
            </p>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerateImage}
            disabled={!prompt.trim() || generating}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
          >
            {generating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Đang tạo ảnh...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Tạo ảnh</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Images */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Ảnh đã tạo</h3>
          <span className="text-sm text-gray-500">
            {imageData.generatedImages.length} ảnh
          </span>
        </div>

        {imageData.generatedImages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Chưa có ảnh nào được tạo
            </h3>
            <p className="text-gray-600">
              Hãy mô tả ảnh bạn muốn tạo và nhấn "Tạo ảnh" để bắt đầu!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imageData.generatedImages.map((image) => (
              <div key={image.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="aspect-square bg-gray-100 relative group">
                  <img
                    src={image.imageUrl}
                    alt={image.prompt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIGVycm9yPC90ZXh0Pjwvc3ZnPg==';
                    }}
                  />
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDownloadImage(image.imageUrl, image.prompt)}
                        className="p-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        title="Tải xuống"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleShareImage(image.imageUrl, image.prompt)}
                        className="p-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        title="Chia sẻ"
                      >
                        <Share className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="p-2 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <p className="text-sm text-gray-900 mb-2 line-clamp-2">
                    {image.prompt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {imageData.styles.find(s => s.id === image.style)?.name || image.style}
                    </span>
                    <span>
                      {new Date(image.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">💡 Mẹo tạo ảnh đẹp</h4>
        <ul className="text-blue-800 text-sm space-y-1">
          <li>• Mô tả chi tiết về đối tượng, màu sắc, ánh sáng</li>
          <li>• Thêm từ khóa về phong cách: "photorealistic", "anime style", "watercolor"</li>
          <li>• Mô tả cảm xúc và tâm trạng: "happy", "mysterious", "peaceful"</li>
          <li>• Sử dụng nút ✨ để AI tự động cải thiện mô tả của bạn</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageCreator;
