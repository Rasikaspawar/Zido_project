import axios from 'axios';

export default function LogoutButton() {
  const handleLogout = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    try {
      await axios.post('http://localhost:5000/api/logout', { userId });
      localStorage.clear();
      alert('✅ Logged out');
      window.location.href = '/';
    } catch (err) {
      alert('❌ Logout failed');
    }
  };

  return (
    <button className="btn btn-danger" onClick={handleLogout}>
      Logout
    </button>
  );
}
