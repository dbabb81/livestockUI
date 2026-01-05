import { Link } from "react-router-dom";

export default function LivestockCard({ cow }) {

  const imageUrl =
    cow.imageUrl ||
    "https://images.unsplash.com/photo-1598514982901-7c1c6b39c9b4?auto=format&fit=crop&w=300&q=80";

  return (
    <Link to={`/livestock/${cow.id}`} className="card-link">
      <div className="card">
        <div className="card-content">
          <h3>{cow.type}</h3>
          <p><strong>Breed:</strong> {cow.breed}</p>
          <p><strong>Weight:</strong> {cow.weight} lbs</p>
          <p><strong>Price:</strong> ${cow.price}</p>
          <span className={`status ${cow.status.toLowerCase()}`}>
            {cow.status}
          </span>
        </div>

        <div className="card-image">
          <img src={imageUrl} alt={`${cow.breed} cow`} />
        </div>
      </div>
    </Link>
  );
}
