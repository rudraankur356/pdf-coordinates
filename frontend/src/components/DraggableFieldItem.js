import React from 'react';

const FIELD_ICONS = {
  BUYER_SIGNATURE: '✍️',
  DATE: '📅',
  SELLER_SIGNATURE: '🖊️',
  INITIALS: '🔤',
  TEXT_FIELD: '📝',
  CHECKBOX: '☑️',
};

const FIELD_COLORS = {
  BUYER_SIGNATURE: '#4f46e5',
  DATE: '#0891b2',
  SELLER_SIGNATURE: '#7c3aed',
  INITIALS: '#059669',
  TEXT_FIELD: '#d97706',
  CHECKBOX: '#dc2626',
};

export default function DraggableFieldItem({ field }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('fieldType', field.type);
    e.dataTransfer.setData('fieldLabel', field.label);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const color = FIELD_COLORS[field.type] || '#6b7280';
  const icon = FIELD_ICONS[field.type] || '📄';

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="field-item"
      style={{ '--field-color': color }}
      title={`Drag to place ${field.label}`}
    >
      <span className="field-icon">{icon}</span>
      <span className="field-label">{field.label}</span>
      <span className="drag-hint">⋮⋮</span>
    </div>
  );
}
