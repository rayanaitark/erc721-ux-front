import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProvider, getFakeNefturiansContract } from "../ethConfig";

export default function FakeNefturiansUser() {
  const { userAddress } = useParams();
  const [tokens, setTokens] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setError("");
        const provider = getProvider();
        const contract = getFakeNefturiansContract(provider);

        const balance = await contract.balanceOf(userAddress);
        const n = balance.toNumber();

        const list = [];
        for (let i = 0; i < n; i++) {
          const tokenId = await contract.tokenOfOwnerByIndex(userAddress, i);
          const uri = await contract.tokenURI(tokenId);
          const res = await fetch(uri);
          const meta = await res.json();

          list.push({
            tokenId: tokenId.toString(),
            name: meta.name,
            description: meta.description,
          });
        }

        setTokens(list);
      } catch (e) {
        console.error(e);
        setError("Erreur lors du chargement des tokens");
      }
    }

    load();
  }, [userAddress]);

  return (
    <div>
      <h2>Fake Nefturians de {userAddress}</h2>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {!error && tokens.length === 0 && <p>Aucun token</p>}

      <ul>
        {tokens.map(t => (
          <li key={t.tokenId}>
            <b>#{t.tokenId}</b> — {t.name} — {t.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
