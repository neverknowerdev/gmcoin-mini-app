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

export default function CryptoWalletDashboard({ onNavigateToEarn }: { onNavigateToEarn?: () => void }) {
  return (
    <div className="min-h-screen h-screen">
      <GradientBackground>
        <div className="p-4 space-y-4 max-w-md mx-auto">
          {/* Welcome Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center">
                  <span className="text-3xl">👨‍🌾</span>
                </div>
                <div>
                  <h2 className="text-black font-bold text-xl">Welcome Enyphil!</h2>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-black">𝕏</span>
                    <span className="text-gray-800">@enyphil</span>
                    <span className="text-blue-500">0xB7...D4628d</span>
                    <span className="text-green-500">✓</span>
                  </div>
                </div>
              </div>
              <div className="text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                </svg>
              </div>
            </div>
            <div className="flex space-x-3 mt-4">
              <button className="bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-blue-600 transition-colors">
                <span>Connect</span>
                <span className="text-base">𝕏</span>
              </button>
              <button className="bg-gray-700/80 text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-gray-800/80 transition-colors">
                <span>Connect</span>
                <img src="/images/farcaster.png" alt="Connect icon" className="w-4 h-4 rounded-sm" />
              </button>
            </div>
          </div>

          {/* Balance Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <div className="flex justify-between items-start mb-5">
              <div>
                <h3 className="text-white text-4xl font-bold">15,750 <span className="text-3xl text-black">$GM</span></h3>
              </div>
              <div className="bg-green-500/90 px-3 py-1.5 rounded-full flex items-center space-x-1">
                <span className="text-white text-sm font-bold">13.45%</span>
                <span className="text-white">↑</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <button className="bg-cyan-600/60 backdrop-blur-sm px-3 py-2.5 rounded-full text-white text-sm font-medium hover:bg-cyan-600/80 transition-colors">Buy</button>
              <button className="bg-cyan-600/60 backdrop-blur-sm px-3 py-2.5 rounded-full text-white text-sm font-medium hover:bg-cyan-600/80 transition-colors">Sell</button>
              <button className="bg-cyan-600/60 backdrop-blur-sm px-3 py-2.5 rounded-full text-white text-sm font-medium hover:bg-cyan-600/80 transition-colors">Swap</button>
              <button className="bg-cyan-600/60 backdrop-blur-sm px-3 py-2.5 rounded-full text-white text-sm font-medium hover:bg-cyan-600/80 transition-colors">More</button>
            </div>
          </div>

          {/* Tokenization Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <h4 className="text-black font-bold text-center mb-3 text-lg">Tokenization %</h4>
            <div className="text-center mb-4">
              <span className="text-white text-4xl font-bold">73.2%</span>
            </div>
            <div className="mb-5">
              <svg className="w-full h-20" viewBox="0 0 300 80">
                <polyline
                  fill="none"
                  stroke="#D2691E"
                  strokeWidth="4"
                  points="10,60 60,35 100,45 140,25 180,40 220,20 260,30 290,15"
                />
                <polyline
                  fill="url(#gradient)"
                  fillOpacity="0.3"
                  stroke="none"
                  points="10,60 60,35 100,45 140,25 180,40 220,20 260,30 290,15 290,80 10,80"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D2691E" />
                    <stop offset="100%" stopColor="#D2691E" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="text-center text-black font-semibold text-base mb-4">Total GMs</div>
            <div className="flex justify-between px-4">
              <div className="text-center">
                <div className="bg-gradient-to-r from-amber-700 to-amber-600 h-3 w-24 rounded-full mb-2"></div>
                <div className="text-white font-bold text-2xl">2.1M</div>
                <div className="text-white text-sm font-medium">GMs on 𝕏</div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-r from-orange-600 to-orange-500 h-3 w-24 rounded-full mb-2"></div>
                <div className="text-white font-bold text-2xl">956K</div>
                <div className="text-white text-sm font-medium flex items-center justify-center">
                  <span>GMs on </span>
                  <img src="/images/farcaster.png" alt="Achievement trophy" className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
            <div className="text-right text-white/80 text-xs mt-3 pr-2">About Farcaster?</div>
          </div>

          {/* Streak Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <div className="flex justify-between items-end mb-5">
              <div className="flex space-x-5">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => {
                  const heights = [100, 150, 125, 180, 0, 0, 0];
                  const maxHeight = 180;
                  const barHeight = (heights[index] / maxHeight) * 48;
                  return (
                    <div key={`${day}-${index}`} className="text-center flex flex-col items-center justify-end">
                      <div className={`w-8 rounded-t flex items-end justify-center pb-1 mb-1 ${
                        index < 4 ? 'bg-green-500' : 'bg-white/20'
                      }`} style={{ height: index < 4 ? `${barHeight}px` : '20px' }}>
                        {index < 4 && (
                          <div className="text-white text-[10px] font-bold">
                            {heights[index]}
                          </div>
                        )}
                      </div>
                      <div className="text-white text-xs font-medium">{day}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg"> */}
                  {/* <span className="text-3xl">🌻</span> */}
                  <img src="/images/sun.png" alt="Achievement trophy" className="w-14 h-14" />

                {/* </div> */}
                <div>
                  <div className="text-white text-3xl font-bold">30</div>
                  <div className="text-white/90 text-sm font-medium">Days streak</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="text-white font-semibold">Intermediate</div>
                <div className="w-6 h-6 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center ml-4">
                  <img src="/images/trophy.png" alt="Achievement trophy" className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Mining Difficulty Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {/* <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full flex items-center justify-center shadow-lg animate-pulse"> */}
                <img src="/images/standingSun.png" alt="Achievement trophy" className="w-20 h-16" />
                {/* </div> */}
                {/* <div className="flex flex-col">
                  <span className="text-2xl">✋</span>
                </div> */}
              </div>
              <div className="text-right">
                <div className="text-white text-4xl font-bold mb-1">5,327</div>
                <div className="text-black text-base font-medium">Mining</div>
                <div className="text-black text-base font-medium">Difficulty</div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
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
      </GradientBackground>
    </div>
  );
}