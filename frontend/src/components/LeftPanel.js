import React from 'react';
import DraggableFieldItem from './DraggableFieldItem';

const AVAILABLE_FIELDS = [
  { type: 'BUYER_SIGNATURE', label: 'Buyer Signature' },
  { type: 'SELLER_SIGNATURE', label: 'Seller Signature' },
  { type: 'DATE', label: 'Date' },
  { type: 'INITIALS', label: 'Initials' },
  { type: 'TEXT_FIELD', label: 'Text Field' },
  { type: 'CHECKBOX', label: 'Checkbox' },
];

export default function LeftPanel({ placements, onRemovePlacement }) {
  return (
    <div className="left-panel">
      <div className="panel-header">
        <h2 className="panel-title">Field Types</h2>
        <p className="panel-subtitle">Drag fields onto the PDF</p>
      </div>

      <div className="fields-list">
        {AVAILABLE_FIELDS.map((field) => (
          <DraggableFieldItem key={field.type} field={field} />
        ))}
      </div>

      <div className="divider" />

      <div className="placements-section">
        <h3 className="section-title">
          Placed Fields
          <span className="badge">{placements.length}</span>
        </h3>

        {placements.length === 0 ? (
          <p className="empty-hint">No fields placed yet</p>
        ) : (
          <div className="placements-list">
            {placements.map((p) => (
              <div key={p.localId} className="placement-entry">
                <div className="placement-info">
                  <span className="placement-label">{p.fieldLabel}</span>
                  <span className="placement-coords">
                    pg {p.pageNumber} · ({Math.round(p.xCoordinate)}, {Math.round(p.yCoordinate)})
                  </span>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => onRemovePlacement(p.localId)}
                  title="Remove"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
