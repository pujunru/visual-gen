import React from 'react';
import { ResultGallery } from '../components/features/ResultGallery';

export const HistoryPage: React.FC = () => {
  return (
    <div className="container">
      <h1 className="text-gradient" style={{ marginBottom: 'var(--space-6)' }}>My History</h1>
      <ResultGallery />
    </div>
  );
};
