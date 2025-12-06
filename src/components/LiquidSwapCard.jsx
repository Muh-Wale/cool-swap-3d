import { motion } from 'framer-motion';
import { ChevronDown, ArrowDown, ArrowLeftRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import TokenSelector from './TokenSelector';

export default function LiquidSwapCard({ onTokenSelect, onSwapTokens, fromToken, toToken }) {
  const [selectorType, setSelectorType] = useState(null);
  const [isSwapping, setIsSwapping] = useState(false);
  const [amount, setAmount] = useState('10');
  const [particles, setParticles] = useState([]);
  const [toParticles, setToParticles] = useState([]);
  const [isFrenzied, setIsFrenzied] = useState(false);
  const [heatAnimationEnabled, setHeatAnimationEnabled] = useState(true);
  const animationFrameRef = useRef(null);
  const fromCanvasRef = useRef(null);
  const toCanvasRef = useRef(null);
  const fromTokenImageRef = useRef(null);
  const toTokenImageRef = useRef(null);

  const handleTokenSelect = (token) => {
    if (selectorType === 'from') {
      onTokenSelect('from', token);
      // Clear both tanks when changing from token
      setParticles([]);
      setToParticles([]);
    } else if (selectorType === 'to') {
      onTokenSelect('to', token);
      // Clear destination tank when changing to token
      setToParticles([]);
    }
    setSelectorType(null);
  };

  const handleSwitch = () => {
    setParticles([]);
    setToParticles([]);
    onSwapTokens();
  };

  // Load FROM token image for drawing
  useEffect(() => {
    if (fromToken) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = fromToken.logoUrl;
      img.onload = () => {
        fromTokenImageRef.current = img;
      };
      img.onerror = () => {
        const fallbackImg = new Image();
        fallbackImg.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=555&color=fff&size=128`;
        fallbackImg.onload = () => {
          fromTokenImageRef.current = fallbackImg;
        };
      };
    } else {
      fromTokenImageRef.current = null;
    }
  }, [fromToken]);

  // Load TO token image for drawing
  useEffect(() => {
    if (toToken) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = toToken.logoUrl;
      img.onload = () => {
        toTokenImageRef.current = img;
      };
      img.onerror = () => {
        const fallbackImg = new Image();
        fallbackImg.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=555&color=fff&size=128`;
        fallbackImg.onload = () => {
          toTokenImageRef.current = fallbackImg;
        };
      };
    } else {
      toTokenImageRef.current = null;
    }
  }, [toToken]);

  // Mini coin drawing function - LARGER with THINNER edge
  const drawMiniCoin = (ctx, x, y, size, rotation, glowIntensity = 0, tokenImageRef = null) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Much thinner edge
    const coinThickness = 1;
    const edgeSegments = 4;

    // Add glow effect if in frenzy mode
    if (glowIntensity > 0) {
      ctx.shadowColor = `rgba(255, ${150 - glowIntensity * 100}, 50, ${glowIntensity})`;
      ctx.shadowBlur = 12 * glowIntensity;
    }

    // Draw minimal coin edge layers
    for (let i = 0; i < edgeSegments; i++) {
      const z = (coinThickness / 2) - (i * coinThickness / edgeSegments);
      const normalizedPos = i / edgeSegments;
      const edgeLightness = Math.sin(normalizedPos * Math.PI) * 0.15;
      const baseColor = 55 + edgeLightness * 80;

      const gradient = ctx.createLinearGradient(-size, 0, size, 0);
      gradient.addColorStop(0, `hsl(0, 0%, ${baseColor - 15}%)`);
      gradient.addColorStop(0.5, `hsl(0, 0%, ${baseColor + 10}%)`);
      gradient.addColorStop(1, `hsl(0, 0%, ${baseColor - 15}%)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, z * 0.3, size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front face - simple dark background
    ctx.fillStyle = '#2a2a2a';
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    // Very thin metallic border
    const borderGradient = ctx.createLinearGradient(-size, -size, size, size);
    borderGradient.addColorStop(0, '#777');
    borderGradient.addColorStop(0.5, '#555');
    borderGradient.addColorStop(1, '#333');
    ctx.strokeStyle = borderGradient;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.stroke();

    // Draw token logo LARGE - takes up most of the coin
    if (tokenImageRef && tokenImageRef.current) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.85, 0, Math.PI * 2);
      ctx.clip();

      const logoSize = size * 1.8;
      ctx.drawImage(
        tokenImageRef.current,
        -logoSize / 2,
        -logoSize / 2,
        logoSize,
        logoSize
      );
      ctx.restore();
    }

    // Subtle shine overlay
    const shineGradient = ctx.createLinearGradient(-size, -size, size, size);
    shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
    shineGradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
    shineGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    shineGradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
    ctx.fillStyle = shineGradient;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  // Initialize and update particle count based on amount
  useEffect(() => {
    if (!fromToken) {
      setParticles([]);
      setToParticles([]);
      return;
    }

    const actualAmount = parseInt(amount) || 0;
    const visualParticleCount = Math.min(actualAmount, 150);
    const newParticles = [];

    for (let i = 0; i < visualParticleCount; i++) {
      newParticles.push({
        x: Math.random() * 220 + 30,
        y: Math.random() * 140 + 30,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        size: 14,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        heatAngle: Math.random() * Math.PI * 2,
        heatChangeTimer: Math.random() * 30,
      });
    }

    setParticles(newParticles);
    // Clear the destination tank when amount changes
    setToParticles([]);
  }, [amount, fromToken]);

  // Physics simulation
  useEffect(() => {
    if (!fromCanvasRef.current) return;

    const fromCanvas = fromCanvasRef.current;
    const fromCtx = fromCanvas.getContext('2d');
    const toCanvas = toCanvasRef.current;
    const toCtx = toCanvas?.getContext('2d');

    const animate = () => {
      // Clear canvases
      fromCtx.clearRect(0, 0, fromCanvas.width, fromCanvas.height);
      if (toCtx && toCanvas) {
        toCtx.clearRect(0, 0, toCanvas.width, toCanvas.height);
      }

      // Animate from tank particles
      if (fromToken && particles.length > 0) {
        const updatedParticles = [...particles];
        
        updatedParticles.forEach((particle, i) => {
          if (isFrenzied) {
            // === HEAT/GAS MOLECULE PHYSICS ===
            // Randomly change direction frequently (like gas molecules)
            particle.heatChangeTimer -= 1;
            if (particle.heatChangeTimer <= 0) {
              // Pick a completely new random direction
              particle.heatAngle = Math.random() * Math.PI * 2;
              particle.heatChangeTimer = 5 + Math.random() * 15; // Change direction every 5-20 frames
            }

            // Apply strong random impulse in current heat direction
            const heatForce = 2 + Math.random() * 3;
            particle.vx += Math.cos(particle.heatAngle) * heatForce * 0.3;
            particle.vy += Math.sin(particle.heatAngle) * heatForce * 0.3;

            // Add additional random jitter (Brownian motion)
            particle.vx += (Math.random() - 0.5) * 1.5;
            particle.vy += (Math.random() - 0.5) * 1.5;

            // Rapid rotation
            particle.rotation += particle.rotationSpeed * 8 + (Math.random() - 0.5) * 0.5;

            // Higher velocity cap for frenzied state
            const maxSpeed = 8;
            const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
            if (speed > maxSpeed) {
              particle.vx = (particle.vx / speed) * maxSpeed;
              particle.vy = (particle.vy / speed) * maxSpeed;
            }

            // Less damping when heated (molecules maintain energy)
            particle.vx *= 0.96;
            particle.vy *= 0.96;

            // Very weak gravity when heated (gas rises/floats)
            particle.vy += 0.01;

          } else {
            // === NORMAL LIQUID PHYSICS ===
            // Gravity
            particle.vy += 0.08;

            // Small random movement (liquid wobble)
            particle.vx += (Math.random() - 0.5) * 0.1;
            particle.vy += (Math.random() - 0.5) * 0.05;

            // Damping (liquid viscosity)
            particle.vx *= 0.98;
            particle.vy *= 0.98;

            // Normal rotation
            particle.rotation += particle.rotationSpeed;

            // Velocity cap for normal state
            const maxSpeed = 4;
            const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
            if (speed > maxSpeed) {
              particle.vx = (particle.vx / speed) * maxSpeed;
              particle.vy = (particle.vy / speed) * maxSpeed;
            }
          }

          // Update position
          particle.x += particle.vx;
          particle.y += particle.vy;

          // Boundary collisions with bounce
          const bounceFactor = isFrenzied ? 0.8 : 0.5;
          const padding = particle.size + 2;

          if (particle.x < padding) {
            particle.x = padding;
            particle.vx *= -bounceFactor;
            if (isFrenzied) particle.heatAngle = Math.random() * Math.PI * 2;
          }
          if (particle.x > fromCanvas.width - padding) {
            particle.x = fromCanvas.width - padding;
            particle.vx *= -bounceFactor;
            if (isFrenzied) particle.heatAngle = Math.random() * Math.PI * 2;
          }
          if (particle.y < padding) {
            particle.y = padding;
            particle.vy *= -bounceFactor;
            if (isFrenzied) particle.heatAngle = Math.random() * Math.PI * 2;
          }
          if (particle.y > fromCanvas.height - padding) {
            particle.y = fromCanvas.height - padding;
            particle.vy *= -bounceFactor;
            if (isFrenzied) particle.heatAngle = Math.random() * Math.PI * 2;
          }

          // Particle-particle collisions
          for (let j = i + 1; j < updatedParticles.length; j++) {
            const other = updatedParticles[j];
            const dx = other.x - particle.x;
            const dy = other.y - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minDist = particle.size + other.size;

            if (dist < minDist && dist > 0) {
              // Separate overlapping particles
              const angle = Math.atan2(dy, dx);
              const overlap = minDist - dist;
              const separationForce = overlap * 0.5;

              particle.x -= Math.cos(angle) * separationForce;
              particle.y -= Math.sin(angle) * separationForce;
              other.x += Math.cos(angle) * separationForce;
              other.y += Math.sin(angle) * separationForce;

              // Elastic collision response
              const collisionForce = isFrenzied ? 0.8 : 0.3;
              
              // Exchange velocities along collision axis
              const nx = dx / dist;
              const ny = dy / dist;
              const dvx = particle.vx - other.vx;
              const dvy = particle.vy - other.vy;
              const dvn = dvx * nx + dvy * ny;

              if (dvn > 0) {
                particle.vx -= dvn * nx * collisionForce;
                particle.vy -= dvn * ny * collisionForce;
                other.vx += dvn * nx * collisionForce;
                other.vy += dvn * ny * collisionForce;
              }

              // Random direction change on collision when heated
              if (isFrenzied) {
                particle.heatAngle = Math.random() * Math.PI * 2;
                other.heatAngle = Math.random() * Math.PI * 2;
              }
            }
          }

          // Draw mini coin with glow if frenzied
          const glowIntensity = isFrenzied ? 0.7 + Math.random() * 0.3 : 0;
          drawMiniCoin(fromCtx, particle.x, particle.y, particle.size, particle.rotation, glowIntensity, fromTokenImageRef);
        });

        // Update state occasionally for React (not every frame for performance)
        if (isFrenzied && Math.random() < 0.1) {
          setParticles([...updatedParticles]);
        }
      }

      // Animate to tank particles (normal physics only)
      if (toToken && toParticles.length > 0) {
        toParticles.forEach((particle, i) => {
          // Gravity
          particle.vy += 0.08;

          // Small random movement
          particle.vx += (Math.random() - 0.5) * 0.1;
          particle.vy += (Math.random() - 0.5) * 0.05;

          // Damping
          particle.vx *= 0.98;
          particle.vy *= 0.98;

          // Update position
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.rotation += particle.rotationSpeed;

          // Boundaries
          const padding = particle.size + 2;
          if (particle.x < padding) {
            particle.x = padding;
            particle.vx *= -0.5;
          }
          if (particle.x > toCanvas.width - padding) {
            particle.x = toCanvas.width - padding;
            particle.vx *= -0.5;
          }
          if (particle.y > toCanvas.height - padding) {
            particle.y = toCanvas.height - padding;
            particle.vy *= -0.6;
          }
          if (particle.y < padding) {
            particle.y = padding;
            particle.vy *= -0.5;
          }

          // Collision with other particles
          for (let j = i + 1; j < toParticles.length; j++) {
            const other = toParticles[j];
            const dx = other.x - particle.x;
            const dy = other.y - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minDist = particle.size + other.size;

            if (dist < minDist && dist > 0) {
              const angle = Math.atan2(dy, dx);
              const overlap = minDist - dist;

              particle.x -= Math.cos(angle) * overlap * 0.5;
              particle.y -= Math.sin(angle) * overlap * 0.5;
              other.x += Math.cos(angle) * overlap * 0.5;
              other.y += Math.sin(angle) * overlap * 0.5;

              const nx = dx / dist;
              const ny = dy / dist;
              const dvx = particle.vx - other.vx;
              const dvy = particle.vy - other.vy;
              const dvn = dvx * nx + dvy * ny;

              if (dvn > 0) {
                particle.vx -= dvn * nx * 0.3;
                particle.vy -= dvn * ny * 0.3;
                other.vx += dvn * nx * 0.3;
                other.vy += dvn * ny * 0.3;
              }
            }
          }

          drawMiniCoin(toCtx, particle.x, particle.y, particle.size, particle.rotation, 0, toTokenImageRef);
        });
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [fromToken, toToken, particles, toParticles, isFrenzied]);

  const handleSwap = async () => {
    if (!fromToken || !toToken || isSwapping || particles.length === 0) return;

    setIsSwapping(true);

    // Heat-up/frenzy phase: particles move like heated gas molecules
    if (heatAnimationEnabled) {
      setIsFrenzied(true);
      await new Promise(resolve => setTimeout(resolve, 3000));
      setIsFrenzied(false);
    }

    // Transfer particles to destination tank with high velocity
    const transferredParticles = particles.map(p => ({
      ...p,
      x: Math.random() * 220 + 30,
      y: Math.random() * 140 + 30,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      heatAngle: Math.random() * Math.PI * 2,
      heatChangeTimer: Math.random() * 30,
    }));

    setToParticles(transferredParticles);
    setParticles([]);
    setIsSwapping(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-[#E0E0E0]"
      >
        <div className="p-6">
          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-xs text-[#707070] mb-2 font-medium uppercase">
              Amount (Max 150 particles displayed)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="10"
              max="1000"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-[#2A2A2A] transition-colors text-lg font-semibold"
              placeholder="Enter amount"
            />
          </div>

          {/* Heat Animation Toggle */}
          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              id="heatAnimation"
              checked={heatAnimationEnabled}
              onChange={(e) => setHeatAnimationEnabled(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-[#2A2A2A] focus:ring-[#2A2A2A] cursor-pointer"
            />
            <label htmlFor="heatAnimation" className="text-sm text-[#707070] font-medium cursor-pointer">
              Enable Transaction Animation
            </label>
          </div>

          {/* Tanks Section */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* From Tank */}
              <div className="relative">
                <div className="text-xs text-[#707070] mb-2 font-medium uppercase text-center">From</div>

                {/* Tank Container */}
                <div 
                  className={`relative rounded-xl border-2 overflow-hidden h-64 transition-all duration-300 ${
                    isFrenzied 
                      ? 'bg-gradient-to-b from-orange-50 to-red-100 border-orange-400' 
                      : 'bg-gradient-to-b from-gray-50 to-gray-100 border-gray-300'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none z-10" />
                  
                  {/* Heat glow effect */}
                  {isFrenzied && (
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent animate-pulse pointer-events-none z-5" />
                  )}

                  <canvas
                    ref={fromCanvasRef}
                    width={280}
                    height={256}
                    className="absolute inset-0 w-full h-full"
                  />

                  <div className="absolute bottom-3 left-0 right-0 z-20">
                    <button
                      onClick={() => setSelectorType('from')}
                      className="mx-auto flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-300 hover:border-gray-400 transition-colors shadow-sm"
                    >
                      {fromToken ? (
                        <>
                          <img
                            src={fromToken.logoUrl}
                            alt={fromToken.symbol}
                            className="w-6 h-6 rounded-full"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${fromToken.symbol}&background=555&color=fff&size=128`;
                            }}
                          />
                          <span className="text-sm font-bold text-gray-900">{fromToken.symbol}</span>
                        </>
                      ) : (
                        <span className="text-sm font-medium text-gray-600">Select Token</span>
                      )}
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* To Tank */}
              <div className="relative">
                <div className="text-xs text-[#707070] mb-2 font-medium uppercase text-center">To</div>

                <div className="relative bg-gradient-to-b from-gray-50 to-gray-100 rounded-xl border-2 border-gray-300 overflow-hidden h-64">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none z-10" />

                  <canvas
                    ref={toCanvasRef}
                    width={280}
                    height={256}
                    className="absolute inset-0 w-full h-full"
                  />

                  <div className="absolute bottom-3 left-0 right-0 z-20">
                    <button
                      onClick={() => setSelectorType('to')}
                      className="mx-auto flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-300 hover:border-gray-400 transition-colors shadow-sm"
                    >
                      {toToken ? (
                        <>
                          <img
                            src={toToken.logoUrl}
                            alt={toToken.symbol}
                            className="w-6 h-6 rounded-full"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${toToken.symbol}&background=555&color=fff&size=128`;
                            }}
                          />
                          <span className="text-sm font-bold text-gray-900">{toToken.symbol}</span>
                        </>
                      ) : (
                        <span className="text-sm font-medium text-gray-600">Select Token</span>
                      )}
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Controls */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSwitch}
                disabled={!fromToken && !toToken}
                className="p-3 bg-white hover:bg-gray-100 rounded-full shadow-lg border-2 border-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeftRight className="w-5 h-5 text-gray-700" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSwap}
                disabled={!fromToken || !toToken || isSwapping || particles.length === 0}
                className={`p-4 rounded-full shadow-lg border-4 transition-all ${
                  fromToken && toToken && !isSwapping && particles.length > 0
                    ? isFrenzied 
                      ? 'bg-orange-500 hover:bg-orange-600 border-white cursor-pointer animate-pulse'
                      : 'bg-[#2A2A2A] hover:bg-[#101010] border-white cursor-pointer'
                    : 'bg-gray-300 border-gray-200 cursor-not-allowed opacity-50'
                }`}
              >
                <ArrowDown className={`w-6 h-6 ${
                  fromToken && toToken && !isSwapping && particles.length > 0
                    ? 'text-white'
                    : 'text-gray-500'
                }`} />
              </motion.button>
            </div>
          </div>

          {/* Info */}
          {isSwapping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center text-sm text-[#707070]"
            >
              {isFrenzied ? '🔥 Transaction Heating Up' : `Transferring ${amount} tokens...`}
            </motion.div>
          )}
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