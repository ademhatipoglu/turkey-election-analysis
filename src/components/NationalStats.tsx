import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { ElectionYear, PARTIES } from '../types';

interface NationalStatsProps {
  electionData: ElectionYear;
}

export const NationalStats: React.FC<NationalStatsProps> = ({ electionData }) => {
  // İl kazanımlarını say
  const partyWins: Record<string, number> = {};
  electionData.provinces.forEach(p => {
    partyWins[p.winner] = (partyWins[p.winner] ?? 0) + 1;
  });

  const pieData = Object.entries(partyWins)
    .sort((a, b) => b[1] - a[1])
    .map(([party, wins]) => ({
      name: party,
      value: wins,
      color: PARTIES[party]?.color ?? '#888'
    }));

  return (
    <div className="national-stats">
      <h3>İl Kazanımları — {electionData.year}</h3>
      <div className="stats-row">
        <ResponsiveContainer width="45%" height={160}>
          <PieChart>
            <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={65} innerRadius={30}>
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(val: number, name: string) => [`${val} il`, name]}
              contentStyle={{ background: '#1a1a2e', border: '1px solid #444', borderRadius: 8 }}
              labelStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="stats-list">
          {pieData.map(d => (
            <div key={d.name} className="stats-list-item">
              <div className="stats-color" style={{ background: d.color }} />
              <span className="stats-party">{d.name}</span>
              <span className="stats-wins">{d.value} il</span>
            </div>
          ))}
        </div>
      </div>
      <div className="turnout-info">
        <span>Ulusal Katılım:</span>
        <strong> {electionData.nationalTurnout}%</strong>
        <span className="separator">|</span>
        <span>Kayıtlı Seçmen:</span>
        <strong> {(electionData.totalVoters / 1_000_000).toFixed(1)}M</strong>
      </div>
    </div>
  );
};
