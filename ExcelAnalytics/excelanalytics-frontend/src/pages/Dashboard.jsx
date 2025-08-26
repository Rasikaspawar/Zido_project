import Navbar from '../components/Navbar';

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2>Dashboard</h2>
        <p>Welcome to your Excel Analytics Dashboard.</p>
        {/* Add user-specific features or logs here */}
      </div>
    </>
  );
}
