# Cool Swap 3D - Next-Gen Token Swap Interface

A stunning, modern token swap interface with beautiful 3D-like animated tokens built with React, Framer Motion, and CSS 3D transforms.

## Features

### 3D Token Animations
- **Pseudo-3D rendering** using CSS transforms (rotateX, rotateY, scale)
- **Continuous rotation** with subtle tilting animation
- **Floating effect** with smooth up/down motion
- **Metallic shine** with reflection overlays
- **Animated gloss** highlight that sweeps across the coin
- **Sparkle effects** around the token
- **Dynamic shadows** that respond to the floating motion

### Token Selection
- **10 popular tokens** including ETH, USDT, USDC, WBTC, DAI, UNI, LINK, MATIC, AAVE, and SHIB
- **Search functionality** to filter tokens by name or symbol
- **Smooth modal animations** powered by Framer Motion
- **Instant token switching** with fade in/out transitions

### Token Logo API Strategy
The app uses a fallback strategy for loading token logos:
1. **Primary**: TrustWallet Assets (GitHub CDN)
   - Direct image URLs from `https://raw.githubusercontent.com/trustwallet/assets/master/`
2. **Fallback**: UI Avatars
   - Generates avatar with token symbol if TrustWallet image fails

### Modern UI/UX
- **Dark theme** with gradient backgrounds
- **Glassmorphism** effects on cards
- **Smooth transitions** and micro-interactions
- **Responsive design** for all screen sizes
- **Premium feel** with purple/pink gradient accents

## Tech Stack

- **React** 19.2.0 - UI framework
- **Framer Motion** 12.23.24 - Smooth animations
- **Tailwind CSS** 4.1.17 - Utility-first styling
- **Lucide React** - Beautiful icons
- **Vite** - Fast build tool

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173/`

## How It Works

1. **Select a Token**: Click on the "Select token" button in either the "From" or "To" field
2. **Watch the Magic**: As soon as you select a token (e.g., USDT, ETH), a stunning 3D animated version instantly appears and floats/rotates in the center
3. **Switch Tokens**: Click the swap arrow button to switch the from/to tokens
4. **Demo Only**: This is a UI demonstration - no actual swaps are executed

## Key Components

### AnimatedToken Component
Creates the 3D-like token display with:
- CSS 3D transforms for rotation
- Layered elements for depth
- Metallic border and shine effects
- Floating animation
- Shadow that responds to motion

### SwapCard Component
The main swap interface featuring:
- Token selection buttons
- Swap arrow with rotation animation
- Disabled state handling
- Responsive layout

### TokenSelector Component
Modal for token selection with:
- Search functionality
- Smooth animations
- Token list with logos
- Selected state indication

## Customization

### Adding More Tokens
Edit `src/components/TokenSelector.jsx` and add to the `POPULAR_TOKENS` array:

```javascript
{
  symbol: 'TOKEN',
  name: 'Token Name',
  address: '0x...',
  logoUrl: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x.../logo.png',
}
```

### Changing Colors
The app uses Tailwind CSS. Modify the gradient colors in:
- `src/App.jsx` - Main background and header
- `src/components/SwapCard.jsx` - Card styling
- `src/index.css` - Global styles

### Animation Speed
Adjust animation parameters in `src/components/AnimatedToken.jsx`:
- Rotation speed: Change `elapsed / 20` value
- Float speed: Modify `duration: 3` in floating motion
- Tilt amount: Adjust `Math.sin(elapsed / 1000) * 15`

## Performance Notes

- Uses CSS transforms for hardware-accelerated animations
- Lightweight compared to real 3D libraries (Three.js)
- Optimized for 60fps smooth performance
- Images loaded from CDN with fallback support

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers with CSS 3D transform support

## License

MIT

## Credits

- Token logos from [TrustWallet Assets](https://github.com/trustwallet/assets)
- Icons from [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

**Note**: This is a UI demonstration project. No blockchain integration or actual token swaps are implemented.
