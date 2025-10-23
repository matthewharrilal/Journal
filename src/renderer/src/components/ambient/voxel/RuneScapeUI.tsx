/**
 * RuneScapeUI.tsx
 * RuneScape-style UI decorations for header area
 */

import React from 'react';
import './RuneScapeUI.css';

export const RuneScapeUI: React.FC = () => {
  return (
    <div className="runescape-ui">
      {/* Corner ornaments (RuneScape style) */}
      <div className="rs-corner rs-corner-tl" />
      <div className="rs-corner rs-corner-tr" />
      
      {/* Medieval divider line */}
      <div className="rs-divider-top" />
      <div className="rs-divider-bottom" />
    </div>
  );
};
