import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const EditPlant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', species: '', photoUrl: '', wateringFrequency: '', notes: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    axiosInstance.get(`/plants/${id}`).then(({ data }) => setForm(data)).catch(console.error);
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axiosInstance.put(`/plants/${id}`, form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-green-700 mb-6">✏️ Edit Plant</h2>
      {error && <p className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
        {[
          { label: 'Plant Name *', name: 'name', type: 'text', required: true },
          { label: 'Species', name: 'species', type: 'text' },
          { label: 'Photo URL', name: 'photoUrl', type: 'url' },
          { label: 'Watering Frequency', name: 'wateringFrequency', type: 'text' },
        ].map(({ label, name, type, required }) => (
          <div key={name}>
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <input name={name} type={type} required={required} value={form[name] || ''} onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
          </div>
        ))}
        <div>
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea name="notes" value={form.notes || ''} onChange={handleChange} rows={3}
            className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/')}
            className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50 transition">
            Cancel
          </button>
          <button type="submit"
            className="flex-1 bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition">
            Save Changes ✅
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPlant;
