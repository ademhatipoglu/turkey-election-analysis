import React, { useState, useCallback } from 'react';
import { TurkeyMap } from './components/TurkeyMap';
import { YearSlider } from './components/YearSlider';
import { ProvinceModal } from './components/ProvinceModal';
import { Legend } from './components/Legend';
import { NationalStats } from './components/NationalStats';
import { ELECTION_DATA } from './data/elections';
import './App.css';

function App() {
  const [selectedYear, setSelectedYear] = useState(2023);
  const [selectedProvinceId, setSelectedProvinceId] = useState<number | null>(null);

  const electionData = ELECTION_DATA.find(e => e.year === selectedYear) ?? ELECTION_DATA[ELECTION_DATA.length - 1];

  const selectedProvince = selectedProvinceId !== null
    ? electionData.provinces.find(p => p.provinceId === selectedProvinceId)
    : null;

  const activeParties = [...new Set(electionData.provinces.map(p => p.winner))];

  const handleProvinceClick = useCallback((id: number) => {
    setSelectedProvinceId(id);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-title">
          <span className="header-flag">🇹🇷</span>
          <div>
            <h1>Türkiye Seçim Analizi</h1>
            <p>2002–2023 Genel Seçim Sonuçları</p>
          </div>
        </div>
        <div className="header-badge">İnteraktif Harita</div>
      </header>

      <main className="app-main">
        <aside className="sidebar">
          <NationalStats electionData={electionData} />
          <Legend activeParties={activeParties} />
        </aside>

        <div className="map-section">
          <YearSlider selectedYear={selectedYear} onChange={setSelectedYear} />
          <TurkeyMap
            electionData={electionData}
            onProvinceClick={handleProvinceClick}
          />
          <p className="map-hint">İllere tıklayarak detaylı analiz görün</p>
        </div>
      </main>

      {selectedProvince && (
        <ProvinceModal
          province={selectedProvince}
          year={selectedYear}
          onClose={() => setSelectedProvinceId(null)}
        />
      )}
    </div>
  );
}

export default App;
