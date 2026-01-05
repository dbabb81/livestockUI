import { useParams } from "react-router-dom";
import livestock from "../data/livestock";

export default function LivestockDetail() {
  const { id } = useParams();
  const cow = livestock.find(item => item.id === Number(id));

  if (!cow) return <p>Livestock not found.</p>;

  return (
    <div className="detail-page">
      <img src={cow.imageUrl} alt={cow.breed} />

      <h2>{cow.breed}</h2>
      <p><strong>Type:</strong> {cow.type}</p>
      <p><strong>Weight:</strong> {cow.weight} lbs</p>
      <p><strong>Price:</strong> ${cow.price}</p>
      <p><strong>Status:</strong> {cow.status}</p>
    </div>
  );
}