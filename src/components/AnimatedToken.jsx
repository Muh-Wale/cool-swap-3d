import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

export default function AnimatedToken({ token, animationEnabled = true }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const animationFrameRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  const resetStyles = {
    margin: 0,
    padding: 0,
  };

  useEffect(() => {
    if (!animationEnabled) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      setRotation({ x: 0, y: 0 });
      return;
    }

    startTimeRef.current = Date.now();
    let lastTime = 0;

    const animate = (currentTime) => {
      // Throttle updates to ~60fps for smoother animation
      if (currentTime - lastTime >= 16) {
        const elapsed = Date.now() - startTimeRef.current;
        const y = (elapsed / 20) % 360;
        const x = Math.sin(elapsed / 1000) * 15;

        setRotation({ x, y });
        lastTime = currentTime;
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animationEnabled]);

  if (!token) {
    return (
      <div className="w-40 h-40 md:w-48 md:h-48 flex items-center justify-center" style={resetStyles}>
        <div className="w-full h-full rounded-full border-2 border-dashed border-gray-800 flex items-center justify-center" style={resetStyles}>
          <span className="text-gray-700 text-sm" style={resetStyles}>No token</span>
        </div>
      </div>
    );
  }

  // Coin thickness in pixels
  const coinThickness = 16;
  // Number of edge segments for smooth appearance
  const edgeSegments = 40;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={token.symbol}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
        }}
        className="relative w-40 h-40 md:w-48 md:h-48 mx-auto"
        style={{
          perspective: '1000px',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Floating animation wrapper */}
        <motion.div
          animate={animationEnabled ? {
            y: [0, -15, 0],
          } : {}}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full relative"
          style={{
            transformStyle: 'preserve-3d',
            margin: 0,
            padding: 0,
          }}
        >
          {/* Main 3D coin container */}
          <div
            className="w-full h-full relative"
            style={{
              transform: animationEnabled
                ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                : 'rotateX(0deg) rotateY(0deg)',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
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
              {/* Bright metallic base - matching brightness */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(145deg, #4a4a4a 0%, #3a3a3a 50%, #2a2a2a 100%)',
                  ...resetStyles,
                }}
              />

              {/* Metallic border with gradient */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  border: '4px solid transparent',
                  background: 'linear-gradient(145deg, #888 0%, #666 50%, #444 100%) border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  ...resetStyles,
                }}
              />

              {/* Token logo container - brighter background */}
              <div
                className="absolute inset-3 rounded-full overflow-hidden flex items-center justify-center p-3"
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

              {/* Shine overlay */}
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

            {/* Coin edge - continuous cylinder effect */}
            {[...Array(edgeSegments)].map((_, i) => {
              const z = (coinThickness / 2) - (i * coinThickness / edgeSegments);
              // Calculate lighting based on position for rounded edge effect
              const normalizedPos = i / edgeSegments;
              const edgeLightness = Math.sin(normalizedPos * Math.PI) * 0.15;
              const baseColor = 70 + edgeLightness * 100; // Range from ~70 to ~85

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

            {/* Back face */}
            <div
              className="absolute inset-0 rounded-full overflow-hidden"
              style={{
                transform: `translateZ(${-coinThickness / 2}px) rotateY(180deg)`,
                transformStyle: 'preserve-3d',
                zIndex: 10,
                margin: 0,
                padding: 0,
              }}
            >
              {/* Bright metallic base */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(145deg, #4a4a4a 0%, #3a3a3a 50%, #2a2a2a 100%)',
                  ...resetStyles,
                }}
              />

              {/* Metallic border */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  border: '4px solid transparent',
                  background: 'linear-gradient(145deg, #888 0%, #666 50%, #444 100%) border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  ...resetStyles,
                }}
              />

              {/* Token logo on back */}
              <div
                className="absolute inset-3 rounded-full overflow-hidden flex items-center justify-center p-3"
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

              {/* Shine overlay - reversed for back */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: `linear-gradient(
                    315deg,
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
          </div>
        </motion.div>

        {/* Shadow */}
        {animationEnabled && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-black/40 rounded-full blur-lg"
            style={resetStyles}
          />
        )}

        {/* Token name label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center whitespace-nowrap"
          style={resetStyles}
        >
          <div className="text-lg md:text-xl font-bold" style={resetStyles}>${token.symbol}</div>
          <div className="text-xs text-gray-500" style={resetStyles}>{token.name}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}