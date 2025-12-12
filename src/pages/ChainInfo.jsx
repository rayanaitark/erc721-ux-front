import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";



function ChainInfo() {
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState(null);
  const [blockNumber, setBlockNumber] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    async function loadBlockchainInfo() {
      try {
        if (!window.ethereum) {
          setError("Metamask non détecté");
          return;
        }

        // Demande la connexion à Metamask
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });

        const userAddress = accounts[0];
        setAddress(userAddress);

        // Chain ID
        const chainIdHex = await window.ethereum.request({
          method: "eth_chainId",
        });
        const chainIdDec = parseInt(chainIdHex, 16);
        setChainId(chainIdDec);
        if (chainIdDec !== 11155111) {
          navigate("/wrong-network");
}

        

        // Dernier block
        const blockHex = await window.ethereum.request({
          method: "eth_blockNumber",
        });
        const blockDec = parseInt(blockHex, 16);
        setBlockNumber(blockDec);
      } catch (err) {
        console.error(err);
        setError("Erreur lors de la connexion à Metamask");
      }
    }

    loadBlockchainInfo();
  }, []);

  return (
    <div>
      <h2>Chain Info</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && (
        <>
          <p><strong>Adresse :</strong> {address}</p>
          <p><strong>Chain ID :</strong> {chainId}</p>
          <p><strong>Dernier block :</strong> {blockNumber}</p>
        </>
      )}
    </div>
  );
}

export default ChainInfo;
