import React from 'react';
import { ELECTION_YEARS } from '../data/elections';

interface YearSliderProps {
  selectedYear: number;
  onChange: (year: number) => void;
}

export const YearSlider: React.FC<YearSliderProps> = ({ selectedYear, onChange }) => {
  return (
    <div className="year-slider-container">
      <h2 className="year-display">{selectedYear}</h2>
      <div className="slider-wrapper">
        <input
          type="range"
          min={0}
          max={ELECTION_YEARS.length - 1}
          value={ELECTION_YEARS.indexOf(selectedYear)}
          onChange={e => onChange(ELECTION_YEARS[parseInt(e.target.value)])}
          className="year-slider"
        />
        <div className="year-labels">
          {ELECTION_YEARS.map(year => (
            <button
              key={year}
              className={`year-btn ${year === selectedYear ? 'active' : ''}`}
              onClick={() => onChange(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
