import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: string;
  onSelect: (style: string) => void;
}

const styles = [
  { id: 'cartoon', label: 'Cartoon', description: 'Playful and colorful' },
  { id: 'pixel-art', label: 'Pixel Art', description: 'Retro 8-bit style' },
  { id: 'cyberpunk', label: 'Cyberpunk', description: 'Neon and futuristic' },
  { id: 'professional', label: 'Professional', description: 'Clean and polished' },
  { id: 'anime', label: 'Anime', description: 'Japanese animation style' },
  { id: 'watercolor', label: 'Watercolor', description: 'Soft and artistic' },
];

export function StyleSelector({ selectedStyle, onSelect }: StyleSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {styles.map((style) => (
        <motion.button
          key={style.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(style.id)}
          className={`relative p-4 rounded-xl border transition-all text-left ${
            selectedStyle === style.id
              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 ring-2 ring-indigo-500/20'
              : 'border-gray-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700 bg-white dark:bg-zinc-800'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={`font-medium ${selectedStyle === style.id ? 'text-indigo-700 dark:text-indigo-300' : 'text-gray-900 dark:text-gray-100'}`}>
              {style.label}
            </span>
            {selectedStyle === style.id && (
              <Check className="w-4 h-4 text-indigo-500" />
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {style.description}
          </p>
        </motion.button>
      ))}
    </div>
  );
}
