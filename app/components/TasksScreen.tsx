'use client'

import React from 'react';

interface GradientBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

function GradientBackground({ children, className = "" }: GradientBackgroundProps) {
  return (
    <div 
      className={`w-full h-full min-h-screen font-sans overflow-auto relative ${className}`}
      style={{
        background: 'linear-gradient(180deg, #00BFFF 0%, #E0921D 100%)'
      }}>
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
        {/* Animated blur circles */}
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[607px] left-[125px] animate-pulse" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[-128px] left-[-149px] animate-pulse-delayed-2" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[234px] left-[194px] animate-pulse-delayed-4" style={{ backgroundColor: '#663300' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[-124px] left-[125px] animate-pulse-delayed-1" style={{ backgroundColor: '#E0921D' }} />
        <div className="absolute w-[340px] h-[340px] rounded-full opacity-60 blur-[100px] top-[146px] left-[-170px] animate-pulse-delayed-3" style={{ backgroundColor: '#E0921D' }} />
        
        {/* SVG overlay for additional blur effects */}
        <div className="absolute inset-0 pointer-events-none">
          <svg viewBox="0 0 393 852" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
              <filter id="filter0_f" x="125" y="607" width="340" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur"></feGaussianBlur>
              </filter>
              <filter id="filter1_f" x="-149" y="-128" width="340" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur"></feGaussianBlur>
              </filter>
              <filter id="filter2_f" x="194" y="234" width="340" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur"></feGaussianBlur>
              </filter>
              <filter id="filter3_f" x="125" y="-124" width="340" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur"></feGaussianBlur>
              </filter>
              <filter id="filter4_f" x="-170" y="146" width="340" height="340" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur"></feGaussianBlur>
              </filter>
            </defs>
            <g filter="url(#filter0_f)">
              <circle cx="295" cy="777" r="70" fill="#663300" fillOpacity="0.6"></circle>
            </g>
            <g filter="url(#filter1_f)">
              <circle cx="21" cy="42" r="70" fill="#663300" fillOpacity="0.6"></circle>
            </g>
            <g filter="url(#filter2_f)">
              <circle cx="364" cy="404" r="70" fill="#663300" fillOpacity="0.6"></circle>
            </g>
            <g filter="url(#filter3_f)">
              <circle cx="295" cy="46" r="70" fill="#E0921D" fillOpacity="0.6"></circle>
            </g>
            <g filter="url(#filter4_f)">
              <circle cx="0" cy="316" r="70" fill="#E0921D" fillOpacity="0.6"></circle>
            </g>
          </svg>
        </div>
        
        {/* Content overlay */}
        {children && (
          <div className="relative z-10 h-full w-full">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TasksScreen({ onNavigateBack }: { onNavigateBack?: () => void }) {
  return (
    <div className="min-h-screen h-screen">
      <GradientBackground>
        <div className="p-6 space-y-8 max-w-md mx-auto">
          
          {/* Top Tasks Section */}
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-bold">Top Tasks</h2>
            
            {/* GM Showcase */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">GM Showcase</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                </svg>
              </div>
            </button>
            
            {/* GM Daily Show-ups */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 rounded bg-orange-500"></div>
                <span className="text-black text-lg font-medium">GM Daily Show-ups</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                </svg>
              </div>
            </button>
          </div>

          {/* Essentials Section */}
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-bold">Essentials</h2>
            
            {/* Connect X */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Connect X</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
            
            {/* Connect Farcaster */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Connect Farcaster</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
            
            {/* Join GM on X */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Join GM on X</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
            
            {/* Join GM on Farcaster */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Join GM on Farcaster</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
            
            {/* Join GM on Telegram */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Join GM on Telegram</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
            
            {/* Fill out your profile */}
            <button className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 flex items-center justify-between hover:bg-white/15 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-black text-lg font-medium">Fill out your profile</span>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </button>
          </div>

          {/* Bottom Navigation */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 mt-8">
            <div className="flex justify-around items-center">
              <button 
                onClick={onNavigateBack}
                className="flex flex-col items-center space-y-2 group hover:bg-white/10 rounded-lg p-2 transition-colors"
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                  </svg>
                </div>
                <span className="text-black text-xs font-medium">Home</span>
              </button>
              <button className="flex flex-col items-center space-y-2 group bg-white/20 rounded-lg p-2">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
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
      </GradientBackground>
    </div>
  );
}