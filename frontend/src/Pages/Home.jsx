import { useContext } from "react";
import { PropertyContext } from "../context/PropertyContext";

export default function Home() {
  const { properties, loading } = useContext(PropertyContext);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Test Properties</h1>
      {properties.map((p) => (
        <div key={p.id}>
          <h2>{p.title}</h2>
          <p>{p.location}</p>
        </div>
      ))}
    </div>
  );
}
