'use client'

import { useEffect, useState } from 'react'
import { sdk } from '@farcaster/miniapp-sdk'
import Image from 'next/image'
import OnboardingScreen from './components/OnboardingScreen'
import CryptoWalletDashboard from './components/CryptoWalletDashboard'
import TasksScreen from './components/TasksScreen'

type Screen = 'launch' | 'onboarding' | 'dashboard' | 'tasks'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('launch')

  useEffect(() => {
    async function initSDK() {
      try {
        await sdk.actions.ready()
      } catch (error) {
        console.error('SDK initialization failed:', error)
      }
    }
    initSDK()

    // Auto-advance from launch screen to onboarding after 3 seconds
    const timer = setTimeout(() => {
      setCurrentScreen('onboarding')
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleConnectWallet = () => {
    // TODO: Implement wallet connection logic
    console.log('Connect wallet clicked')
    setCurrentScreen('dashboard')
  }

  const handleNavigateToEarn = () => {
    setCurrentScreen('tasks')
  }

  const handleNavigateBack = () => {
    setCurrentScreen('dashboard')
  }

  if (currentScreen === 'onboarding') {
    return <OnboardingScreen onConnectWallet={handleConnectWallet} onNavigateToEarn={handleNavigateToEarn} />
  }

  if (currentScreen === 'dashboard') {
    return <CryptoWalletDashboard onNavigateToEarn={handleNavigateToEarn} />
  }

  if (currentScreen === 'tasks') {
    return <TasksScreen onNavigateBack={handleNavigateBack} />
  }

  // Launch Screen
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Base golden yellow background */}
      <div 
        className="absolute inset-0"
        style={{
          background: '#FDD835', // Bright golden yellow base
        }}
      />
      
      {/* Your specified gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(164.04deg, rgba(255, 221, 51, 0) 33.66%, rgba(224, 146, 29, 0.1) 100%)',
        }}
      />
      
      {/* Strong corner dark spots - more pronounced */}
      {/* Top-left corner */}
      <div 
        className="absolute -top-10 -left-10"
        style={{
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(80, 50, 0, 0.8) 0%, rgba(120, 80, 0, 0.4) 40%, transparent 100%)',
          filter: 'blur(60px)'
        }}
      />
      
      {/* Top-right corner */}
      <div 
        className="absolute -top-10 -right-10"
        style={{
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(80, 50, 0, 0.8) 0%, rgba(120, 80, 0, 0.4) 40%, transparent 100%)',
          filter: 'blur(60px)'
        }}
      />
      
      {/* Bottom-left corner */}
      <div 
        className="absolute -bottom-10 -left-10"
        style={{
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(80, 50, 0, 0.8) 0%, rgba(120, 80, 0, 0.4) 40%, transparent 100%)',
          filter: 'blur(60px)'
        }}
      />
      
      {/* Bottom-right corner */}
      <div 
        className="absolute -bottom-10 -right-10"
        style={{
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(80, 50, 0, 0.8) 0%, rgba(120, 80, 0, 0.4) 40%, transparent 100%)',
          filter: 'blur(60px)'
        }}
      />
      
      {/* Additional layer for corner intensity */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 0% 0%, rgba(60, 40, 0, 0.5) 0%, transparent 25%),
            radial-gradient(circle at 100% 0%, rgba(60, 40, 0, 0.5) 0%, transparent 25%),
            radial-gradient(circle at 0% 100%, rgba(60, 40, 0, 0.5) 0%, transparent 25%),
            radial-gradient(circle at 100% 100%, rgba(60, 40, 0, 0.5) 0%, transparent 25%)
          `,
        }}
      />
      
      {/* Subtle center-to-edge gradient for depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(150, 100, 0, 0.15) 100%)',
        }}
      />
      
      {/* Center content with GM character */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="flex flex-col items-center">
          <Image
            src="/images/gm-sun-mascot.png"
            alt="GM-GM Character"
            width={300}
            height={300}
            className="w-72 h-72 object-contain"
            priority
          />
        </div>
      </div>
    </div>
  )
}