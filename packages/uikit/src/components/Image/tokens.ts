/**
 * @see https://github.com/pancakeswap/pancake-frontend/blob/develop/src/config/constants/tokens.ts
 */
const tokens = {
  cake: {
    symbol: "AVENTDEX",
    address: {
      56: "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82",
      11155420: "0xa35062141Fa33BCA92Ce69FeD37D0E8908868AAe",
    },
    decimals: 18,
    projectLink: "https://seitrace.com/",
  },
  wbnb: {
    symbol: "WETH",
    address: {
      10: "0x26841a0A5D958B128209F4ea9a1DD7E61558c330",
      56: "0x26841a0A5D958B128209F4ea9a1DD7E61558c330",
      11155420: "0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd",
    },
    decimals: 18,
    projectLink: "https://seitrace.com/",
  },
  eth: {
    symbol: "AVENT",
    address: {
      56: "0x2170Ed0880ac9A755fd29B2688956BD959F933F8",
      11155420: "",
    },
    decimals: 18,
    projectLink: "https://ethereum.org/en/",
  },
  usdc: {
    symbol: "USDC",
    address: {
      56: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
      11155420: "",
    },
    decimals: 18,
    projectLink: "https://www.centre.io/usdc",
  },
  usdt: {
    symbol: "USDT",
    address: {
      56: "0x55d398326f99059fF775485246999027B3197955",
      11155420: "0xE02dF9e3e622DeBdD69fb838bB799E3F168902c5",
      10: "0x6572bee203c2906175D5AcDbd11917E06Cc1D545",
    },
    decimals: 18,
    projectLink: "https://tether.to/",
  },
};

export default tokens;
