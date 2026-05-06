import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { useAccount } from 'wagmi';

function App() {
  const { primaryWallet, setShowAuthFlow } = useDynamicContext();
  const wagmiConnection = useAccount();

  const dynamicAddr = primaryWallet?.address;
  const wagmiAddr = wagmiConnection.address;
  const bothPresent = !!dynamicAddr && !!wagmiAddr;
  const matches = bothPresent && dynamicAddr.toLowerCase() === wagmiAddr.toLowerCase();

  return (
    <div style={{ fontFamily: 'monospace', padding: 40 }}>
      <h2>Wagmi + Dynamic Address Sync Repro</h2>
      <button onClick={() => setShowAuthFlow(true)}>Connect Wallet</button>
      <hr />
      <p><strong>Dynamic primaryWallet.address:</strong> {dynamicAddr ?? 'not connected'}</p>
      <p><strong>Wagmi useConnection address:</strong> {wagmiAddr ?? 'not connected'}</p>
      <p
        style={{
          color: bothPresent && !matches ? 'red' : 'green',
          fontWeight: 'bold',
        }}
      >
        {bothPresent
          ? matches
            ? 'MATCH'
            : 'MISMATCH — BUG REPRODUCED'
          : 'Connect a wallet to test'}
      </p>
    </div>
  );
}

export default App;
