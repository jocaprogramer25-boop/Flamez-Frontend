import { Box, Text, UserMenu, UserMenuDivider, UserMenuItem } from '@pancakeswap/uikit'
import { aventa } from '@pancakeswap/wagmi'
import { useTranslation } from '@pancakeswap/localization'
import Image from 'next/image'
import { setupNetwork } from 'utils/wallet'
import { UnsupportedChainIdError, useWeb3React } from '@web3-react/core'

const chains = [aventa]

export const NetworkSelect = () => {
  const { t } = useTranslation()
  return (
    <>
      <Box px="16px" py="8px">
        <Text>{t('Select a Network')}</Text>
      </Box>
      <UserMenuDivider />
      {chains.map((chain) => (
        <UserMenuItem key={chain.id} style={{ justifyContent: 'flex-start' }} onClick={() => setupNetwork(chain.id)}>
          <Image width={24} height={24} src={`https://cdn.pancakeswap.com/chains/${chain.id}.png`} unoptimized />
          <Text pl="12px">{chain.name}</Text>
        </UserMenuItem>
      ))}
    </>
  )
}
  
export const NetworkSwitcher = () => {
  const { account, error, chainId } = useWeb3React()
  const isWrongNetwork: boolean = error && error instanceof UnsupportedChainIdError
  if( account || isWrongNetwork ) {
    if (chainId === aventa.id) {
      return (
        <UserMenu
          mr="8px"
          avatarSrc="https://explorer.aventachain.com/icons/logo_icon.png"
          account={aventa.name}
          ellipsis={false}
        >
          {() => <NetworkSelect />}
        </UserMenu>
      )
    }
    
    return (
      <UserMenu
        mr="8px"
        avatarSrc={`https://cdn.pancakeswap.com/chains/${chainId}.png`}
        account="Select network"
        ellipsis={false}
      >
        {() => <NetworkSelect />}
      </UserMenu>
    )
  }
  return null;
}
