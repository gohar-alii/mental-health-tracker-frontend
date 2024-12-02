import React, { useRef } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // Import the Filler plugin
} from 'chart.js';

// Register ChartJS components and plugins
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // Register the Filler plugin
);

const AnxietyChart = ({ logs }) => {
  const chartRef = useRef(null);

  // Process logs data for chart
  const processData = () => {
    // Your existing data processing logic
    return {
      labels: logs.map(log => new Date(log.date).toLocaleDateString()),
      datasets: [
        {
          label: 'Anxiety Level',
          data: logs.map(log => log.anxietyLevel),
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          tension: 0.1,
          fill: true // This now works with Filler plugin
        }
      ]
    };
  };


  return (
    <div style={{ height: '400px' }}>
      <Line
        ref={chartRef}
        data={processData()}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
            },
          },
          scales: {
            y: {
              min: 1,
              max: 5,
              ticks: {
                stepSize: 1
              }
            }
          }
        }}
      />
    </div>
  );
};

export default AnxietyChart;