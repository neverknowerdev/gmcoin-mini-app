'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const onboardingSlides = [
  {
    id: 1,
    title: "Tokenizing every GM across X and Farcaster",
  },
  {
    id: 2,
    title: "GM Coin turns every \"GM\" post into a digital collectible",
  },
  {
    id: 3,
    title: "Earn $GM and NFTs by Tokenizing Your morning greetings.",
  }
]

export default function OnboardingScreen({ onConnectWallet, onNavigateToEarn }: { onConnectWallet: () => void; onNavigateToEarn?: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % onboardingSlides.length)
    }, 3000) // Change slide every 3 seconds

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Blue to Golden Gradient Background - matching CryptoWalletDashboard */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #00BFFF 0%, #E0921D 100%)'
        }}
      />
      
      {/* Inner shadow overlay - matching CryptoWalletDashboard */}
      <div 
        className="absolute inset-0"
        style={{
          boxShadow: `
            41.5px -41.5px 41.5px 0 rgba(182,139,30,0.1) inset,
            -41.5px 41.5px 41.5px 0 rgba(255,255,255,0.1) inset
          `,
          backdropFilter: 'blur(41.5px)'
        }}
      >
        {/* Animated blur circles - matching CryptoWalletDashboard */}
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[607px] left-[125px] animate-pulse" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[-128px] left-[-149px] animate-pulse-delayed-2" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[234px] left-[194px] animate-pulse-delayed-4" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[-124px] left-[125px] animate-pulse-delayed-1" style={{ backgroundColor: '#E0921D' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[146px] left-[-170px] animate-pulse-delayed-3" style={{ backgroundColor: '#E0921D' }} />
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full px-8">
        
        {/* Character in Circle - Top Section */}
        <div className="flex items-center justify-center pt-16 pb-4">
          <div className="relative">
            {/* Character Image */}
            <div className="w-80 h-80 rounded-full flex items-center justify-center">
              <Image
                src="/images/Ellipse.png"
                alt="GM Character"
                width={240}
                height={240}
                className="w-60 h-60 object-contain"
                priority
              />
            </div>
          </div>
        </div>
        
        {/* Tagline Section - Middle */}
        <div className="flex flex-col items-center px-4 pb-8 -mt-8">
          <div 
            className="rounded-3xl px-12 py-6 mb-12 min-h-[100px] flex items-center justify-center relative border-2 border-white/40 max-w-xl mx-auto"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.3) 0%, rgba(74, 144, 226, 0.3) 50%, rgba(46, 125, 50, 0.3) 100%)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)',
            }}
          >
            <p className="text-black text-xl font-semibold text-center leading-relaxed">
              {onboardingSlides[currentSlide].title}
            </p>
          </div>
          
          {/* Progress Lines (not dots) */}
          <div className="flex space-x-4 mb-12">
            {onboardingSlides.map((_, index) => (
              <div
                key={index}
                className={`w-12 h-1 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-black/80' 
                    : 'bg-black/30'
                }`}
              />
            ))}
          </div>
        </div>
        
        {/* Connect Wallet Button - Bottom */}
        <div className="w-full max-w-md mx-auto pb-4">
          <button
            onClick={onConnectWallet}
            className="w-full border-2 border-white/40 rounded-full py-5 px-8 text-black font-semibold text-xl hover:bg-white/10 transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.2) 0%, rgba(74, 144, 226, 0.2) 50%, rgba(46, 125, 50, 0.2) 100%)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 24px 0 rgba(31, 38, 135, 0.15)'
            }}
          >
            Connect Wallet
          </button>
        </div>
        
        {/* Bottom Navigation */}
        <div className="w-full max-w-md mx-auto pb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20">
            <div className="flex justify-around items-center">
              <button className="flex flex-col items-center space-y-2 group">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                  </svg>
                </div>
                <span className="text-black text-xs font-medium">Home</span>
              </button>
              <button 
                onClick={onNavigateToEarn}
                className="flex flex-col items-center space-y-2 group hover:bg-white/10 rounded-lg p-2 transition-colors"
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
                <span className="text-black text-xs font-medium">Earn</span>
              </button>
              <button className="flex flex-col items-center space-y-2 group">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zM5 7h14v2H5zm0 4h14v2H5zm0 4h10v2H5z"/>
                  </svg>
                </div>
                <span className="text-black text-xs font-medium">NFTs</span>
              </button>
              <button className="flex flex-col items-center space-y-2 group">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className="text-black text-xs font-medium">Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
