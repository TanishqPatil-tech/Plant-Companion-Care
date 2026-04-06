import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-green-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold tracking-wide">🌿 PlantCare</Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-green-200">Hi, {user.name} 👋</span>
            <Link to="/add" className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-semibold hover:bg-green-100 transition">+ Add Plant</Link>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded-full text-sm font-semibold hover:bg-red-600 transition">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline text-sm">Login</Link>
            <Link to="/signup" className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-semibold hover:bg-green-100 transition">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
