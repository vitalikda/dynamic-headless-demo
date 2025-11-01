import { Suspense } from 'react'
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum'
import { SolanaWalletConnectors } from '@dynamic-labs/solana'
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core'
import { DynamicWagmiConnector } from '@dynamic-labs/wagmi-connector'

const css = String.raw
const cssOverrides = css`
  #dynamic-modal {
    display: none !important;
  }
`

export function DynamicProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense>
      <DynamicContextProvider
        theme="dark"
        settings={{
          environmentId: import.meta.env.VITE_DYNAMIC_ENV_ID || '',
          walletConnectors: [EthereumWalletConnectors, SolanaWalletConnectors],
          logLevel:
            import.meta.env.NODE_ENV === 'development' ? 'DEBUG' : 'INFO',
          initialAuthenticationMode: 'connect-and-sign',
          cssOverrides,
          // shadowDOMEnabled: false, // breaks tailwind css
        }}
      >
        <DynamicWagmiConnector>{children}</DynamicWagmiConnector>
      </DynamicContextProvider>
    </Suspense>
  )
}
