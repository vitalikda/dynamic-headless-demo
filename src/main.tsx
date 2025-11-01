import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { DynamicProvider } from './providers/dynamic-provider'
import { ReactQueryProvider } from './providers/react-query'
import { WagmiProvider } from './providers/wagmi-provider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReactQueryProvider>
      <WagmiProvider>
        <DynamicProvider>
          <App />
        </DynamicProvider>
      </WagmiProvider>
    </ReactQueryProvider>
  </StrictMode>
)
