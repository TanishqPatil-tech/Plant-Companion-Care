import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const PlantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState(null);
  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState({ type: 'watering', date: '', notes: '' });

  useEffect(() => {
    axiosInstance.get(`/plants/${id}`).then(({ data }) => setPlant(data));
    axiosInstance.get(`/carelogs/${id}`).then(({ data }) => setLogs(data));
  }, [id]);

  const handleAddLog = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axiosInstance.post('/carelogs', { ...form, plantId: id });
      setLogs([data, ...logs]);
      setForm({ type: 'watering', date: '', notes: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLog = async (logId) => {
    try {
      await axiosInstance.delete(`/carelogs/${logId}`);
      setLogs(logs.filter((l) => l._id !== logId));
    } catch (err) {
      console.error(err);
    }
  };

  const typeEmoji = { watering: '💧', fertilizing: '🌾', pruning: '✂️', other: '📝' };

  if (!plant) return (
    <div className="flex justify-center items-center h-64 text-green-600 animate-pulse">
      Loading... 🌿
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button onClick={() => navigate('/')} className="text-green-600 hover:underline text-sm mb-6 inline-block">
        ← Back to Dashboard
      </button>

      {/* Plant Info */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
        <img
          src={plant.photoUrl || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800'}
          alt={plant.name}
          className="w-full h-56 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-green-800">{plant.name}</h1>
          <p className="text-gray-500 italic">{plant.species}</p>
          <p className="text-gray-600 mt-2">💧 Watering: {plant.wateringFrequency || 'Not specified'}</p>
          {plant.notes && <p className="text-gray-600 mt-1">📝 {plant.notes}</p>}
        </div>
      </div>

      {/* Add Care Log */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-green-700 mb-4">Log Care Activity</h2>
        <form onSubmit={handleAddLog} className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="watering">💧 Watering</option>
                <option value="fertilizing">🌾 Fertilizing</option>
                <option value="pruning">✂️ Pruning</option>
                <option value="other">📝 Other</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Notes</label>
            <input type="text" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Optional notes..."
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
          </div>
          <button type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
            Add Log ✅
          </button>
        </form>
      </div>

      {/* Care Log History */}
      <div>
        <h2 className="text-xl font-bold text-green-700 mb-4">Care History</h2>
        {logs.length === 0 ? (
          <p className="text-gray-400 text-center py-6">No care logs yet. Start logging! 🌱</p>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log._id} className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-700">
                    {typeEmoji[log.type]} {log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                  </span>
                  <p className="text-sm text-gray-400">{log.date ? new Date(log.date).toLocaleDateString() : 'No date'}</p>
                  {log.notes && <p className="text-sm text-gray-500">{log.notes}</p>}
                </div>
                <button onClick={() => handleDeleteLog(log._id)}
                  className="text-red-400 hover:text-red-600 text-sm transition">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDetail;
