import { useState } from 'react'
import LandingPage from './components/LandingPage'
import SwapPage from './components/SwapPage'
import FluidSwapPage from './components/FluidSwapPage'
import LiquidSwapPage from './components/LiquidSwapPage'
import DNASwapPage from './components/DNASwapPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  return (
    <>
      {currentPage === 'landing' ? (
        <LandingPage
          onStart={() => setCurrentPage('swap')}
          onStartFluid={() => setCurrentPage('fluid')}
          onStartLiquid={() => setCurrentPage('liquid')}
          onStartDNA={() => setCurrentPage('dna')}
        />
      ) : currentPage === 'swap' ? (
        <SwapPage onBackToHome={() => setCurrentPage('landing')} />
      ) : currentPage === 'fluid' ? (
        <FluidSwapPage onBackToHome={() => setCurrentPage('landing')} />
      ) : currentPage === 'liquid' ? (
        <LiquidSwapPage onBackToHome={() => setCurrentPage('landing')} />
      ) : (
        <DNASwapPage onBackToHome={() => setCurrentPage('landing')} />
      )}
    </>
  )
}

export default App
