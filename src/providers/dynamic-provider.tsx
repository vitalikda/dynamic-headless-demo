import { Suspense } from 'react'
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum'
import { SolanaWalletConnectors } from '@dynamic-labs/solana'
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core'
import { DynamicWagmiConnector } from '@dynamic-labs/wagmi-connector'

export function DynamicProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense>
      <DynamicContextProvider
        settings={{
          environmentId: import.meta.env.VITE_DYNAMIC_ENV_ID || '',
          walletConnectors: [EthereumWalletConnectors, SolanaWalletConnectors],
          logLevel:
            import.meta.env.NODE_ENV === 'development' ? 'DEBUG' : 'INFO',
          initialAuthenticationMode: 'connect-and-sign',
        }}
      >
        <DynamicWagmiConnector>{children}</DynamicWagmiConnector>
      </DynamicContextProvider>
    </Suspense>
  )
}
