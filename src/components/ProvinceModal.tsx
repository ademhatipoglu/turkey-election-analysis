import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ProvinceElectionData, PARTIES } from '../types';

interface ProvinceModalProps {
  province: ProvinceElectionData;
  year: number;
  onClose: () => void;
}

export const ProvinceModal: React.FC<ProvinceModalProps> = ({ province, year, onClose }) => {
  const chartData = province.results
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 6)
    .map(r => ({
      party: r.party,
      oy: r.percentage,
      color: PARTIES[r.party]?.color ?? '#888'
    }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-header">
          <h2>{province.provinceName}</h2>
          <span className="modal-year">{year} Genel Seçimi</span>
        </div>

        <div className="modal-stats">
          <div className="stat-card winner">
            <span className="stat-label">Kazanan Parti</span>
            <span
              className="stat-value"
              style={{ color: PARTIES[province.winner]?.color ?? '#fff' }}
            >
              {province.winner}
            </span>
            <span className="stat-sub">{province.winnerPercentage.toFixed(1)}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Seçmen Katılımı</span>
            <span className="stat-value">{province.turnout.toFixed(1)}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Toplam Parti</span>
            <span className="stat-value">{province.results.length}</span>
          </div>
        </div>

        <div className="modal-chart">
          <h3>Oy Dağılımı</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <XAxis dataKey="party" tick={{ fill: '#ccc', fontSize: 13 }} />
              <YAxis tick={{ fill: '#ccc', fontSize: 12 }} unit="%" />
              <Tooltip
                formatter={(val: number) => [`${val.toFixed(1)}%`, 'Oy Oranı']}
                contentStyle={{ background: '#1a1a2e', border: '1px solid #444', borderRadius: 8 }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="oy" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="modal-results">
          {province.results
            .sort((a, b) => b.percentage - a.percentage)
            .map(r => (
              <div key={r.party} className="result-row">
                <div
                  className="result-color"
                  style={{ background: PARTIES[r.party]?.color ?? '#888' }}
                />
                <span className="result-party">{r.party}</span>
                <div className="result-bar-wrap">
                  <div
                    className="result-bar"
                    style={{
                      width: `${r.percentage}%`,
                      background: PARTIES[r.party]?.color ?? '#888'
                    }}
                  />
                </div>
                <span className="result-pct">{r.percentage.toFixed(1)}%</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
