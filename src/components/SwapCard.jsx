import { motion } from 'framer-motion';
import { ChevronDown, ArrowDownUp, Settings } from 'lucide-react';
import { useState } from 'react';
import TokenSelector from './TokenSelector';

export default function SwapCard({ onTokenSelect, onSwapTokens, fromToken, toToken }) {
  const [selectorType, setSelectorType] = useState(null);

  const handleTokenSelect = (token) => {
    if (selectorType === 'from') {
      onTokenSelect('from', token);
    } else if (selectorType === 'to') {
      onTokenSelect('to', token);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}

        className="w-full max-w-lg bg-white rounded-xl shadow-lg border border-[#E0E0E0]"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-[#E0E0E0]">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-[#101010]">Swap Tokens</h2>
            <button className="p-2.5 hover:bg-[#FAFAFA] rounded-xl transition-colors">
              <Settings className="w-5 h-5 text-[#707070]" />
            </button>
          </div>
        </div>

        {/* Swap body */}
        <div className="p-6 space-y-4">
          {/* From token */}
          <div className="relative">
            <div className="text-xs text-gray-500 mb-2 font-medium">FROM</div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectorType('from')}
              className="w-full p-4 bg-[#252525] hover:bg-[#2a2a2a] rounded-xl border border-gray-800 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {fromToken ? (
                    <>
                      <img
                        src={fromToken.logoUrl}
                        alt={fromToken.symbol}
                        className="w-10 h-10 rounded-full"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=555&color=fff&size=128`;
                        }}
                      />
                      <div className="text-left">
                        <div className="text-lg font-bold text-white">{fromToken.symbol}</div>
                        <div className="text-xs text-gray-500">{fromToken.name}</div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2a2a2a] rounded-full flex items-center justify-center">
                        <span className="text-lg text-gray-600">?</span>
                      </div>
                      <span className="text-base font-medium text-gray-400">Select token</span>
                    </div>
                  )}
                </div>
                <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </div>
            </motion.button>
          </div>

          {/* Swap arrow */}
          <div className="flex justify-center -my-1 relative z-10">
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
            <div className="text-xs text-gray-500 mt-3 mb-2 font-medium">TO</div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectorType('to')}
              className="w-full p-4 bg-[#252525] hover:bg-[#2a2a2a] rounded-xl border border-gray-800 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {toToken ? (
                    <>
                      <img
                        src={toToken.logoUrl}
                        alt={toToken.symbol}
                        className="w-10 h-10 rounded-full"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=555&color=fff&size=128`;
                        }}
                      />
                      <div className="text-left">
                        <div className="text-lg font-bold text-white">{toToken.symbol}</div>
                        <div className="text-xs text-gray-500">{toToken.name}</div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2a2a2a] rounded-full flex items-center justify-center">
                        <span className="text-lg text-gray-600">?</span>
                      </div>
                      <span className="text-base font-medium text-gray-400">Select token</span>
                    </div>
                  )}
                </div>
                <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </div>
            </motion.button>
          </div>

          {/* Swap button */}
          {/* <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!fromToken || !toToken}
            className={`w-full p-4 rounded-xl font-semibold text-base transition-all mt-2 ${
              fromToken && toToken
                ? 'bg-white hover:bg-gray-200 text-black'
                : 'bg-[#2a2a2a] text-gray-600 cursor-not-allowed'
            }`}
          >
            {!fromToken || !toToken ? 'Select tokens to swap' : 'Swap Tokens'}
          </motion.button> */}

          {/* Info text */}
          {/* {fromToken && toToken && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-xs text-gray-600 bg-[#252525] rounded-lg p-3 mt-2"
            >
              UI demonstration - No actual swap will be executed
            </motion.div>
          )} */}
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
