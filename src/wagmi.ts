import { createConfig, http } from 'wagmi';
import { mainnet, base, arbitrum, avalanche } from 'wagmi/chains';
import { walletConnect } from 'wagmi/connectors';

export const wagmiConfig = createConfig({
  connectors: [walletConnect({ projectId: 'REPLACE_ME' })],
  chains: [mainnet, base, arbitrum, avalanche],
  multiInjectedProviderDiscovery: false,
  transports: {
    [mainnet.id]: http(),
    [base.id]: http(),
    [arbitrum.id]: http(),
    [avalanche.id]: http(),
  },
});
