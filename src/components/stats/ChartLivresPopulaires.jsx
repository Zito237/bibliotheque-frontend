import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { statsService } from '../../api/statsService';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';
import './charts.css';

const ChartLivresPopulaires = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [period, setPeriod] = useState('month'); // day, week, month, year

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await statsService.getLivresPopulaires(10);
      const livresData = response.data;
      
      const formattedData = livresData.map((livre, index) => ({
        nom: livre.titre.length > 20 ? livre.titre.substring(0, 20) + '...' : livre.titre,
        complet: livre.titre,
        emprunts: livre.nombreEmprunts || 0,
        auteur: livre.auteur,
        couleur: getColorForIndex(index)
      }));
      
      setData(formattedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getColorForIndex = (index) => {
    const colors = [
      '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6',
      '#1abc9c', '#d35400', '#c0392b', '#27ae60', '#2980b9'
    ];
    return colors[index % colors.length];
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const livre = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title"><strong>{livre.complet}</strong></p>
          <p className="tooltip-author">{livre.auteur}</p>
          <p className="tooltip-value">
            <span className="tooltip-label">Emprunts :</span>
            <span className="tooltip-number">{livre.emprunts}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) return <Loader text="Chargement des données..." />;
  if (error) return <ErrorMessage error={error} variant="warning" />;
  if (data.length === 0) return <div className="no-data">Aucune donnée disponible</div>;

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h4>Livres les plus empruntés</h4>
        <div className="period-selector">
          <select 
            value={period} 
            onChange={(e) => setPeriod(e.target.value)}
            className="period-select"
          >
            <option value="day">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="year">Cette année</option>
          </select>
        </div>
      </div>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="nom" 
              angle={-45}
              textAnchor="end"
              height={60}
              interval={0}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              label={{ 
                value: 'Nombre d\'emprunts', 
                angle: -90, 
                position: 'insideLeft',
                offset: -10
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              name="Emprunts" 
              dataKey="emprunts" 
              radius={[4, 4, 0, 0]}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.couleur} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-footer">
        <div className="chart-summary">
          <div className="summary-item">
            <span className="summary-label">Total emprunts :</span>
            <span className="summary-value">
              {data.reduce((sum, item) => sum + item.emprunts, 0)}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Moyenne :</span>
            <span className="summary-value">
              {(data.reduce((sum, item) => sum + item.emprunts, 0) / data.length).toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartLivresPopulaires;