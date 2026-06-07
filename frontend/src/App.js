import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import LeftPanel from './components/LeftPanel';
import PDFViewer from './components/PDFViewer';
import { placementService } from './services/placementService';
import './App.css';

const DOCUMENT_ID = 'sample-contract-001';

// Default PDF URL — replace with your own or serve from backend
const DEFAULT_PDF_URL = 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/sample.pdf';

export default function App() {
  const [pdfUrl, setPdfUrl] = useState(DEFAULT_PDF_URL);
  const [pdfInputUrl, setPdfInputUrl] = useState(DEFAULT_PDF_URL);
  const [placements, setPlacements] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDrop = useCallback((dropData) => {
    const newPlacement = {
      localId: uuidv4(),
      documentId: DOCUMENT_ID,
      ...dropData,
    };
    setPlacements((prev) => [...prev, newPlacement]);
    setSaveStatus(null);
  }, []);

  const handleRemovePlacement = useCallback((localId) => {
    setPlacements((prev) => prev.filter((p) => p.localId !== localId));
    setSaveStatus(null);
  }, []);

  const handleSave = async () => {
    if (placements.length === 0) {
      setSaveStatus({ type: 'error', message: 'No fields placed yet.' });
      return;
    }

    setSaving(true);
    setSaveStatus(null);

    try {
      const payload = placements.map(({ localId, renderX, renderY, ...rest }) => rest);
      const response = await placementService.createBatch(payload);
      setSaveStatus({
        type: 'success',
        message: `✓ Saved ${response.data.length} field placement(s) to the database.`,
      });
    } catch (err) {
      setSaveStatus({
        type: 'error',
        message: `✗ Error saving: ${err.message}`,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLoadFromDB = async () => {
    setLoading(true);
    try {
      const response = await placementService.getByDocumentId(DOCUMENT_ID);
      const loaded = response.data.map((p) => ({
        ...p,
        localId: uuidv4(),
        // Reconstruct render position from PDF coords
        renderX: (p.xCoordinate / 612) * 800,
        renderY: ((792 - p.yCoordinate) / 792) * (800 * (792 / 612)),
      }));
      setPlacements(loaded);
      setSaveStatus({ type: 'success', message: `✓ Loaded ${loaded.length} placement(s) from database.` });
    } catch (err) {
      setSaveStatus({ type: 'error', message: `✗ Error loading: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    setPlacements([]);
    setSaveStatus(null);
  };

  const handleLoadPdf = () => {
    setPdfUrl(pdfInputUrl);
    setPlacements([]);
    setSaveStatus(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">PDF Field Placer</span>
          </div>
          <span className="doc-id">Doc: {DOCUMENT_ID}</span>
        </div>
        <div className="header-center">
          <input
            className="url-input"
            type="text"
            value={pdfInputUrl}
            onChange={(e) => setPdfInputUrl(e.target.value)}
            placeholder="Enter PDF URL…"
          />
          <button className="btn btn-secondary" onClick={handleLoadPdf}>
            Load PDF
          </button>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={handleLoadFromDB} disabled={loading}>
            {loading ? 'Loading…' : '⬇ Load from DB'}
          </button>
          <button className="btn btn-ghost" onClick={handleClear}>
            🗑 Clear
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving || placements.length === 0}
          >
            {saving ? 'Saving…' : `💾 Save ${placements.length > 0 ? `(${placements.length})` : ''}`}
          </button>
        </div>
      </header>

      {saveStatus && (
        <div className={`status-bar status-${saveStatus.type}`}>
          {saveStatus.message}
        </div>
      )}

      <div className="app-body">
        <LeftPanel placements={placements} onRemovePlacement={handleRemovePlacement} />
        <main className="pdf-main">
          <PDFViewer
            pdfUrl={pdfUrl}
            placements={placements}
            onDrop={handleDrop}
            onRemovePlacement={handleRemovePlacement}
          />
        </main>
      </div>
    </div>
  );
}
