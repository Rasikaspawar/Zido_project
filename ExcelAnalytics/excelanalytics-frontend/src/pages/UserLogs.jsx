import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function UserLogs() {
  const [logs, setLogs] = useState([]);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (!userId) return;

    axios.get(`http://localhost:5000/api/user-logs/${userId}`)
      .then(res => setLogs(res.data))
      .catch(err => alert('❌ Failed to fetch logs'));
  }, [userId]);

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h3>User Login/Logout History</h3>
        <table className="table table-bordered mt-3">
          <thead className="table-dark">
            <tr>
              <th>Action</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr><td colSpan="2">No logs found.</td></tr>
            ) : (
              logs.map((log, idx) => (
                <tr key={idx}>
                  <td>{log.action}</td>
                  <td>{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
