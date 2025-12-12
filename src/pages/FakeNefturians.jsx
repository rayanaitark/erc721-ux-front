import { useEffect, useState } from "react";
import { ethers } from "ethers";
import {
  getProvider,
  getSigner,
  getFakeNefturiansContract,
} from "../ethConfig";

export default function FakeNefturians() {
  const [priceWei, setPriceWei] = useState(null);
  const [error, setError] = useState("");
  const [buying, setBuying] = useState(false);

  async function loadPrice() {
    try {
      setError("");
      const provider = getProvider();

      const contract = getFakeNefturiansContract(provider);
      const p = await contract.tokenPrice(); // READ
      setPriceWei(p);
    } catch (e) {
      console.error(e);
      setError("Erreur lors de la récupération du prix");
    }
  }

  async function buy() {
    try {
      setError("");
      setBuying(true);

      const signer = await getSigner();
      const contract = getFakeNefturiansContract(signer);

      const p = await contract.tokenPrice(); // re-read price
      const tx = await contract.buyAToken({ value: p }); // WRITE PAYABLE
      await tx.wait();

      await loadPrice();
    } catch (e) {
      console.error(e);
      setError(e?.message || "Transaction échouée");
    } finally {
      setBuying(false);
    }
  }

  useEffect(() => {
    loadPrice();
  }, []);

  return (
    <div>
      <h2>Fake Nefturians</h2>

      {priceWei !== null && (
        <p>
          Prix minimum :{" "}
          <b>{ethers.utils.formatEther(priceWei)} ETH</b>
        </p>
      )}

      <button onClick={buy} disabled={buying || priceWei === null}>
        {buying ? "Achat..." : "Acheter un token"}
      </button>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </div>
  );
}
