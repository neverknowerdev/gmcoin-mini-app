# GM-GM Mini App Setup Guide

## 🔍 Research Summary (Based on Latest 2025 Documentation)

### Important: Frames v1 Deprecation
- **Frames v1 has been deprecated** and will only be supported until end of March 2025
- **Use Mini Apps (Frames v2)** for all new projects
- Mini Apps SDK (`@farcaster/miniapp-sdk`) is the current standard

## 📋 Prerequisites

- **Node.js 22.11.0 or higher** (required - earlier versions not supported)
- Farcaster account (for testing and manifest signing)
- Supabase account (for backend)
- Optional: Coinbase Developer Platform account for CDP API key

## 🚀 Current Setup Status

### ✅ Completed
1. **Next.js 15 Project** initialized with TypeScript and Tailwind CSS
2. **Dependencies Installed**:
   - `@farcaster/miniapp-sdk` (v0.1.9) - Latest Mini App SDK
   - `@supabase/supabase-js` - For backend
   - `wagmi`, `viem`, `ethers` - Web3 libraries
   - `@rainbow-me/rainbowkit` - Wallet connection UI
   - `@tanstack/react-query` - Data fetching

3. **Environment Configuration** (`.env.local` created)

## 📁 Project Structure (Ready for Development)

```
djini/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page (placeholder)
├── public/                # Static assets
├── .env.local            # Environment variables (configured)
├── package.json          # Dependencies configured
├── next.config.ts        # Next.js configuration
└── tsconfig.json         # TypeScript configuration
```

## 🔧 Required Setup Steps

### 1. Enable Farcaster Developer Mode
Visit: https://farcaster.xyz/~/settings/developer-tools
- Must be logged into Farcaster
- Enables manifest creation and mini app testing

### 2. Configure Supabase

#### Create Database Schema
Supabase currently supports:
- **Solana wallet authentication** (native)
- **Ethereum coming soon** (per official docs)

For now, you'll need custom implementation for Ethereum wallets using:
- SIWE (Sign-In with Ethereum) following EIP-4361 standard
- Custom JWT generation
- Row Level Security policies

Recommended schema tables:
- `users` - User profiles with wallet addresses
- `auth_nonces` - Temporary nonces for signature verification
- `sessions` - Session management
- `gm_interactions` - GM tracking
- `user_stats` - Streaks and statistics

### 3. Update Environment Variables
Edit `.env.local` with your actual values:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_FARCASTER_APP_URL=http://localhost:3000
```

### 4. Mini App Manifest Configuration

Create `/.well-known/farcaster.json` after deployment:
- Required for Farcaster app discovery
- Must include metadata (screenshots, categories, etc.)
- Only ~30 apps have proper metadata (opportunity for featuring!)

### 5. Initialize SDK in Your App

Critical: Must call `sdk.actions.ready()` after app loads:
```javascript
import { sdk } from '@farcaster/miniapp-sdk'

// After your app is fully loaded
await sdk.actions.ready()
```
**Warning**: Not calling this causes infinite loading screen (most common issue!)

## 🎨 Implementation Plan

### Screen Structure
1. **Splash Screen** - Initial loading/animation
2. **Onboarding** - Wallet connection & user setup
3. **Dashboard** - Main GM interface

### Authentication Flow
1. Generate nonce on backend
2. User signs message with wallet
3. Verify signature on backend
4. Create/update user session
5. Store JWT for authenticated requests

### Key Features to Implement
- Daily GM tracking
- Streak management
- Achievement system
- Social features (view friends' streaks)

## 🚨 Important Considerations

### Mini App Advantages (2025)
- **Direct wallet connectivity** - No manual connection needed
- **Context-aware** - Access to user identity, cast origins
- **Persistent** - Users can save and enable notifications
- **Native features** - Push notifications, haptics, wallet interactions

### Security Best Practices
- Verify all signatures server-side
- Use Supabase RLS (Row Level Security)
- Never expose service role keys
- Register redirect URLs in Supabase
- Implement rate limiting

### Testing
- Use Warpcast simulator for frame features
- Test in actual Farcaster client before deployment
- Verify manifest configuration

## 🔗 Official Resources

- [Farcaster Mini Apps Docs](https://miniapps.farcaster.xyz/)
- [Base Mini Apps Guide](https://docs.base.org/wallet-app/mini-apps)
- [Supabase Web3 Auth](https://supabase.com/docs/guides/auth/auth-web3)
- [SIWE Standard](https://eips.ethereum.org/EIPS/eip-4361)

## 📝 Next Steps

1. **Set up Supabase project** with proper schema
2. **Implement UI screens** based on Figma design
3. **Add authentication flow** with wallet signatures
4. **Create manifest file** for Farcaster
5. **Deploy to Vercel** (recommended for mini apps)
6. **Submit for review** to Farcaster

## 🛠 Development Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run typecheck  # Check TypeScript types
```

## ⚠️ Common Issues & Solutions

1. **Infinite loading screen**: Ensure `sdk.actions.ready()` is called
2. **Node version error**: Must use Node.js 22.11.0+
3. **Wallet connection fails**: Check if running in frame context
4. **Auth not working**: Verify Supabase configuration and RLS policies

---

**Setup Status**: Environment is configured and ready for implementation. Focus on coding the screens and authentication flow based on your Figma design.