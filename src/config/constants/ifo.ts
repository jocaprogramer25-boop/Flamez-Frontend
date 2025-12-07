import { Token, ChainId } from '@pancakeswap/sdk'
import { AVENT_BNB_LP_MAINNET } from './farms'
import { Ifo } from './types'

export const cakeBnbLpToken = new Token(ChainId.AVENTA, AVENT_BNB_LP_MAINNET, 18, 'AVENT-WETH LP')

const ifos: Ifo[] = [
  
]

export default ifos
