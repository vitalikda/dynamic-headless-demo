import { createConfig, http, WagmiProvider as Provider } from 'wagmi'
import { arbitrum, base, mainnet, optimism, polygon } from 'wagmi/chains'

const config = createConfig({
  chains: [mainnet, arbitrum, polygon, optimism, base],
  transports: {
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [polygon.id]: http(),
    [optimism.id]: http(),
    [base.id]: http(),
  },
})

export function WagmiProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <Provider config={config}>{children}</Provider>
}
