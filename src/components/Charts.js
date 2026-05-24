import { useEffect, useRef } from 'react';
import {
  Chart,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
  DoughnutController,
  BarController,
  LineController
} from 'chart.js';

Chart.register(
  ArcElement, BarElement, LineElement, PointElement,
  CategoryScale, LinearScale, Tooltip, Legend, Filler,
  DoughnutController, BarController, LineController
);

function Charts() {
  const pieRef = useRef(null);
  const barRef = useRef(null);
  const areaRef = useRef(null);
  const pieChart = useRef(null);
  const barChart = useRef(null);
  const areaChart = useRef(null);

  useEffect(() => {
    if (pieChart.current) { pieChart.current.destroy(); pieChart.current = null; }
    if (barChart.current) { barChart.current.destroy(); barChart.current = null; }
    if (areaChart.current) { areaChart.current.destroy(); areaChart.current = null; }

    pieChart.current = new Chart(pieRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Afrique','Europe','Amérique','Asie'],
        datasets: [{
          data: [8,5,4,5],
          backgroundColor: ['#D4A843','#2D5A8E','#10B981','#EF4444'],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 16 }}
        },
        cutout: '60%'
      }
    });

    barChart.current = new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: ['ECOFIN','ECOSOC','SOCHUM','DISEC'],
        datasets: [
          { label: 'Motions', data: [15,12,18,14], backgroundColor: '#D4A843', borderRadius: 6 },
          { label: 'Votes', data: [12,10,14,11], backgroundColor: '#2D5A8E', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { font: { size: 12 }}}},
        scales: {
          x: { grid: { display: false }},
          y: { grid: { color: '#f0f0f0' }}
        }
      }
    });

    areaChart.current = new Chart(areaRef.current, {
      type: 'line',
      data: {
        labels: ['Meilleurs Délégués','Meilleures Résolutions','Meilleure Photo','Spirit Award'],
        datasets: [{
          label: 'Awards',
          data: [4,4,1,1],
          fill: true,
          backgroundColor: 'rgba(212,168,67,.15)',
          borderColor: '#D4A843',
          borderWidth: 3,
          pointBackgroundColor: '#D4A843',
          pointRadius: 6,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false }},
        scales: {
          x: { grid: { display: false }},
          y: { grid: { color: '#f0f0f0' }, ticks: { stepSize: 1 }}
        }
      }
    });

    return () => {
      if (pieChart.current) { pieChart.current.destroy(); pieChart.current = null; }
      if (barChart.current) { barChart.current.destroy(); barChart.current = null; }
      if (areaChart.current) { areaChart.current.destroy(); areaChart.current = null; }
    };
  }, []);

  return (
    <section id="charts">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">📈 Statistiques</div>
          <h2 className="sec-title">Les Chiffres</h2>
        </div>
        <div className="charts-grid reveal">
          <div className="chart-card">
            <div className="chart-title">Pays par Continent</div>
            <canvas ref={pieRef} height="260"></canvas>
          </div>
          <div className="chart-card">
            <div className="chart-title">Activité par Commission</div>
            <canvas ref={barRef} height="260"></canvas>
          </div>
        </div>
        <div className="chart-card chart-full reveal" style={{marginTop:'24px'}}>
          <div className="chart-title">Awards Remis</div>
          <canvas ref={areaRef} height="160"></canvas>
        </div>
      </div>
    </section>
  );
}

export default Charts;