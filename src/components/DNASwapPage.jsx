import { motion } from 'framer-motion';
import { Home, Dna } from 'lucide-react';
import DNASwapCard from './DNASwapCard';

export default function DNASwapPage({ onBackToHome }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fafafa] via-[#f5f5f5] to-[#efefef] flex flex-col items-center justify-center py-8 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mb-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBackToHome}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[#e0e0e0] hover:border-[#2a2a2a] text-[#101010] transition-colors shadow-sm"
            >
              <Home className="w-4 h-4" />
              <span className="font-medium">Home</span>
            </motion.button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                <Dna className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#101010]">
                  DNA Mutation Swap
                </h1>
                <p className="text-xs text-[#707070]">
                  Biological token transformation
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1 flex items-center justify-center w-full"
      >
        <DNASwapCard />
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-5xl mt-8 text-center"
      >
        <p className="text-sm text-[#a0a0a0]">
          Demo interface — No actual blockchain transactions
        </p>
      </motion.div>

      {/* Background decoration - Subtle DNA themed accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Rotating purple accent */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-200/10 to-pink-200/10 rounded-full blur-3xl"
        />
        {/* Counter-rotating pink accent */}
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-pink-200/10 to-purple-300/10 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}
