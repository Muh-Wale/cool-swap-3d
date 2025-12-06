import { useState } from 'react';
import { motion } from 'framer-motion';
import LiquidSwapCard from './LiquidSwapCard';
import { Home } from 'lucide-react';

export default function LiquidSwapPage({ onBackToHome }) {
  const [fromToken, setFromToken] = useState(null);
  const [toToken, setToToken] = useState(null);

  const handleTokenSelect = (type, token) => {
    if (type === 'from') {
      setFromToken(token);
    } else if (type === 'to') {
      setToToken(token);
    }
  };

  const handleSwapTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] overflow-hidden flex items-center justify-center">
      {/* Main content */}
      <div className="relative z-10 w-full max-w-3xl px-4">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 relative"
        >
          {/* Back to Home Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackToHome}
            className="absolute left-0 top-0 flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[#E0E0E0] hover:border-[#2A2A2A] transition-colors shadow-sm text-[#101010]"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Home</span>
          </motion.button>

          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#101010]">
            Liquid Particle Swap
          </h1>
          <p className="text-[#707070] text-sm">
            Watch tokens flow as living particles through the system
          </p>
        </motion.header>

        {/* Swap Card - Centered */}
        <div className="flex justify-center">
          <LiquidSwapCard
            onTokenSelect={handleTokenSelect}
            onSwapTokens={handleSwapTokens}
            fromToken={fromToken}
            toToken={toToken}
          />
        </div>

        {/* Info text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-[#A0A0A0] mt-8"
        >
          UI demonstration
        </motion.p>
      </div>
    </div>
  );
}
