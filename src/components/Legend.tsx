import React from 'react';
import { PARTIES } from '../types';

interface LegendProps {
  activeParties: string[];
}

export const Legend: React.FC<LegendProps> = ({ activeParties }) => {
  return (
    <div className="legend">
      <h3>Partiler</h3>
      {activeParties.map(partyId => {
        const party = PARTIES[partyId];
        if (!party) return null;
        return (
          <div key={partyId} className="legend-item">
            <div className="legend-color" style={{ background: party.color }} />
            <span className="legend-name">{party.shortName}</span>
            <span className="legend-ideology">{party.ideology}</span>
          </div>
        );
      })}
    </div>
  );
};
