import React, { useRef, useState, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import PlacedFieldOverlay from './PlacedFieldOverlay';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

// Standard PDF page dimensions in points (1 pt = 1/72 inch)
// A4: 595 x 842 pt, Letter: 612 x 792 pt
const PDF_PAGE_WIDTH_PT = 612;
const PDF_PAGE_HEIGHT_PT = 792;

export default function PDFViewer({ pdfUrl, placements, onDrop, onRemovePlacement }) {
  const [numPages, setNumPages] = useState(null);
  const [pageWidth, setPageWidth] = useState(800);
  const containerRef = useRef(null);
  const pageRefs = useRef({});

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  /**
   * Converts screen pixel coordinates (relative to the PDF page element)
   * into PDF coordinate space (points, origin at bottom-left as per PDF spec).
   *
   * PDF coordinate system:
   *  - Origin (0,0) is at the BOTTOM-LEFT of the page
   *  - Y increases upward
   *  - Units are points (1pt = 1/72 inch)
   *
   * Screen coordinate system:
   *  - Origin (0,0) is at the TOP-LEFT
   *  - Y increases downward
   *  - Units are pixels
   */
  const screenToPdfCoords = useCallback((screenX, screenY, pageEl) => {
    const rect = pageEl.getBoundingClientRect();
    const renderedWidth = rect.width;
    const renderedHeight = rect.height;

    // Scale factors from rendered pixels to PDF points
    const scaleX = PDF_PAGE_WIDTH_PT / renderedWidth;
    const scaleY = PDF_PAGE_HEIGHT_PT / renderedHeight;

    // Pixel position relative to page top-left
    const relX = screenX - rect.left;
    const relY = screenY - rect.top;

    // Convert to PDF points (flip Y axis)
    const pdfX = relX * scaleX;
    const pdfY = PDF_PAGE_HEIGHT_PT - relY * scaleY; // PDF Y is from bottom

    return {
      xCoordinate: Math.max(0, Math.min(PDF_PAGE_WIDTH_PT, pdfX)),
      yCoordinate: Math.max(0, Math.min(PDF_PAGE_HEIGHT_PT, pdfY)),
      // Also store render position for overlay display
      renderX: relX,
      renderY: relY,
    };
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = useCallback((e, pageNumber) => {
    e.preventDefault();
    const fieldType = e.dataTransfer.getData('fieldType');
    const fieldLabel = e.dataTransfer.getData('fieldLabel');

    if (!fieldType) return;

    const pageEl = pageRefs.current[pageNumber];
    if (!pageEl) return;

    const coords = screenToPdfCoords(e.clientX, e.clientY, pageEl);

    onDrop({
      fieldType,
      fieldLabel,
      pageNumber,
      ...coords,
    });
  }, [screenToPdfCoords, onDrop]);

  return (
    <div className="pdf-viewer" ref={containerRef}>
      {!pdfUrl ? (
        <div className="pdf-placeholder">
          <div className="placeholder-icon">📄</div>
          <p>No PDF loaded</p>
          <p className="placeholder-sub">Use the button above to load a PDF</p>
        </div>
      ) : (
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          className="pdf-document"
          loading={<div className="pdf-loading">Loading PDF…</div>}
          error={<div className="pdf-error">Failed to load PDF. Check the URL.</div>}
        >
          {Array.from({ length: numPages || 0 }, (_, i) => i + 1).map((pageNumber) => {
            const pagePlacements = placements.filter(p => p.pageNumber === pageNumber);

            return (
              <div
                key={pageNumber}
                className="pdf-page-wrapper"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, pageNumber)}
              >
                <div className="page-label">Page {pageNumber}</div>
                <div
                  className="page-drop-zone"
                  ref={(el) => { pageRefs.current[pageNumber] = el; }}
                >
                  <Page
                    pageNumber={pageNumber}
                    width={pageWidth}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                  {/* Overlay layer for placed fields */}
                  <div className="overlay-layer">
                    {pagePlacements.map((p) => (
                      <PlacedFieldOverlay
                        key={p.localId}
                        placement={p}
                        onRemove={onRemovePlacement}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </Document>
      )}
    </div>
  );
}
