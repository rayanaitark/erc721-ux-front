import { useState } from "react";
import {
  getProvider,
  getSigner,
  getFakeMeebitsContract,
  getFakeMeebitsClaimerContract,
} from "../ethConfig";
import signatures from "../data/output-sig.json";

export default function FakeMeebits() {
  const [tokenId, setTokenId] = useState("");
  const [status, setStatus] = useState("");

  async function mint() {
    try {
      setStatus("Vérification du token...");

      const provider = getProvider();
      const meebits = getFakeMeebitsContract(provider);

      // 1) Vérifier si déjà minté
      const owner = await meebits.ownerOf(tokenId).catch(() => null);
      if (owner) {
        return setStatus("Token déjà minté");
      }

      // 2) Récupérer la signature correspondante
      const sig = signatures.find(
        (s) => s.tokenNumber === Number(tokenId)
      );

      if (!sig) {
        return setStatus("Aucune signature pour ce token");
      }

      // 3) Appeler le claimer avec signature
      setStatus("Mint en cours...");
      const signer = await getSigner();
      const claimer = getFakeMeebitsClaimerContract(signer);

      const tx = await claimer.claimAToken(
        tokenId,
        sig.signature
      );
      await tx.wait();

      setStatus("Meebit minté 🎉");
    } catch (e) {
      console.error(e);
      setStatus("Erreur lors du mint");
    }
  }

  return (
    <div>
      <h2>Fake Meebits</h2>

      <input
        placeholder="Token ID"
        value={tokenId}
        onChange={(e) => setTokenId(e.target.value)}
      />

      <button onClick={mint}>Mint</button>

      {status && <p>{status}</p>}
    </div>
  );
}
