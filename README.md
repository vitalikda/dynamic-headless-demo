# Dynamic Headless Demo

A minimal authentication demo built with [Dynamic Labs](https://www.dynamic.xyz/) headless SDK, featuring a fully custom UI for email (OTP), social providers, and wallet connections.

## Features

- Email authentication (OTP)
- Social login (Google, Discord, Twitter, Coinbase Social)
- Wallet connections across multiple chains
- Fully customizable UI with dark mode support

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

## Configuration

This project uses Dynamic Labs headless SDK. Set up your Dynamic Labs API keys and environment variables before running the application.

**Important**: The `src/index.css` file contains CSS rules that hide the default Dynamic modal (`#dynamic-modal`), allowing the custom authentication UI to be used instead. **To validate all auth flows, temporarily remove this CSS rule**, as some Dynamic dashboard configurations don't support headless flow and may require the modal to complete the flow.
