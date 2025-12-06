import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowDownUp } from 'lucide-react';
import { useState, useRef } from 'react';
import TokenSelector from './TokenSelector';

export default function FluidSwapCard({ onTokenSelect, onSwapTokens, fromToken, toToken }) {
  const [selectorType, setSelectorType] = useState(null);
  const [animatingToken, setAnimatingToken] = useState(null);
  const prevFromToken = useRef(null);
  const prevToToken = useRef(null);

  const handleTokenSelect = (token) => {
    if (selectorType === 'from') {
      if (!prevFromToken.current || prevFromToken.current.symbol !== token.symbol) {
        setAnimatingToken('from');
        setTimeout(() => setAnimatingToken(null), 600);
      }
      prevFromToken.current = token;
      onTokenSelect('from', token);
    } else if (selectorType === 'to') {
      if (!prevToToken.current || prevToToken.current.symbol !== token.symbol) {
        setAnimatingToken('to');
        setTimeout(() => setAnimatingToken(null), 600);
      }
      prevToToken.current = token;
      onTokenSelect('to', token);
    }
    setSelectorType(null);
  };

  // Coin component for embedded display
  const EmbeddedCoin = ({ token, side, shouldAnimate }) => {
    const resetStyles = {
      margin: 0,
      padding: 0,
    };

    const coinThickness = 8;
    const edgeSegments = 20;

    if (!token) return null;

    return (
      <motion.div
        key={token.symbol}
        initial={shouldAnimate ? { x: side === 'left' ? -80 : 80, opacity: 0 } : false}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 25,
        }}
        className="w-16 h-16"
        style={{ pointerEvents: 'none' }}
      >
        {/* 3D Coin with edge */}
        <div
          className="w-full h-full relative"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateY(0deg)',
            margin: 0,
            padding: 0,
          }}
        >
          {/* Coin front face */}
          <div
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              transform: `translateZ(${coinThickness / 2}px)`,
              transformStyle: 'preserve-3d',
              zIndex: 10,
              margin: 0,
              padding: 0,
            }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(145deg, #4a4a4a 0%, #3a3a3a 50%, #2a2a2a 100%)',
                ...resetStyles,
              }}
            />

            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '2px solid transparent',
                background: 'linear-gradient(145deg, #888 0%, #666 50%, #444 100%) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                ...resetStyles,
              }}
            />

            <div
              className="absolute inset-1.5 rounded-full overflow-hidden flex items-center justify-center p-1"
              style={{
                background: 'linear-gradient(145deg, #3a3a3a 0%, #2a2a2a 50%, #1a1a1a 100%)',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.2)',
                ...resetStyles,
              }}
            >
              <img
                src={token.logoUrl}
                alt={token.symbol}
                className="w-full h-full object-contain"
                style={{
                  filter: 'brightness(1.1) contrast(1.05)',
                  ...resetStyles,
                }}
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${token.symbol}&background=555&color=fff&size=256`;
                }}
              />
            </div>

            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: `linear-gradient(
                  135deg,
                  rgba(255, 255, 255, 0.4) 0%,
                  rgba(255, 255, 255, 0.15) 25%,
                  rgba(255, 255, 255, 0) 50%,
                  rgba(0, 0, 0, 0.05) 75%,
                  rgba(0, 0, 0, 0.15) 100%
                )`,
                ...resetStyles,
              }}
            />
          </div>

          {/* Coin edge */}
          {[...Array(edgeSegments)].map((_, i) => {
            const z = (coinThickness / 2) - (i * coinThickness / edgeSegments);
            const normalizedPos = i / edgeSegments;
            const edgeLightness = Math.sin(normalizedPos * Math.PI) * 0.15;
            const baseColor = 70 + edgeLightness * 100;

            return (
              <div
                key={i}
                className="absolute inset-0 rounded-full"
                style={{
                  transform: `translateZ(${z}px)`,
                  background: `linear-gradient(90deg,
                    hsl(0, 0%, ${baseColor - 15}%) 0%,
                    hsl(0, 0%, ${baseColor}%) 25%,
                    hsl(0, 0%, ${baseColor + 10}%) 50%,
                    hsl(0, 0%, ${baseColor}%) 75%,
                    hsl(0, 0%, ${baseColor - 15}%) 100%
                  )`,
                  boxShadow: 'inset 0 0 2px rgba(0,0,0,0.3)',
                  margin: 0,
                  padding: 0,
                }}
              />
            );
          })}
        </div>
      </motion.div>
    );
  };

  // Half crescent (C-shape) block component
  const CrescentBlock = ({ side }) => {
    const token = side === 'left' ? fromToken : toToken;
    const shouldAnimate = side === 'left' ? animatingToken === 'from' : animatingToken === 'to';

    // Dimensions
    const blockWidth = 32; // Increased from 24 to 32
    const blockHeight = 80;
    const curveDepth = 24; // Increased curve depth proportionally

    return (
      <div
        className={`absolute ${side === 'left' ? '-left-14' : '-right-14'} top-1/2 -translate-y-1/2 flex items-center ${side === 'left' ? 'flex-row' : 'flex-row-reverse'}`}
        style={{ pointerEvents: 'none' }}
      >
        {/* Coin - positioned so half is behind the C-block */}
        <div 
          className="z-10"
          style={{
            marginRight: side === 'left' ? '-32px' : '0',
            marginLeft: side === 'right' ? '-32px' : '0',
          }}
        >
          <EmbeddedCoin 
            token={token} 
            side={side} 
            shouldAnimate={shouldAnimate}
          />
        </div>

        {/* Half crescent C-shaped block - elevated with shadow */}
        <div 
          className="relative z-20"
          style={{
            width: blockWidth,
            height: blockHeight,
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2)) drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
          }}
        >
          {/* Main C-shape using SVG */}
          <svg
            width={blockWidth}
            height={blockHeight}
            viewBox={`0 0 ${blockWidth} ${blockHeight}`}
            className="absolute inset-0"
          >
            <defs>
              {/* Gradient for the block */}
              <linearGradient id={`blockGradient-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
                {side === 'left' ? (
                  <>
                    <stop offset="0%" stopColor="#F8F8F8" />
                    <stop offset="50%" stopColor="#EFEFEF" />
                    <stop offset="100%" stopColor="#E0E0E0" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#E0E0E0" />
                    <stop offset="50%" stopColor="#EFEFEF" />
                    <stop offset="100%" stopColor="#F8F8F8" />
                  </>
                )}
              </linearGradient>
              {/* Inner shadow gradient */}
              <linearGradient id={`innerShadow-${side}`} x1={side === 'left' ? '100%' : '0%'} y1="0%" x2={side === 'left' ? '0%' : '100%'} y2="0%">
                <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </linearGradient>
            </defs>
            
            {/* C-shaped path */}
            <path
              d={side === 'left'
                ? `M 0 0 
                   L ${blockWidth} 0 
                   L ${blockWidth} ${blockHeight} 
                   L 0 ${blockHeight} 
                   L 0 ${blockHeight - 8}
                   Q ${curveDepth} ${blockHeight / 2} 0 8
                   Z`
                : `M ${blockWidth} 0 
                   L 0 0 
                   L 0 ${blockHeight} 
                   L ${blockWidth} ${blockHeight}
                   L ${blockWidth} ${blockHeight - 8}
                   Q ${blockWidth - curveDepth} ${blockHeight / 2} ${blockWidth} 8
                   Z`
              }
              fill={`url(#blockGradient-${side})`}
            />
            
            {/* Inner curve shadow overlay */}
            <path
              d={side === 'left'
                ? `M 0 8 Q ${curveDepth} ${blockHeight / 2} 0 ${blockHeight - 8} L 0 8 Z`
                : `M ${blockWidth} 8 Q ${blockWidth - curveDepth} ${blockHeight / 2} ${blockWidth} ${blockHeight - 8} L ${blockWidth} 8 Z`
              }
              fill={`url(#innerShadow-${side})`}
            />
          </svg>

          {/* Top highlight */}
          <div 
            className="absolute top-0 left-0 right-0 h-3 rounded-t-sm"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)',
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-[#E0E0E0] overflow-visible"
      >
        {/* Left crescent - centered vertically on the entire card */}
        {fromToken && <CrescentBlock side="left" />}
        
        {/* Right crescent - centered vertically on the entire card */}
        {toToken && <CrescentBlock side="right" />}

        {/* Swap body */}
        <div className="p-6 space-y-6">
          {/* From token */}
          <div className="relative">
            <div className="text-xs text-[#707070] mb-2 font-medium uppercase">From</div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectorType('from')}
              className="relative w-full p-4 bg-[#252525] hover:bg-[#2a2a2a] rounded-xl border border-gray-800 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {fromToken && (
                    <img
                      src={fromToken.logoUrl}
                      alt={fromToken.symbol}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=555&color=fff&size=128`;
                      }}
                    />
                  )}
                  {fromToken ? (
                    <div className="text-left">
                      <div className="text-lg font-bold text-white">{fromToken.symbol}</div>
                      <div className="text-xs text-gray-500">{fromToken.name}</div>
                    </div>
                  ) : (
                    <span className="text-base font-medium text-gray-400">Select token</span>
                  )}
                </div>
                <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </div>
            </motion.button>
          </div>

          {/* Swap arrow */}
          <div className="flex justify-center -my-2 relative z-40">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={onSwapTokens}
              className="p-2.5 bg-white hover:bg-gray-200 rounded-lg shadow-lg border-4 border-[#1a1a1a] transition-all"
            >
              <ArrowDownUp className="w-4 h-4 text-black" />
            </motion.button>
          </div>

          {/* To token */}
          <div className="relative">
            <div className="text-xs text-[#707070] mt-4 mb-2 font-medium uppercase">To</div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectorType('to')}
              className="relative w-full p-4 bg-[#252525] hover:bg-[#2a2a2a] rounded-xl border border-gray-800 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {toToken && (
                    <img
                      src={toToken.logoUrl}
                      alt={toToken.symbol}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=555&color=fff&size=128`;
                      }}
                    />
                  )}
                  {toToken ? (
                    <div className="text-left">
                      <div className="text-lg font-bold text-white">{toToken.symbol}</div>
                      <div className="text-xs text-gray-500">{toToken.name}</div>
                    </div>
                  ) : (
                    <span className="text-base font-medium text-gray-400">Select token</span>
                  )}
                </div>
                <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Token Selector Modal */}
      <TokenSelector
        isOpen={selectorType !== null}
        onClose={() => setSelectorType(null)}
        onSelectToken={handleTokenSelect}
        selectedToken={selectorType === 'from' ? fromToken : toToken}
      />
    </>
  );
}