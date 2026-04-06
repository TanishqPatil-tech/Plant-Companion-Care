import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import PlantCard from '../components/PlantCard';

const Dashboard = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlants = async () => {
    try {
      const { data } = await axiosInstance.get('/plants');
      setPlants(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPlants(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this plant?')) return;
    try {
      await axiosInstance.delete(`/plants/${id}`);
      setPlants(plants.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-green-600 text-lg font-medium animate-pulse">Loading your plants... 🌱</div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-green-800">My Plants 🪴</h1>
          <p className="text-gray-500 mt-1">{plants.length} plant{plants.length !== 1 ? 's' : ''} in your collection</p>
        </div>
      </div>

      {plants.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🌵</p>
          <p className="text-gray-500 text-lg">No plants yet. Add your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <PlantCard key={plant._id} plant={plant} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
