# DNA Mutation Swap - Implementation Guide

## Overview

The DNA Mutation Swap is a biotechnology-inspired token swap animation where tokens transform through a biological process. The DNA helix unzips, nucleotides mutate into the new token, and the helix recombines - making the swap feel organic and alive.

## Features Implemented

### 🧬 Core Animation Phases

1. **Idle** - Slow rotating DNA helix with breathing effect
2. **Preview** - Brightness pulsing when hovering/selecting
3. **Build** - Pressure building animation before unzip
4. **Unzip** - DNA helix splits from top to bottom
5. **Mutate** - Nucleotides transform with visual glitches based on slippage
6. **Rezip** - Strands recombine with the new token
7. **Reveal** - Pop animation revealing the final token
8. **Settle** - Smooth transition back to idle state

### 🎨 Visual Effects

- **Custom GLSL Shaders** for nucleotide particles with glow and mutation effects
- **Slippage-driven glitches** - Higher slippage creates visible mutation errors
- **Color interpolation** - Smooth transition from source to target token color
- **Instanced rendering** - Efficient rendering of hundreds of nucleotide particles
- **Dynamic lighting** - Emissive materials and point lights for bio-tech feel

### 🎛️ Interactive Controls

- Token selection (BTC, ETH, USDT, BNB)
- Amount input with real-time conversion
- Slippage tolerance slider (0.1% - 3%)
- Visual feedback for slippage levels:
  - **Low (< 0.5%)**: Clean mutation, green indicator
  - **Medium (0.5-1%)**: Minor glitches, yellow indicator
  - **High (> 1%)**: Mutation errors, red indicator

### 📊 Transaction Details Display

- Real-time exchange rate
- Slippage tolerance with color coding
- Gas estimate
- Minimum received calculation
- Transaction phase status overlay

## File Structure

```
src/
├── components/
│   ├── DNASwapPage.jsx          # Main page wrapper
│   ├── DNASwapCard.jsx           # UI controls and layout
│   └── ThreeHelixScene.jsx       # Three.js 3D scene
├── utils/
│   └── helixGeometry.js          # Helix math and utilities
└── shaders/
    └── nucleotideShader.js       # GLSL shaders for effects
```

## Technical Architecture

### Three.js Components

- **InstancedMesh** - Renders 60 nucleotide particles (30 per strand) efficiently
- **TubeGeometry** - Creates the DNA backbone strands
- **ShaderMaterial** - Custom vertex/fragment shaders for effects
- **React Three Fiber** - Declarative Three.js in React

### Key Algorithms

1. **Helix Position Generation**
   - Parametric double helix curve
   - 30 nucleotides per strand
   - 4 complete turns over 8 units height

2. **Unzip Animation**
   - Progressive offset calculation based on normal vectors
   - Top-to-bottom wave effect
   - Eased cubic-out animation

3. **Mutation Glitches**
   - Simplex noise for realistic jitter
   - Slippage-intensity mapping
   - Per-nucleotide variation using seeded randomness

4. **Color Transition**
   - Linear color interpolation (lerp)
   - Token-specific color palette
   - Smooth RGB blending

### Shader Features

**Vertex Shader:**
- Simplex noise for glitch displacement
- Per-instance attributes (position, offset, index)
- Dynamic point sizing based on camera distance

**Fragment Shader:**
- Circular particle masking
- Soft edge alpha falloff
- Emissive core glow
- Color shifting during glitches

## Performance Optimizations

1. **Instanced Rendering** - Single draw call for all nucleotides
2. **Attribute Buffers** - GPU-side data storage
3. **Shader Calculations** - Offload math to GPU
4. **Frame-based Animation** - No physics engine overhead
5. **Deterministic Timeline** - Predictable performance

## How to Use

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Navigate to DNA Swap:**
   - Click "4. DNA Mutation" on the landing page

3. **Configure swap:**
   - Select source and target tokens
   - Enter amount
   - Adjust slippage tolerance in settings

4. **Initiate swap:**
   - Click "Initiate DNA Mutation"
   - Watch the animation sequence

## Animation Timeline

| Phase    | Duration | Description |
|----------|----------|-------------|
| Preview  | 300ms    | Initial brightness pulse |
| Build    | 500ms    | Pressure build-up |
| Unzip    | 900ms    | DNA strands separate |
| Mutate   | 1400ms   | Nucleotide transformation |
| Rezip    | 500ms    | Strands recombine |
| Reveal   | 300ms    | Pop reveal animation |
| Settle   | 700ms    | Ease into final state |
| **Total** | **~4.6s** | Full swap animation |

## Customization Options

### Add New Tokens

Edit `DNASwapCard.jsx`:

```javascript
const TOKENS = [
  { symbol: 'BTC', name: 'Bitcoin', balance: '0.5234' },
  { symbol: 'YOUR_TOKEN', name: 'Your Token', balance: '100.00' },
];
```

Add color in `ThreeHelixScene.jsx`:

```javascript
const TOKEN_COLORS = {
  BTC: new THREE.Color(0xf7931a),
  YOUR_TOKEN: new THREE.Color(0xff00ff),
};
```

### Adjust Animation Speed

Edit timing in `ThreeHelixScene.jsx`:

```javascript
case 'unzip':
  animateUnzip(instancedMesh, dummy, delta);
  if (phaseTimeRef.current > 0.9) { // Change this value
    phaseTimeRef.current = 0;
    onPhaseComplete?.('mutate');
  }
  break;
```

### Modify Helix Shape

Edit `helixGeometry.js`:

```javascript
const positions = generateHelixPositions(
  30,    // nucleotides per strand
  1.2,   // radius
  4,     // number of turns
  8      // height
);
```

## Known Limitations

1. **Browser Compatibility** - Requires WebGL 2.0 support
2. **Mobile Performance** - May need reduced particle count on low-end devices
3. **Reduced Motion** - No fallback animation implemented yet
4. **Token List** - Currently hardcoded (not connected to real DEX)

## Future Enhancements

- [ ] Add particle burst effect on reveal
- [ ] Implement sound effects (bio-tech beeps)
- [ ] Add connection bars between nucleotide pairs
- [ ] Bloom post-processing pass
- [ ] Mobile-optimized version with fewer particles
- [ ] Reduced motion accessibility mode
- [ ] Real blockchain integration
- [ ] Transaction history with DNA signatures

## Credits

**Technologies:**
- Three.js - 3D rendering engine
- React Three Fiber - React renderer for Three.js
- Framer Motion - UI animations
- GLSL - GPU shader programming
- Vite - Build tool

**Concept:**
Inspired by DNA replication and biotechnology visualization

---

Built with ❤️ for the coolest swap interface ever!
