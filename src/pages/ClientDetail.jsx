import { useParams } from "react-router";
import { useEffect, useState } from "react";

export default function ClientDetail() {
  const { id } = useParams(); // 👈 grabs the ":id" from the URL
  const [client, setClient] = useState(null);

  useEffect(() => {
    async function fetchClient() {
      const response = await fetch("/data/clients.json");
      const data = await response.json();

      // Find the client with matching id
      const found = data.find((c) => String(c.id) === id);
      setClient(found);
    }
    fetchClient();
  }, [id]);

  if (!client) return <p>Loading...</p>;

  return (
    <article>
      <h2>{client.name}</h2>
      <p>{client.title}</p>
      <p>{client.mail}</p>
      <img src={client.image} alt={client.name} />
    </article>
  );
}
