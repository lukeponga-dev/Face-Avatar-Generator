import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, AlertCircle } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { StyleSelector } from './components/StyleSelector';
import { AvatarDisplay } from './components/AvatarDisplay';
import { ImageCropper } from './components/ImageCropper';
import { generateAvatar } from './services/gemini';

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('cartoon');
  const [generatedAvatar, setGeneratedAvatar] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageToCrop(reader.result as string);
      setError(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleCropComplete = (croppedImage: string) => {
    setSelectedImage(croppedImage);
    setImageToCrop(null);
    setGeneratedAvatar(null);
  };

  const handleCropCancel = () => {
    setImageToCrop(null);
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setError(null);
    setGeneratedAvatar(null);

    try {
      // Extract base64 data (remove data:image/jpeg;base64, prefix)
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.split(';')[0].split(':')[1];

      const avatarUrl = await generateAvatar(base64Data, selectedStyle, mimeType);
      setGeneratedAvatar(avatarUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate avatar. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setGeneratedAvatar(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 font-sans selection:bg-indigo-500/30">
      <AnimatePresence>
        {imageToCrop && (
          <ImageCropper
            imageSrc={imageToCrop}
            onCropComplete={handleCropComplete}
            onCancel={handleCropCancel}
          />
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl mb-4 text-indigo-600 dark:text-indigo-400">
            <Sparkles size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            Face Avatar Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Transform your photo into a unique social media avatar using AI. 
            Choose a style and let the magic happen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Controls */}
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-800 text-sm font-bold">1</span>
                Upload Photo
              </h2>
              <ImageUpload 
                onImageSelect={handleImageSelect} 
                selectedImage={selectedImage} 
                onClear={handleClear}
              />
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-800 text-sm font-bold">2</span>
                Choose Style
              </h2>
              <StyleSelector 
                selectedStyle={selectedStyle} 
                onSelect={setSelectedStyle} 
              />
            </section>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              disabled={!selectedImage || isLoading}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all ${
                !selectedImage || isLoading
                  ? 'bg-gray-300 dark:bg-zinc-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-500/25'
              }`}
            >
              {isLoading ? 'Generating...' : 'Generate Avatar'}
            </motion.button>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3 text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Result */}
          <div className="lg:sticky lg:top-8">
             <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 lg:hidden">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-800 text-sm font-bold">3</span>
                Result
              </h2>
            <div className="bg-white dark:bg-zinc-800/50 rounded-3xl p-8 border border-gray-100 dark:border-zinc-700/50 shadow-2xl shadow-gray-200/50 dark:shadow-black/20 min-h-[400px] flex flex-col items-center justify-center text-center">
              {!generatedAvatar && !isLoading ? (
                <div className="text-gray-400 dark:text-gray-500">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
                    <Sparkles className="w-12 h-12 opacity-20" />
                  </div>
                  <p>Your generated avatar will appear here</p>
                </div>
              ) : (
                <AvatarDisplay 
                  imageUrl={generatedAvatar} 
                  isLoading={isLoading} 
                  onRegenerate={handleGenerate}
                />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
