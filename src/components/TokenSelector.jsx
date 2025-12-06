import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { useState } from 'react';

const POPULAR_TOKENS = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: '0x0000000000000000000000000000000000000000',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png',
  },
  {
    symbol: 'USDT',
    name: 'Tether USD',
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48/logo.png',
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599/logo.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x6B175474E89094C44Da98b954EedeAC495271d0F/logo.png',
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984/logo.png',
  },
  {
    symbol: 'LINK',
    name: 'ChainLink',
    address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x514910771AF9Ca656af840dff83E8264EcF986CA/logo.png',
  },
  {
    symbol: 'MATIC',
    name: 'Polygon',
    address: '0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0/logo.png',
  },
  {
    symbol: 'AAVE',
    name: 'Aave',
    address: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9/logo.png',
  },
  {
    symbol: 'SHIB',
    name: 'Shiba Inu',
    address: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE/logo.png',
  },
];

export default function TokenSelector({ isOpen, onClose, onSelectToken, selectedToken }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTokens = POPULAR_TOKENS.filter(
    token =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E0E0E0] z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E0E0E0]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-[#101010]">Select Token</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-[#FAFAFA] rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-[#707070]" />
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#707070]" />
                <input
                  type="text"
                  placeholder="Search by name or symbol"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#FAFAFA] border border-[#E0E0E0] rounded-xl text-[#101010] placeholder-[#707070] focus:outline-none focus:ring-2 focus:ring-[#2A2A2A] focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>

            {/* Token List */}
            <div className="max-h-96 overflow-y-auto p-4">
              {filteredTokens.map((token) => (
                <motion.button
                  key={token.address}
                  onClick={() => {
                    onSelectToken(token);
                    onClose();
                  }}
                  whileHover={{ scale: 1.005, x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  className={`w-full p-4 rounded-2xl mb-2 flex items-center gap-4 transition-all ${
                    selectedToken?.symbol === token.symbol
                      ? 'bg-[#F0F0F0] border border-[#2A2A2A]'
                      : 'bg-[#FAFAFA] hover:bg-[#F0F0F0] border border-[#E0E0E0] hover:border-[#2A2A2A]'
                  }`}
                >
                  <img
                    src={token.logoUrl}
                    alt={token.symbol}
                    className="w-12 h-12 rounded-full ring-2 ring-[#E0E0E0]"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${token.symbol}&background=E0E0E0&color=2A2A2A&size=128`;
                    }}
                  />
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-[#101010]">{token.symbol}</div>
                    <div className="text-sm text-[#707070]">{token.name}</div>
                  </div>
                  {selectedToken?.symbol === token.symbol && (
                    <div className="w-2.5 h-2.5 bg-[#2A2A2A] rounded-full" />
                  )}
                </motion.button>
              ))}

              {filteredTokens.length === 0 && (
                <div className="text-center py-12 text-[#707070]">
                  No tokens found
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
