import { useState } from 'react';
import { motion } from 'framer-motion';
import SwapCard from './SwapCard';
import AnimatedToken from './AnimatedToken';
import { ArrowLeftRight, Home } from 'lucide-react';

export default function SwapPage({ onBackToHome }) {
  const [fromToken, setFromToken] = useState(null);
  const [toToken, setToToken] = useState(null);
  const [animationEnabled, setAnimationEnabled] = useState(true);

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
    <div className="min-h-screen bg-[#FAFAFA] overflow-hidden">
      {/* Main content */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-8 pb-6 px-4 relative"
        >
          {/* Back to Home Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackToHome}
            className="absolute left-4 top-8 flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[#E0E0E0] hover:border-[#2A2A2A] transition-colors shadow-sm text-[#101010]"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Home</span>
          </motion.button>

          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-[#101010]">
            Token Swap Interface
          </h1>
          <p className="text-[#707070] text-base">
            Professional token swap with 3D visualization
          </p>
        </motion.header>

        {/* Animation Toggle */}
        <div className="flex justify-center mb-6">
          <label className="flex items-center gap-3 cursor-pointer bg-white px-5 py-3 rounded-lg border border-[#E0E0E0] hover:border-[#2A2A2A] transition-colors shadow-sm">
            <input
              type="checkbox"
              checked={animationEnabled}
              onChange={(e) => setAnimationEnabled(e.target.checked)}
              className="w-5 h-5 accent-[#2A2A2A] cursor-pointer"
            />
            <span className="text-[#101010] text-sm font-medium">Enable 3D Animation</span>
          </label>
        </div>

        {/* Two-Coin Display Area */}
        <div className="flex-1 flex items-center justify-center px-4 mb-14">
          <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
            {/* From Token */}
            <div className="flex flex-col items-center">
              <div className="text-[#707070] text-sm mb-4 font-medium">FROM</div>
              <AnimatedToken token={fromToken} animationEnabled={animationEnabled} />
            </div>

            {/* Swap Icon - Now clickable */}
            <motion.button
              onClick={handleSwapTokens}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9, rotate: 180 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[#707070] hover:text-[#2A2A2A] transition-colors p-3 rounded-full hover:bg-white border border-transparent hover:border-[#E0E0E0] cursor-pointer"
              disabled={!fromToken && !toToken}
            >
              <ArrowLeftRight className="w-10 h-10 md:w-12 md:h-12" strokeWidth={1.5} />
            </motion.button>

            {/* To Token */}
            <div className="flex flex-col items-center">
              <div className="text-[#707070] text-sm mb-4 font-medium">TO</div>
              <AnimatedToken token={toToken} animationEnabled={animationEnabled} />
            </div>
          </div>
        </div>

        {/* Swap Card - Centered */}
        <div className="flex justify-center px-4 pb-12">
          <SwapCard
            onTokenSelect={handleTokenSelect}
            onSwapTokens={handleSwapTokens}
            fromToken={fromToken}
            toToken={toToken}
          />
        </div>
      </div>
    </div>
  );
}
