import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProvider, getFakeBaycContract } from "../ethConfig";

function FakeBaycToken() {
  const { tokenId } = useParams();
  const [metadata, setMetadata] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadToken() {
      try {
        setError("");
        const provider = getProvider();
        const contract = getFakeBaycContract(provider);

        const tokenURI = await contract.tokenURI(tokenId);
        const response = await fetch(tokenURI);
        const data = await response.json();

        setMetadata(data);
      } catch (err) {
        console.error(err);
        setError("Ce token n'existe pas");
      }
    }

    loadToken();
  }, [tokenId]);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!metadata) {
    return <p>Chargement...</p>;
  }

  return (
    <div>
      <h2>Fake BAYC #{tokenId}</h2>

      {metadata.image && (
        <img
  src={
    metadata.image.startsWith("ipfs://")
      ? metadata.image.replace(
          "ipfs://",
          "https://ipfs.io/ipfs/"
        )
      : metadata.image
  }
  alt={metadata.name}
  style={{ maxWidth: "300px" }}
        />
      )}

      <h3>{metadata.name}</h3>
      <p>{metadata.description}</p>

      <ul>
        {metadata.attributes.map((attr, index) => (
          <li key={index}>
            <strong>{attr.trait_type}</strong> : {attr.value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FakeBaycToken;
