import { ChainId, Token, WBNB } from '@pancakeswap/sdk'

const AVENTADEX_AVENTA = new Token(
  ChainId.AVENTA,
  '0xe4a9fc357B401f71693dEf0Ba81Dc184C8fd75a3',
  18,
  'AVENTDEX',
  'AVENTDEX',
  'https://seitrace.com/',
)

export const AVENTDEX = {
  [ChainId.AVENTA]: AVENTADEX_AVENTA,
}

const BUSD_AVENTA = new Token(
  ChainId.AVENTA,
  '0xFBCACf6bA14E57d48eEe9Cd336eE71D898f61160',
  6,
  'USDT',
  'Tether USDT',
  'https://www.paxos.com/busd/',
)

export const BUSD: Record<ChainId, Token> = {
  [ChainId.AVENTA]: BUSD_AVENTA,
}

export const aventaTokens = {
  wbnb: WBNB[ChainId.AVENTA],
  cake: AVENTADEX_AVENTA,
  busd: AVENTADEX_AVENTA,
}