import { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';

// Token colors defined outside component - real crypto brand colors
const TOKEN_COLORS = {
  'BTC': { primary: 0xF7931A, secondary: 0xFFAA44 },       // Bitcoin Orange
  'WBTC': { primary: 0xF7931A, secondary: 0xFFAA44 },     // Wrapped Bitcoin (same as BTC)
  'ETH': { primary: 0x627EEA, secondary: 0x8B9FEE },       // Ethereum Purple
  'USDT': { primary: 0x26A17B, secondary: 0x50C9A0 },      // Tether Green
  'USDC': { primary: 0x2775CA, secondary: 0x5599DD },      // USD Coin Blue
  'DAI': { primary: 0xF5AC37, secondary: 0xFFCC66 },       // DAI Gold/Yellow
  'BNB': { primary: 0xF3BA2F, secondary: 0xFFD666 },       // Binance Yellow
  'SOL': { primary: 0x9945FF, secondary: 0xBB77FF },       // Solana Purple
  'ADA': { primary: 0x0033AD, secondary: 0x3366DD },       // Cardano Blue
  'DOT': { primary: 0xE6007A, secondary: 0xFF4499 },       // Polkadot Pink
  'MATIC': { primary: 0x8247E5, secondary: 0xA370F7 },     // Polygon Purple
  'UNI': { primary: 0xFF007A, secondary: 0xFF4499 },       // Uniswap Pink
  'LINK': { primary: 0x2A5ADA, secondary: 0x5B85FF },      // Chainlink Blue
  'AAVE': { primary: 0xB6509E, secondary: 0xD48BBD },      // Aave Purple
  'SHIB': { primary: 0xFFA409, secondary: 0xFFCC66 },      // Shiba Inu Orange
  'AVAX': { primary: 0xE84142, secondary: 0xFF6B6B },      // Avalanche Red
  'XRP': { primary: 0x23292F, secondary: 0x4A5568 },       // Ripple Dark Gray
  'TRX': { primary: 0xEF0027, secondary: 0xFF4466 },       // Tron Red
  'ATOM': { primary: 0x2E3148, secondary: 0x5B5F7B },      // Cosmos Dark Blue
  'LTC': { primary: 0x345D9D, secondary: 0x5B85DD },       // Litecoin Blue
};

const getTokenColors = (symbol) => {
  return TOKEN_COLORS[symbol] || { primary: 0x888888, secondary: 0xAAAAAA };
};

export default function ThreeHelixScene({ 
  fromToken = 'ETH', 
  toToken = 'BTC', 
  phase = 'idle', 
  slippage = 0, 
  onPhaseComplete 
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef({
    initialized: false,
    renderer: null,
    scene: null,
    camera: null,
    mainGroup: null,
    strand1: null,
    strand2: null,
    nucleotides: [],
    logoMesh: null,
    ringMesh: null,
    logoPlane: null,
    animationId: null,
  });
  
  // Use refs for values that the animation loop needs
  const propsRef = useRef({
    fromToken,
    toToken,
    phase,
    slippage,
    onPhaseComplete,
    phaseStartTime: Date.now(),
    displayedToken: fromToken, // What token colors are currently shown
  });

  // Update props ref whenever props change
  useEffect(() => {
    const prev = propsRef.current;
    
    // If phase changed, update start time
    if (prev.phase !== phase) {
      propsRef.current.phaseStartTime = Date.now();
      
      // When going back to idle after settle, keep the toToken colors
      if (phase === 'idle' && prev.phase === 'settle') {
        propsRef.current.displayedToken = prev.toToken;
      }
      
      // When starting new swap, set displayed to fromToken
      if (phase === 'build') {
        propsRef.current.displayedToken = fromToken;
        // Update helix to fromToken colors at start of swap
        setHelixColors(fromToken);
      }
    }
    
    // If tokens changed while idle, update display
    if (phase === 'idle' && (prev.fromToken !== fromToken)) {
      propsRef.current.displayedToken = fromToken;
      setHelixColors(fromToken);
    }
    
    propsRef.current.fromToken = fromToken;
    propsRef.current.toToken = toToken;
    propsRef.current.phase = phase;
    propsRef.current.slippage = slippage;
    propsRef.current.onPhaseComplete = onPhaseComplete;
  }, [fromToken, toToken, phase, slippage, onPhaseComplete]);

  // Function to set helix colors
  const setHelixColors = useCallback((tokenSymbol) => {
    const s = sceneRef.current;
    if (!s.initialized) return;
    
    const colors = getTokenColors(tokenSymbol);
    const primary = new THREE.Color(colors.primary);
    const secondary = new THREE.Color(colors.secondary);

    if (s.strand1) {
      s.strand1.material.color.copy(primary);
      s.strand1.material.emissive.copy(primary).multiplyScalar(0.2);
    }
    if (s.strand2) {
      s.strand2.material.color.copy(primary);
      s.strand2.material.emissive.copy(primary).multiplyScalar(0.2);
    }

    s.nucleotides.forEach(group => {
      group.children.forEach(child => {
        const type = child.userData.type;
        if (type === 'sphere1' || type === 'sphere2') {
          child.material.color.copy(primary);
          child.material.emissive.copy(primary).multiplyScalar(0.3);
        } else if (type === 'bar' || type === 'center') {
          child.material.color.copy(secondary);
          if (child.material.emissive) {
            child.material.emissive.copy(secondary).multiplyScalar(0.4);
          }
        }
      });
    });
  }, []);

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const s = sceneRef.current;
    
    // Clean up if already initialized
    if (s.initialized) {
      if (s.animationId) cancelAnimationFrame(s.animationId);
      if (s.renderer && s.renderer.domElement && container.contains(s.renderer.domElement)) {
        container.removeChild(s.renderer.domElement);
      }
      if (s.renderer) s.renderer.dispose();
    }

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080810);
    s.scene = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 14);
    s.camera = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    s.renderer = renderer;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x4466ff, 0.3);
    fillLight.position.set(-5, 0, -5);
    scene.add(fillLight);

    // Main group
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);
    s.mainGroup = mainGroup;

    // DNA Parameters
    const params = {
      radius: 1.5,
      height: 9,
      turns: 4,
      segments: 100,
      nucleotideCount: 24,
    };

    // Initial colors
    const initColors = getTokenColors(propsRef.current.fromToken);

    // Create strands
    const createStrand = (offset, color) => {
      const points = [];
      for (let i = 0; i <= params.segments; i++) {
        const t = i / params.segments;
        const angle = params.turns * Math.PI * 2 * t + offset;
        const y = (t - 0.5) * params.height;
        points.push(new THREE.Vector3(
          Math.cos(angle) * params.radius,
          y,
          Math.sin(angle) * params.radius
        ));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, params.segments, 0.08, 12, false);
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.7,
        roughness: 0.2,
        emissive: new THREE.Color(color).multiplyScalar(0.2),
      });
      return new THREE.Mesh(geo, mat);
    };

    s.strand1 = createStrand(0, initColors.primary);
    s.strand2 = createStrand(Math.PI, initColors.primary);
    mainGroup.add(s.strand1);
    mainGroup.add(s.strand2);

    // Create nucleotides
    s.nucleotides = [];
    for (let i = 0; i < params.nucleotideCount; i++) {
      const t = (i + 0.5) / params.nucleotideCount;
      const angle = params.turns * Math.PI * 2 * t;
      const y = (t - 0.5) * params.height;
      const x1 = Math.cos(angle) * params.radius;
      const z1 = Math.sin(angle) * params.radius;
      const x2 = Math.cos(angle + Math.PI) * params.radius;
      const z2 = Math.sin(angle + Math.PI) * params.radius;

      const group = new THREE.Group();
      group.userData = { index: i, t, angle, y, x1, z1, x2, z2, spread: 0 };

      // Bar
      const barGeo = new THREE.CylinderGeometry(0.06, 0.06, params.radius * 2, 8);
      const barMat = new THREE.MeshStandardMaterial({
        color: initColors.secondary,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 1,
      });
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.rotation.set(0, -angle, Math.PI / 2);
      bar.position.set(0, y, 0);
      bar.userData = { type: 'bar' };
      group.add(bar);

      // Spheres
      const sphereGeo = new THREE.SphereGeometry(0.2, 16, 16);
      
      const s1Mat = new THREE.MeshStandardMaterial({
        color: initColors.primary,
        metalness: 0.6,
        roughness: 0.2,
        emissive: new THREE.Color(initColors.primary).multiplyScalar(0.3),
      });
      const sphere1 = new THREE.Mesh(sphereGeo, s1Mat);
      sphere1.position.set(x1, y, z1);
      sphere1.userData = { type: 'sphere1', baseX: x1, baseY: y, baseZ: z1 };
      group.add(sphere1);

      const s2Mat = new THREE.MeshStandardMaterial({
        color: initColors.primary,
        metalness: 0.6,
        roughness: 0.2,
        emissive: new THREE.Color(initColors.primary).multiplyScalar(0.3),
      });
      const sphere2 = new THREE.Mesh(sphereGeo.clone(), s2Mat);
      sphere2.position.set(x2, y, z2);
      sphere2.userData = { type: 'sphere2', baseX: x2, baseY: y, baseZ: z2 };
      group.add(sphere2);

      // Center
      const centerGeo = new THREE.OctahedronGeometry(0.15, 0);
      const centerMat = new THREE.MeshStandardMaterial({
        color: initColors.secondary,
        metalness: 0.8,
        roughness: 0.1,
        emissive: new THREE.Color(initColors.secondary).multiplyScalar(0.4),
        transparent: true,
        opacity: 1,
      });
      const center = new THREE.Mesh(centerGeo, centerMat);
      center.position.set(0, y, 0);
      center.userData = { type: 'center', baseY: y };
      group.add(center);

      mainGroup.add(group);
      s.nucleotides.push(group);
    }

    // Logo
    const logoPlane = new THREE.Group();
    const logoGeo = new THREE.CircleGeometry(0.8, 32);
    const logoMat = new THREE.MeshBasicMaterial({
      color: initColors.primary,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    s.logoMesh = new THREE.Mesh(logoGeo, logoMat);
    logoPlane.add(s.logoMesh);

    const ringGeo = new THREE.RingGeometry(0.85, 1.0, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: initColors.secondary,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    s.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    logoPlane.add(s.ringMesh);
    mainGroup.add(logoPlane);
    s.logoPlane = logoPlane;

    s.initialized = true;

    // Resize
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation
    const animate = () => {
      const props = propsRef.current;
      const { mainGroup, strand1, strand2, nucleotides, logoMesh, ringMesh, logoPlane } = s;
      
      if (!mainGroup) {
        s.animationId = requestAnimationFrame(animate);
        return;
      }

      const elapsed = Date.now() - props.phaseStartTime;
      const phase = props.phase;
      const fromColors = getTokenColors(props.fromToken);
      const toColors = getTokenColors(props.toToken);
      const slippageVal = props.slippage;

      // Base rotation
      mainGroup.rotation.y += phase === 'idle' ? 0.005 : 0.002;

      // Phase logic
      if (phase === 'idle') {
        mainGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1;
        mainGroup.scale.setScalar(1);
        logoMesh.material.opacity = 0;
        ringMesh.material.opacity = 0;
        
        // Ensure positions are reset
        nucleotides.forEach(g => {
          g.userData.spread = 0;
          g.children.forEach(c => {
            const u = c.userData;
            if (u.type === 'sphere1' || u.type === 'sphere2') {
              c.position.set(u.baseX, u.baseY, u.baseZ);
            } else if (u.type === 'bar') {
              c.scale.x = 1;
              c.material.opacity = 1;
            } else if (u.type === 'center') {
              c.position.y = u.baseY;
              c.material.opacity = 1;
              c.rotation.set(0, 0, 0);
            }
            if (c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 0.3;
            }
          });
        });
      }
      
      else if (phase === 'build') {
        const progress = Math.min(elapsed / 1000, 1);
        const pulse = Math.sin(elapsed * 0.02) * 0.5 + 0.5;
        
        mainGroup.scale.set(1 + progress * 0.05, 1 - progress * 0.1, 1 + progress * 0.05);
        
        nucleotides.forEach(g => {
          g.children.forEach(c => {
            if (c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 0.3 + pulse * 0.5;
            }
          });
        });

        if (elapsed > 1000 && props.onPhaseComplete) {
          props.onPhaseComplete('unzip');
        }
      }
      
      else if (phase === 'unzip') {
        const duration = 2000;
        const progress = Math.min(elapsed / duration, 1);

        nucleotides.forEach((g, i) => {
          const delay = (i / nucleotides.length) * 0.5;
          const lp = Math.max(0, Math.min(1, (progress - delay) * 2));
          const eased = 1 - Math.pow(1 - lp, 2);
          
          g.userData.spread = eased;
          const spread = eased * 1.5;

          g.children.forEach(c => {
            const u = c.userData;
            if (u.type === 'sphere1') {
              c.position.x = u.baseX * (1 + spread);
              c.position.z = u.baseZ * (1 + spread);
            } else if (u.type === 'sphere2') {
              c.position.x = u.baseX * (1 + spread);
              c.position.z = u.baseZ * (1 + spread);
            } else if (u.type === 'bar') {
              c.scale.x = 1 + spread;
              c.material.opacity = 1 - eased * 0.7;
            } else if (u.type === 'center') {
              c.position.y = u.baseY + eased * 0.5;
              c.rotation.x += 0.03;
              c.rotation.z += 0.02;
              c.material.opacity = 1 - eased * 0.5;
            }
          });
        });

        if (elapsed > duration && props.onPhaseComplete) {
          props.onPhaseComplete('mutate');
        }
      }
      
      else if (phase === 'mutate') {
        const duration = 2500;
        const progress = Math.min(elapsed / duration, 1);

        // Logo
        logoMesh.material.opacity = Math.sin(progress * Math.PI) * 0.8;
        ringMesh.material.opacity = Math.sin(progress * Math.PI) * 0.6;
        const logoCol = new THREE.Color(fromColors.primary).lerp(new THREE.Color(toColors.primary), progress);
        logoMesh.material.color.copy(logoCol);
        ringMesh.material.color.copy(logoCol);
        logoPlane.rotation.z += 0.02;

        // Strands
        const strandCol = new THREE.Color(fromColors.primary).lerp(new THREE.Color(toColors.primary), progress);
        strand1.material.color.copy(strandCol);
        strand1.material.emissive.copy(strandCol).multiplyScalar(0.2);
        strand2.material.color.copy(strandCol);
        strand2.material.emissive.copy(strandCol).multiplyScalar(0.2);

        // Nucleotides
        nucleotides.forEach((g, i) => {
          const delay = (i / nucleotides.length) * 0.4;
          const lp = Math.max(0, Math.min(1, (progress - delay) * 1.5));
          const glitch = slippageVal > 0.2 && Math.random() < slippageVal * 0.1 && lp > 0.1 && lp < 0.9;

          g.children.forEach(c => {
            const type = c.userData.type;
            if (type === 'sphere1' || type === 'sphere2') {
              if (glitch) {
                c.material.color.setHex(0xff0000);
                c.material.emissiveIntensity = 2;
              } else {
                const col = new THREE.Color(fromColors.primary).lerp(new THREE.Color(toColors.primary), lp);
                c.material.color.copy(col);
                c.material.emissive.copy(col).multiplyScalar(0.3);
                c.material.emissiveIntensity = 0.5 + Math.sin(lp * Math.PI) * 0.5;
              }
            } else if (type === 'bar') {
              const col = new THREE.Color(fromColors.secondary).lerp(new THREE.Color(toColors.secondary), lp);
              c.material.color.copy(col);
            } else if (type === 'center') {
              const col = new THREE.Color(fromColors.secondary).lerp(new THREE.Color(toColors.secondary), lp);
              c.material.color.copy(col);
              c.material.emissive.copy(col).multiplyScalar(0.4);
            }
          });
        });

        if (elapsed > duration) {
          // Set final toToken colors
          const final = toColors;
          strand1.material.color.setHex(final.primary);
          strand1.material.emissive.setHex(final.primary);
          strand1.material.emissive.multiplyScalar(0.2);
          strand2.material.color.setHex(final.primary);
          strand2.material.emissive.setHex(final.primary);
          strand2.material.emissive.multiplyScalar(0.2);
          
          nucleotides.forEach(g => {
            g.children.forEach(c => {
              if (c.userData.type === 'sphere1' || c.userData.type === 'sphere2') {
                c.material.color.setHex(final.primary);
                c.material.emissive.setHex(final.primary);
                c.material.emissive.multiplyScalar(0.3);
                c.material.emissiveIntensity = 0.3;
              } else if (c.userData.type === 'bar') {
                c.material.color.setHex(final.secondary);
              } else if (c.userData.type === 'center') {
                c.material.color.setHex(final.secondary);
                c.material.emissive.setHex(final.secondary);
                c.material.emissive.multiplyScalar(0.4);
              }
            });
          });
          
          if (props.onPhaseComplete) props.onPhaseComplete('rezip');
        }
      }
      
      else if (phase === 'rezip') {
        const duration = 1500;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress * progress * (3 - 2 * progress);

        logoMesh.material.opacity = (1 - progress) * 0.5;
        ringMesh.material.opacity = (1 - progress) * 0.3;

        mainGroup.scale.set(1.05 - eased * 0.05, 0.9 + eased * 0.1, 1.05 - eased * 0.05);

        nucleotides.forEach((g, i) => {
          const delay = (i / nucleotides.length) * 0.3;
          const lp = Math.max(0, Math.min(1, (progress - delay) * 1.5));
          const le = lp * lp;
          const spread = g.userData.spread * (1 - le) * 1.5;

          g.children.forEach(c => {
            const u = c.userData;
            if (u.type === 'sphere1') {
              c.position.x = u.baseX * (1 + spread);
              c.position.z = u.baseZ * (1 + spread);
            } else if (u.type === 'sphere2') {
              c.position.x = u.baseX * (1 + spread);
              c.position.z = u.baseZ * (1 + spread);
            } else if (u.type === 'bar') {
              c.scale.x = 1 + spread;
              c.material.opacity = 0.3 + le * 0.7;
            } else if (u.type === 'center') {
              c.position.y = u.baseY + (1 - le) * 0.5;
              c.material.opacity = 0.5 + le * 0.5;
            }

            // Flash
            if (lp > 0.7 && lp < 0.95 && c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 1.5;
            } else if (c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 0.3;
            }
          });
        });

        if (elapsed > duration) {
          nucleotides.forEach(g => { g.userData.spread = 0; });
          if (props.onPhaseComplete) props.onPhaseComplete('reveal');
        }
      }
      
      else if (phase === 'reveal') {
        const duration = 1000;
        const progress = Math.min(elapsed / duration, 1);

        mainGroup.rotation.y += 0.08 * (1 - progress);
        const pulse = Math.sin(progress * Math.PI * 2) * 0.1 * (1 - progress);
        mainGroup.scale.setScalar(1 + pulse);

        const flash = Math.sin(progress * Math.PI);
        nucleotides.forEach(g => {
          g.children.forEach(c => {
            if (c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 0.3 + flash * 0.7;
            }
          });
        });

        if (elapsed > duration && props.onPhaseComplete) {
          props.onPhaseComplete('settle');
        }
      }
      
      else if (phase === 'settle') {
        const duration = 800;
        const progress = Math.min(elapsed / duration, 1);

        mainGroup.scale.setScalar(1);
        mainGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1 * progress;
        logoMesh.material.opacity = 0;
        ringMesh.material.opacity = 0;

        // Reset positions only, keep colors
        nucleotides.forEach(g => {
          g.children.forEach(c => {
            const u = c.userData;
            if (u.type === 'sphere1' || u.type === 'sphere2') {
              c.position.set(u.baseX, u.baseY, u.baseZ);
            } else if (u.type === 'bar') {
              c.scale.x = 1;
              c.material.opacity = 1;
            } else if (u.type === 'center') {
              c.position.y = u.baseY;
              c.material.opacity = 1;
              c.rotation.set(0, 0, 0);
            }
            if (c.material?.emissiveIntensity !== undefined) {
              c.material.emissiveIntensity = 0.3;
            }
          });
        });

        if (elapsed > duration && props.onPhaseComplete) {
          props.onPhaseComplete('idle');
        }
      }

      renderer.render(scene, camera);
      s.animationId = requestAnimationFrame(animate);
    };

    s.animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', onResize);
      if (s.animationId) cancelAnimationFrame(s.animationId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      s.initialized = false;
    };
  }, []); // Run once

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ minHeight: '400px' }}
    />
  );
}