import React, { useState, useEffect } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label
} from 'recharts';
import { statsService } from '../../api/statsService';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';
import './charts.css';

const ChartMembresActifs = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await statsService.getMembresActifs(8);
      const membresData = response.data;
      
      const formattedData = membresData.map((membre, index) => ({
        nom: `${membre.prenom} ${membre.nom}`.length > 15 
          ? `${membre.prenom} ${membre.nom}`.substring(0, 15) + '...' 
          : `${membre.prenom} ${membre.nom}`,
        complet: `${membre.prenom} ${membre.nom}`,
        emprunts: membre.nombreEmprunts || 0,
        email: membre.email,
        couleur: getColorForIndex(index),
        pourcentage: 0 // Calculé plus tard
      }));
      
      // Calculer les pourcentages
      const total = formattedData.reduce((sum, item) => sum + item.emprunts, 0);
      const dataWithPercentage = formattedData.map(item => ({
        ...item,
        pourcentage: total > 0 ? ((item.emprunts / total) * 100).toFixed(1) : 0
      }));
      
      setData(dataWithPercentage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getColorForIndex = (index) => {
    const colors = [
      '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6',
      '#1abc9c', '#d35400', '#c0392b', '#27ae60', '#2980b9',
      '#8e44ad', '#16a085', '#f1c40f', '#e67e22', '#7f8c8d'
    ];
    return colors[index % colors.length];
  };

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title"><strong>{data.complet}</strong></p>
          <p className="tooltip-email">{data.email}</p>
          <p className="tooltip-value">
            <span className="tooltip-label">Emprunts :</span>
            <span className="tooltip-number">{data.emprunts}</span>
          </p>
          <p className="tooltip-percentage">
            <span className="tooltip-label">Part :</span>
            <span className="tooltip-number">{data.pourcentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const renderActiveShape = (props) => {
    const {
      cx,
      cy,
      innerRadius,
      outerRadius,
      startAngle,
      endAngle,
      fill,
      payload,
      percent,
      value
    } = props;

    return (
      <g>
        <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
          {payload.nom}
        </text>
        <text x={cx} y={cy} dy={24} textAnchor="middle" fill="#666">
          {value} emprunts
        </text>
        <text x={cx} y={cy} dy={40} textAnchor="middle" fill="#666">
          {`(${(percent * 100).toFixed(1)}%)`}
        </text>
        <Cell 
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 10}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          stroke="#fff"
          strokeWidth={2}
        />
      </g>
    );
  };

  if (loading) return <Loader text="Chargement des données..." />;
  if (error) return <ErrorMessage error={error} variant="warning" />;
  if (data.length === 0) return <div className="no-data">Aucune donnée disponible</div>;

  const totalEmprunts = data.reduce((sum, item) => sum + item.emprunts, 0);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h4>Top membres actifs</h4>
        <div className="chart-subtitle">
          {totalEmprunts} emprunts au total
        </div>
      </div>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="emprunts"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
            >
              <Label
                value={`${totalEmprunts}\nemprunts`}
                position="center"
                className="pie-center-label"
              />
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.couleur} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              layout="vertical"
              verticalAlign="middle"
              align="right"
              wrapperStyle={{ paddingLeft: '20px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-footer">
        <div className="legend-summary">
          {data.slice(0, 3).map((item, index) => (
            <div key={index} className="top-member">
              <div className="member-rank">#{index + 1}</div>
              <div className="member-info">
                <div className="member-name">{item.nom}</div>
                <div className="member-stats">
                  {item.emprunts} emprunts • {item.pourcentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartMembresActifs;