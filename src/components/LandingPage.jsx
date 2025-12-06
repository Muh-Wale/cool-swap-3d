import { motion } from 'framer-motion';
import { ArrowRight, Coins, Sparkles } from 'lucide-react';

export default function LandingPage({ onStart, onStartFluid, onStartLiquid, onStartDNA }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center">
        {/* Logo/Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 20,
            duration: 0.8,
          }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-[#2A2A2A] to-[#101010] rounded-full flex items-center justify-center shadow-2xl">
              <Coins className="w-16 h-16 text-white" strokeWidth={1.5} />
            </div>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-gradient-to-br from-[#2A2A2A] to-[#101010] rounded-full blur-xl -z-10"
            />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-[#101010]"
        >
          Token Swap Interface
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl md:text-2xl text-[#707070] mb-12 max-w-2xl mx-auto"
        >
          Experience the future of token swapping with stunning 3D visualizations
          and seamless interactions
        </motion.p>

        {/* Features */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto"
        >
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#FAFAFA] rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Sparkles className="w-6 h-6 text-[#2A2A2A]" />
            </div>
            <h3 className="text-lg font-semibold text-[#101010] mb-2">3D Visualization</h3>
            <p className="text-sm text-[#707070]">
              Interactive 3D token animations that bring your swaps to life
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#FAFAFA] rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Coins className="w-6 h-6 text-[#2A2A2A]" />
            </div>
            <h3 className="text-lg font-semibold text-[#101010] mb-2">Easy Swapping</h3>
            <p className="text-sm text-[#707070]">
              Intuitive interface for seamless token swapping experience
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#FAFAFA] rounded-lg flex items-center justify-center mb-4 mx-auto">
              <ArrowRight className="w-6 h-6 text-[#2A2A2A]" />
            </div>
            <h3 className="text-lg font-semibold text-[#101010] mb-2">Real-time Updates</h3>
            <p className="text-sm text-[#707070]">
              Watch your tokens transform in real-time with smooth animations
            </p>
          </div>
        </motion.div> */}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="group bg-[#2A2A2A] hover:bg-[#101010] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3"
          >
            1. Launch 3D Swap
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartFluid}
            className="group bg-white hover:bg-[#FAFAFA] text-[#2A2A2A] px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3 border-2 border-[#2A2A2A]"
          >
            2. Fluid Movement
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartLiquid}
            className="group bg-gradient-to-r from-[#2A2A2A] to-[#404040] hover:from-[#101010] hover:to-[#2A2A2A] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3"
          >
            3. Liquid Particles
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartDNA}
            className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3"
          >
            4. DNA Mutation
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 2.25 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="text-sm text-[#A0A0A0] mt-8"
        >
          UI demonstration - No actual transactions will be executed
        </motion.p>
      </div>
    </div>
  );
}
