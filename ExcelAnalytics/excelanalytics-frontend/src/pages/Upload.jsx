import React, { useState } from 'react';
import axios from 'axios';
import {
  Bar,
  Pie,
  Line
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  LineElement,
  PointElement
} from 'chart.js';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  LineElement,
  PointElement
);

export default function Upload() {
  const [file, setFile] = useState(null);
  const [columns, setColumns] = useState([]);
  const [data, setData] = useState([]);
  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [chartType, setChartType] = useState('bar');
  const [chartData, setChartData] = useState(null);

  const handleFileChange = e => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert('Please select a file');

    const userId = localStorage.getItem('userId');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);

    try {
      const res = await axios.post('http://localhost:5000/api/upload', formData);
      setData(res.data.data);
      setColumns(Object.keys(res.data.data[0] || {}));
      alert('✅ File uploaded successfully');
    } catch (err) {
      alert('❌ Upload failed');
    }
  };

  const generateChart = () => {
    if (!xAxis || !yAxis) return alert('Please select both X and Y axes');

    const labels = data.map(item => item[xAxis]);
    const values = data.map(item => Number(item[yAxis]));

    setChartData({
      labels,
      datasets: [{
        label: `${yAxis} vs ${xAxis}`,
        data: values,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)'
        ],
        borderColor: 'rgba(0,0,0,0.2)',
        borderWidth: 1
      }]
    });
  };

  const downloadAsImage = () => {
    const chartElement = document.getElementById('chartContainer');
    html2canvas(chartElement).then(canvas => {
      const link = document.createElement('a');
      link.download = 'chart.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  };

  const downloadAsPDF = () => {
    const chartElement = document.getElementById('chartContainer');
    html2canvas(chartElement).then(canvas => {
      const pdf = new jsPDF();
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 10, 10, 180, 120);
      pdf.save('chart.pdf');
    });
  };

  const renderChart = () => {
    if (!chartData) return null;

    switch (chartType) {
      case 'bar':
        return <Bar data={chartData} />;
      case 'pie':
        return <Pie data={chartData} />;
      case 'line':
        return <Line data={chartData} />;
      default:
        return <Bar data={chartData} />;
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-3">📊 Upload & Visualize Excel</h2>

      <div className="mb-3">
        <input className="form-control" type="file" onChange={handleFileChange} />
        <button className="btn btn-success mt-2" onClick={handleUpload}>Upload Excel</button>
      </div>

      {columns.length > 0 && (
        <div className="card p-4 mt-4 shadow">
          <h5>Select Axis & Chart</h5>
          <div className="row mb-3">
            <div className="col">
              <label>X-Axis</label>
              <select className="form-control" value={xAxis} onChange={e => setXAxis(e.target.value)}>
                <option value="">-- Select --</option>
                {columns.map(col => <option key={col}>{col}</option>)}
              </select>
            </div>
            <div className="col">
              <label>Y-Axis</label>
              <select className="form-control" value={yAxis} onChange={e => setYAxis(e.target.value)}>
                <option value="">-- Select --</option>
                {columns.map(col => <option key={col}>{col}</option>)}
              </select>
            </div>
            <div className="col">
              <label>Chart Type</label>
              <select className="form-control" value={chartType} onChange={e => setChartType(e.target.value)}>
                <option value="bar">📊 Bar</option>
                <option value="pie">🥧 Pie</option>
                <option value="line">📈 Line</option>
              </select>
            </div>
            <div className="col d-flex align-items-end">
              <button className="btn btn-primary w-100" onClick={generateChart}>Generate Chart</button>
            </div>
          </div>
        </div>
      )}

      {chartData && (
        <div className="card mt-4 p-4 shadow" id="chartContainer">
          {renderChart()}
          <div className="mt-3 text-center">
            <button className="btn btn-outline-success me-2" onClick={downloadAsImage}>📷 Download PNG</button>
            <button className="btn btn-outline-danger" onClick={downloadAsPDF}>📄 Download PDF</button>
          </div>
        </div>
      )}
    </div>
  );
}
