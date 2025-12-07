import { Chain } from 'wagmi'

export const aventa: Chain = {
  id: 33322,
  name: 'Aventa Chain',
  network: 'aventa',
  rpcUrls: {
    default: 'https://rpc.aventachain.com',
  },
  nativeCurrency: { name: 'Avent', symbol: 'AVENT', decimals: 18 },
  blockExplorers: {
    default: {
      name: 'snowtrace',
      url: 'https://snowtrace.io/',
    },
  },
}


export const CHAINS_TESTNET = [
]

export const CHAINS_STARGATE_TESTNET = [
  aventa,
]

export const CHAINS_STARGATE = [aventa]

export const CHAINS = [aventa]
