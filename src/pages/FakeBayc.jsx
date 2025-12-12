import { useEffect, useState } from "react";
import { getProvider, getFakeBaycContract } from "../ethConfig";

function FakeBayc() {
  const [name, setName] = useState("");
  const [totalSupply, setTotalSupply] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const provider = getProvider();
        const contract = getFakeBaycContract(provider);

        const nftName = await contract.name();
        const supply = await contract.totalSupply();

        setName(nftName);
        setTotalSupply(supply.toString());
      } catch (err) {
        console.error(err);
        setError("Erreur lors de la lecture du contrat Fake BAYC");
      }
    }

    loadData();
  }, []);

  return (
    <div>
      <h2>Fake BAYC</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && (
        <>
          <p><strong>Nom :</strong> {name}</p>
          <p><strong>Total supply :</strong> {totalSupply}</p>
        </>
      )}
    <button
  onClick={async () => {
    try {
      const provider = getProvider();
      const signer = provider.getSigner();
      const contract = getFakeBaycContract(signer);

      const tx = await contract.claimAToken();
      await tx.wait();

      alert("Token minté avec succès 🎉");
    } catch (err) {
      console.error(err);
      alert("Erreur lors du mint");
    }
  }}
>
  Claim un token
</button>

    </div>
        
    
  );
}

export default FakeBayc;
