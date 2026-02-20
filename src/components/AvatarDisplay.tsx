import React from 'react';
import { motion } from 'motion/react';
import { Download, RefreshCw } from 'lucide-react';

interface AvatarDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  onRegenerate: () => void;
}

export function AvatarDisplay({ imageUrl, isLoading, onRegenerate }: AvatarDisplayProps) {
  if (!imageUrl && !isLoading) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-zinc-700"
      >
        <div className="relative aspect-square bg-gray-100 dark:bg-zinc-900 flex items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full"
              />
              <p className="text-sm text-gray-500 dark:text-gray-400 animate-pulse">
                Generating your avatar...
              </p>
            </div>
          ) : (
            imageUrl && (
              <img
                src={imageUrl}
                alt="Generated Avatar"
                className="w-full h-full object-cover"
              />
            )
          )}
        </div>

        {!isLoading && imageUrl && (
          <div className="p-4 flex gap-3">
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = imageUrl;
                link.download = 'avatar.png';
                link.click();
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
            >
              <Download size={18} />
              Download
            </button>
            <button
              onClick={onRegenerate}
              className="flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-gray-900 dark:text-gray-100 rounded-xl font-medium transition-colors"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
