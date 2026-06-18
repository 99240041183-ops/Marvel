import React from 'react';
import './PhaseFilter.css';

const phases = [
  { label: 'All', value: 0 },
  { label: 'Phase 1', value: 1 },
  { label: 'Phase 2', value: 2 },
  { label: 'Phase 3', value: 3 },
  { label: 'Phase 4', value: 4 },
  { label: 'Phase 5', value: 5 },
];

const PhaseFilter = ({ selectedPhase, onPhaseChange }) => {
  return (
    <div className="phase-filter">
      {phases.map(phase => (
        <button
          key={phase.value}
          className={`phase-btn ${selectedPhase === phase.value ? 'active' : ''}`}
          onClick={() => onPhaseChange(phase.value)}
        >
          {phase.label}
        </button>
      ))}
    </div>
  );
};

export default PhaseFilter;
