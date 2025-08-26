import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function UploadHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    axios.get(`http://localhost:5000/api/upload-history/${userId}`)
    .then(res => {
        console.log("History:", res.data);
        setHistory(res.data);
      })
      .catch((err) => {
        console.error("Error fetching history:", err);
        alert("❌ Failed to load history");
      });
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center">📁 Upload History (Last 7 Days)</h2>
      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>File Name</th>
            <th>Uploaded On</th>
            <th>Columns</th>
            <th>Rows</th>
          </tr>
        </thead>
        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center text-muted">No uploads found</td>
            </tr>
          ) : (
            history.map((h, i) => (
              <tr key={i}>
                <td>{h.file_name}</td>
                <td>{new Date(h.upload_date).toLocaleString()}</td>
                <td>{h.columns_count}</td>
                <td>{h.rows_count}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
