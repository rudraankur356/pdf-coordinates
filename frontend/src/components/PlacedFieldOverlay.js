import React from 'react';

const FIELD_COLORS = {
  BUYER_SIGNATURE: '#4f46e5',
  DATE: '#0891b2',
  SELLER_SIGNATURE: '#7c3aed',
  INITIALS: '#059669',
  TEXT_FIELD: '#d97706',
  CHECKBOX: '#dc2626',
};

const FIELD_ICONS = {
  BUYER_SIGNATURE: '✍️',
  DATE: '📅',
  SELLER_SIGNATURE: '🖊️',
  INITIALS: '🔤',
  TEXT_FIELD: '📝',
  CHECKBOX: '☑️',
};

export default function PlacedFieldOverlay({ placement, onRemove }) {
  const color = FIELD_COLORS[placement.fieldType] || '#6b7280';
  const icon = FIELD_ICONS[placement.fieldType] || '📄';

  return (
    <div
      className="placed-field"
      style={{
        left: placement.renderX,
        top: placement.renderY,
        borderColor: color,
        backgroundColor: `${color}18`,
      }}
      title={`${placement.fieldLabel}\nPage: ${placement.pageNumber}\nPDF X: ${Math.round(placement.xCoordinate)}pt\nPDF Y: ${Math.round(placement.yCoordinate)}pt`}
    >
      <span className="placed-icon" style={{ color }}>{icon}</span>
      <span className="placed-label" style={{ color }}>{placement.fieldLabel}</span>
      <button
        className="placed-remove"
        style={{ color }}
        onClick={() => onRemove(placement.localId)}
      >
        ×
      </button>
    </div>
  );
}
