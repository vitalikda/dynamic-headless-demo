# Dynamic Headless Demo

A minimal, customizable authentication experience built with [Dynamic Labs](https://www.dynamic.xyz/) headless SDK. This demo showcases a fully custom UI for user authentication supporting email (OTP), social providers, and wallet connections across multiple chains.

## Features

- 🔐 **Email Authentication** - Passwordless email verification with OTP codes
- 👥 **Social Login** - Connect with Google, Discord, Twitter, and Coinbase Social
- 💼 **Wallet Connection** - Support for multiple wallet providers across Ethereum, Solana, Bitcoin, and other EVM chains
- 🎨 **Custom UI** - Fully customizable authentication modal with a modern, clean design
- 🔄 **Multi-step Flow** - Intuitive step-by-step authentication with back navigation
- 🌓 **Theme Support** - Built-in dark mode support using Tailwind CSS
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite with Rolldown
- **Styling**: Tailwind CSS v4 with custom theme
- **Authentication**: Dynamic Labs SDK (Headless)
- **Wallet Integration**: Wagmi v2 with Viem
- **UI Components**: Radix UI primitives with custom styling
- **State Management**: React Query (TanStack Query)
- **Code Quality**: ESLint, Prettier with Tailwind plugin

## Getting Started

### Prerequisites

- Node.js 18+ (or use a version manager like nvm)
- pnpm (recommended) or npm/yarn

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Type check
pnpm typecheck

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
src/
├── components/
│   ├── auth-modal.tsx      # Main authentication modal component
│   └── ui/                  # Reusable UI components (shadcn/ui style)
├── providers/
│   ├── dynamic-provider.tsx # Dynamic Labs SDK provider
│   ├── wagmi-provider.tsx   # Wagmi configuration
│   └── react-query.tsx      # React Query provider
├── constants/
│   └── chains.ts            # Chain configuration and icons
├── hooks/
│   └── use-local-storage.ts # Local storage hook
└── lib/
    └── utils.ts             # Utility functions
```

## Configuration

This project uses Dynamic Labs headless SDK, which requires configuration through environment variables. Make sure to set up your Dynamic Labs API keys and environment variables before running the application.

## Customization

The authentication flow is fully customizable:

- **Steps**: Modify the `Step` type and step rendering logic in `auth-modal.tsx`
- **Styling**: Customize Tailwind theme variables in `src/index.css`
- **Components**: All UI components are built with Radix UI primitives and can be styled to match your brand
- **Wallet Options**: Chain support and wallet providers are configured in `src/constants/chains.ts`

## License

MIT
