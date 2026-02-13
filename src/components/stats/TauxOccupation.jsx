import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { statsService } from '../../api/statsService';
import { format, subMonths } from 'date-fns';
import { fr } from 'date-fns/locale';
import Loader from '../common/Loader';
import ErrorMessage from '../common/ErrorMessage';
import './charts.css';

const TauxOccupation = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [period, setPeriod] = useState('6months'); // 3months, 6months, year

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await statsService.getTauxOccupation();
      
      // Générer des données mensuelles de démonstration
      const monthsCount = period === '3months' ? 3 : period === '6months' ? 6 : 12;
      const generatedData = generateMonthlyData(monthsCount);
      
      setData(generatedData);
    } catch (err) {
      setError(err.message);
      // Données de démonstration en cas d'erreur
      const monthsCount = period === '3months' ? 3 : period === '6months' ? 6 : 12;
      const demoData = generateMonthlyData(monthsCount);
      setData(demoData);
    } finally {
      setLoading(false);
    }
  };

  const generateMonthlyData = (monthsCount) => {
    const data = [];
    const now = new Date();
    
    for (let i = monthsCount - 1; i >= 0; i--) {
      const date = subMonths(now, i);
      const monthName = format(date, 'MMM', { locale: fr });
      const monthYear = format(date, 'MM/yyyy');
      
      // Générer des données aléatoires réalistes
      const tauxOccupation = Math.floor(Math.random() * 30) + 60; // 60-90%
      const emprunts = Math.floor(Math.random() * 200) + 300; // 300-500
      const retours = Math.floor(emprunts * 0.85); // 85% des emprunts
      const nouveauxMembres = Math.floor(Math.random() * 20) + 10; // 10-30
      
      data.push({
        mois: monthName,
        moisComplet: format(date, 'MMMM yyyy', { locale: fr }),
        moisId: monthYear,
        tauxOccupation,
        emprunts,
        retours,
        nouveauxMembres,
        livresAjoutes: Math.floor(Math.random() * 50) + 20, // 20-70
        satisfaction: Math.floor(Math.random() * 20) + 80 // 80-100%
      });
    }
    
    return data;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const moisData = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title"><strong>{moisData.moisComplet}</strong></p>
          <div className="tooltip-grid">
            <div className="tooltip-row">
              <span className="tooltip-label">Taux d'occupation :</span>
              <span className="tooltip-value">{moisData.tauxOccupation}%</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-label">Emprunts :</span>
              <span className="tooltip-value">{moisData.emprunts}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-label">Retours :</span>
              <span className="tooltip-value">{moisData.retours}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-label">Nouveaux membres :</span>
              <span className="tooltip-value">{moisData.nouveauxMembres}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-label">Livres ajoutés :</span>
              <span className="tooltip-value">{moisData.livresAjoutes}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-label">Satisfaction :</span>
              <span className="tooltip-value">{moisData.satisfaction}%</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  if (loading) return <Loader text="Chargement des statistiques..." />;
  if (error) return <ErrorMessage error={error} variant="warning" />;

  return (
    <div className="chart-container full-width">
      <div className="chart-header">
        <div className="header-left">
          <h4>Évolution du taux d'occupation</h4>
          <div className="chart-subtitle">
            Performance mensuelle de la bibliothèque
          </div>
        </div>
        
        <div className="header-right">
          <div className="period-selector">
            <button
              className={`period-btn ${period === '3months' ? 'active' : ''}`}
              onClick={() => setPeriod('3months')}
            >
              3 mois
            </button>
            <button
              className={`period-btn ${period === '6months' ? 'active' : ''}`}
              onClick={() => setPeriod('6months')}
            >
              6 mois
            </button>
            <button
              className={`period-btn ${period === 'year' ? 'active' : ''}`}
              onClick={() => setPeriod('year')}
            >
              1 an
            </button>
          </div>
        </div>
      </div>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorTaux" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3498db" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3498db" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorEmprunts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2ecc71" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#2ecc71" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="mois" 
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              yAxisId="left"
              label={{ 
                value: 'Taux d\'occupation (%)', 
                angle: -90, 
                position: 'insideLeft',
                offset: -10
              }}
              domain={[0, 100]}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              label={{ 
                value: 'Nombre d\'emprunts', 
                angle: 90, 
                position: 'insideRight',
                offset: -10
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="tauxOccupation"
              name="Taux d'occupation"
              stroke="#3498db"
              fillOpacity={1}
              fill="url(#colorTaux)"
              strokeWidth={2}
            />
            
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="emprunts"
              name="Emprunts"
              stroke="#2ecc71"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="retours"
              name="Retours"
              stroke="#e74c3c"
              strokeWidth={2}
              strokeDasharray="5 5"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-label">Taux moyen</div>
            <div className="stat-value">
              {(data.reduce((sum, item) => sum + item.tauxOccupation, 0) / data.length).toFixed(1)}%
            </div>
            <div className="stat-change positive">+2.3%</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">Emprunts totaux</div>
            <div className="stat-value">
              {data.reduce((sum, item) => sum + item.emprunts, 0)}
            </div>
            <div className="stat-change positive">+15%</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">Nouveaux membres</div>
            <div className="stat-value">
              {data.reduce((sum, item) => sum + item.nouveauxMembres, 0)}
            </div>
            <div className="stat-change positive">+8%</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">Satisfaction</div>
            <div className="stat-value">
              {(data.reduce((sum, item) => sum + item.satisfaction, 0) / data.length).toFixed(1)}%
            </div>
            <div className="stat-change positive">+1.5%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TauxOccupation;