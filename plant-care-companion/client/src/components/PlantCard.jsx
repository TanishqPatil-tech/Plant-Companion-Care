import { Link } from 'react-router-dom';

const PlantCard = ({ plant, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={plant.photoUrl || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400'}
        alt={plant.name}
        className="w-full h-44 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-green-800">{plant.name}</h3>
        <p className="text-sm text-gray-500 italic">{plant.species || 'Unknown species'}</p>
        <p className="text-sm text-gray-600 mt-1">💧 Every {plant.wateringFrequency || 'N/A'}</p>
        {plant.notes && <p className="text-xs text-gray-400 mt-1 line-clamp-2">{plant.notes}</p>}
        <div className="flex gap-2 mt-4">
          <Link
            to={`/plant/${plant._id}`}
            className="flex-1 text-center bg-green-100 text-green-700 py-1 rounded-lg text-sm font-medium hover:bg-green-200 transition"
          >
            View
          </Link>
          <Link
            to={`/edit/${plant._id}`}
            className="flex-1 text-center bg-yellow-100 text-yellow-700 py-1 rounded-lg text-sm font-medium hover:bg-yellow-200 transition"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(plant._id)}
            className="flex-1 bg-red-100 text-red-600 py-1 rounded-lg text-sm font-medium hover:bg-red-200 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
