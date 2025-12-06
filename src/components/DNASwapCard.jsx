import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownUp, Settings, Dna } from 'lucide-react';
import ThreeHelixScene from './ThreeHelixScene';
import TokenSelector from './TokenSelector';

const PHASE_LABELS = {
  idle: 'Ready to Mutate',
  build: 'Building Pressure',
  unzip: 'Unzipping DNA',
  mutate: 'Mutating Nucleotides',
  rezip: 'Recombining Strands',
  reveal: 'Revealing New Token',
  settle: 'Mutation Complete',
};

export default function DNASwapCard() {
  const [fromToken, setFromToken] = useState(null);
  const [toToken, setToToken] = useState(null);
  const [slippage, setSlippage] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [selectorType, setSelectorType] = useState(null);

  const slippageIntensity = slippage / 3;

  const handleTokenSelect = (token) => {
    if (selectorType === 'from') {
      if (toToken && token.symbol === toToken.symbol) {
        setToToken(fromToken);
      }
      setFromToken(token);
    } else if (selectorType === 'to') {
      if (fromToken && token.symbol === fromToken.symbol) {
        setFromToken(toToken);
      }
      setToToken(token);
    }
    setSelectorType(null);
  };

  const handleSwap = () => {
    if (phase !== 'idle' || !fromToken || !toToken) return;
    // Start the mutation sequence
    setPhase('build');
  };

  const handlePhaseComplete = useCallback((nextPhase) => {
    console.log('Phase complete, moving to:', nextPhase);
    setPhase(nextPhase);
    
    // After settling back to idle, swap the tokens so next swap works correctly
    if (nextPhase === 'idle') {
      // The mutation is complete - the helix now shows toToken
      // Swap the token references so fromToken becomes what's displayed
      setFromToken(prev => {
        const newFrom = toToken;
        setToToken(prev);
        return newFrom;
      });
    }
  }, [toToken]);

  const handleSwapTokens = () => {
    if (phase !== 'idle') return;
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  const getSlippageColor = () => {
    if (slippage < 0.5) return 'text-green-500';
    if (slippage < 1.5) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSlippageLabel = () => {
    if (slippage < 0.5) return 'Clean mutation';
    if (slippage < 1.5) return 'Minor glitches';
    return 'Mutation errors';
  };

  const getPhaseProgress = () => {
    const phases = ['idle', 'build', 'unzip', 'mutate', 'rezip', 'reveal', 'settle'];
    const idx = phases.indexOf(phase);
    if (idx <= 0) return 0;
    return (idx / (phases.length - 1)) * 100;
  };

  const isAnimating = phase !== 'idle';

  return (
    <>
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* 3D Canvas */}
          <div className="lg:col-span-3 relative">
            <div
              className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-2xl overflow-hidden border border-[#2a2a2a] relative"
              style={{ height: '600px' }}
            >
              <ThreeHelixScene
                fromToken={fromToken?.symbol || 'ETH'}
                toToken={toToken?.symbol || 'BTC'}
                phase={phase}
                slippage={slippageIntensity}
                onPhaseComplete={handlePhaseComplete}
              />

              {/* Phase indicator */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <div className="bg-black/70 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Dna className="w-4 h-4 text-purple-400" />
                      <span className="text-white/70 text-sm">Status</span>
                    </div>
                    <span className={`text-sm font-medium ${
                      phase === 'settle' ? 'text-green-400' : 
                      phase === 'idle' ? 'text-white' : 'text-purple-400'
                    }`}>
                      {PHASE_LABELS[phase]}
                    </span>
                  </div>
                  
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      animate={{ width: `${getPhaseProgress()}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>

              {/* Slippage warning */}
              <AnimatePresence>
                {phase === 'mutate' && slippage > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-4 left-4 right-4 z-10"
                  >
                    <div className="bg-red-500/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-red-500/50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-red-300 text-sm">
                          High slippage causing mutation errors...
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Completion overlay */}
              <AnimatePresence>
                {phase === 'settle' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                  >
                    <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md px-8 py-6 rounded-2xl border border-green-500/50">
                      <div className="text-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', delay: 0.2 }}
                          className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center"
                        >
                          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                        <div className="text-white font-bold text-lg">Mutation Complete</div>
                        <div className="text-white/60 text-sm mt-1">
                          {fromToken?.symbol} → {toToken?.symbol}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-[#101010]">DNA Swap</h2>
                <p className="text-xs text-[#707070]">Biological token mutation</p>
              </div>
              <button
                onClick={() => setShowSettings(!showSettings)}
                disabled={isAnimating}
                className={`p-2 rounded-lg transition-colors ${
                  showSettings ? 'bg-[#2a2a2a] text-white' : 'hover:bg-[#f0f0f0] text-[#707070]'
                } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* Settings */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white p-4 rounded-xl border border-[#e0e0e0]">
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-[#101010]">
                        Mutation Tolerance
                      </label>
                      <span className={`text-sm font-bold ${getSlippageColor()}`}>
                        {slippage.toFixed(1)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="3"
                      step="0.1"
                      value={slippage}
                      onChange={(e) => setSlippage(parseFloat(e.target.value))}
                      disabled={isAnimating}
                      className="w-full accent-purple-500"
                    />
                    <div className={`text-xs mt-1 ${getSlippageColor()}`}>
                      {getSlippageLabel()}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* From Token */}
            <div className="bg-white p-4 rounded-xl border border-[#e0e0e0]">
              <label className="text-xs text-[#707070] uppercase font-medium mb-3 block">From</label>
              <motion.button
                whileHover={!isAnimating ? { scale: 1.01 } : {}}
                whileTap={!isAnimating ? { scale: 0.99 } : {}}
                onClick={() => !isAnimating && setSelectorType('from')}
                disabled={isAnimating}
                className={`w-full p-3 bg-[#fafafa] rounded-xl transition-colors flex items-center gap-3 ${
                  isAnimating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#f0f0f0]'
                }`}
              >
                {fromToken ? (
                  <>
                    <img
                      src={fromToken.logoUrl}
                      alt={fromToken.symbol}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=627EEA&color=fff&size=128`;
                      }}
                    />
                    <div className="text-left flex-1">
                      <div className="font-bold text-[#101010]">{fromToken.symbol}</div>
                      <div className="text-xs text-[#707070]">{fromToken.name}</div>
                    </div>
                  </>
                ) : (
                  <span className="text-[#707070] font-medium">Select token</span>
                )}
              </motion.button>
            </div>

            {/* Swap button */}
            <div className="flex justify-center -my-2 relative z-10">
              <motion.button
                whileHover={!isAnimating ? { scale: 1.1, rotate: 180 } : {}}
                whileTap={!isAnimating ? { scale: 0.9 } : {}}
                onClick={handleSwapTokens}
                disabled={isAnimating}
                className={`bg-white p-3 rounded-full border-4 border-[#fafafa] shadow-lg transition-shadow ${
                  isAnimating ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
                }`}
              >
                <ArrowDownUp className="w-5 h-5 text-[#2a2a2a]" />
              </motion.button>
            </div>

            {/* To Token */}
            <div className="bg-white p-4 rounded-xl border border-[#e0e0e0]">
              <label className="text-xs text-[#707070] uppercase font-medium mb-3 block">To</label>
              <motion.button
                whileHover={!isAnimating ? { scale: 1.01 } : {}}
                whileTap={!isAnimating ? { scale: 0.99 } : {}}
                onClick={() => !isAnimating && setSelectorType('to')}
                disabled={isAnimating}
                className={`w-full p-3 bg-[#fafafa] rounded-xl transition-colors flex items-center gap-3 ${
                  isAnimating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#f0f0f0]'
                }`}
              >
                {toToken ? (
                  <>
                    <img
                      src={toToken.logoUrl}
                      alt={toToken.symbol}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=F7931A&color=fff&size=128`;
                      }}
                    />
                    <div className="text-left flex-1">
                      <div className="font-bold text-[#101010]">{toToken.symbol}</div>
                      <div className="text-xs text-[#707070]">{toToken.name}</div>
                    </div>
                  </>
                ) : (
                  <span className="text-[#707070] font-medium">Select token</span>
                )}
              </motion.button>
            </div>

            {/* Swap button */}
            <motion.button
              whileHover={!isAnimating && fromToken && toToken ? { scale: 1.02 } : {}}
              whileTap={!isAnimating && fromToken && toToken ? { scale: 0.98 } : {}}
              onClick={handleSwap}
              disabled={isAnimating || !fromToken || !toToken}
              className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                !isAnimating && fromToken && toToken
                  ? 'bg-purple-600 text-white shadow-lg hover:shadow-xl cursor-pointer'
                  : 'bg-[#e0e0e0] text-[#a0a0a0] cursor-not-allowed'
              }`}
            >
              {isAnimating ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Dna className="w-5 h-5" />
                  </motion.div>
                  {PHASE_LABELS[phase]}
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Dna className="w-5 h-5" />
                  Initiate Mutation
                </span>
              )}
            </motion.button>

            {/* Token pairing */}
            {fromToken && toToken && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-purple-50 p-3 rounded-xl border border-purple-100"
              >
                <div className="flex items-center justify-center gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <img
                      src={fromToken.logoUrl}
                      alt={fromToken.symbol}
                      className="w-6 h-6 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=627EEA&color=fff&size=64`;
                      }}
                    />
                    <span className="font-medium text-purple-900">{fromToken.symbol}</span>
                  </div>
                  <motion.span 
                    className="text-purple-400"
                    animate={isAnimating ? { x: [0, 5, 0] } : {}}
                    transition={{ duration: 0.5, repeat: isAnimating ? Infinity : 0 }}
                  >
                    →
                  </motion.span>
                  <div className="flex items-center gap-2">
                    <img
                      src={toToken.logoUrl}
                      alt={toToken.symbol}
                      className="w-6 h-6 rounded-full"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=F7931A&color=fff&size=64`;
                      }}
                    />
                    <span className="font-medium text-purple-900">{toToken.symbol}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Token Selector */}
      <TokenSelector
        isOpen={selectorType !== null}
        onClose={() => setSelectorType(null)}
        onSelectToken={handleTokenSelect}
        selectedToken={selectorType === 'from' ? fromToken : toToken}
      />
    </>
  );
}