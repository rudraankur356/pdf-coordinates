package com.pdfplacer.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "field_placements")
public class FieldPlacement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String documentId;

    @Column(nullable = false)
    private String fieldType; // e.g., "BUYER_SIGNATURE", "DATE", "SELLER_SIGNATURE", etc.

    @Column(nullable = false)
    private String fieldLabel;

    @Column(nullable = false)
    private Double xCoordinate; // x position in PDF points

    @Column(nullable = false)
    private Double yCoordinate; // y position in PDF points

    @Column(nullable = false)
    private Integer pageNumber;

    @Column
    private Double widthPx;

    @Column
    private Double heightPx;

    @Column
    private LocalDateTime createdAt;

    @Column
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDocumentId() { return documentId; }
    public void setDocumentId(String documentId) { this.documentId = documentId; }

    public String getFieldType() { return fieldType; }
    public void setFieldType(String fieldType) { this.fieldType = fieldType; }

    public String getFieldLabel() { return fieldLabel; }
    public void setFieldLabel(String fieldLabel) { this.fieldLabel = fieldLabel; }

    public Double getXCoordinate() { return xCoordinate; }
    public void setXCoordinate(Double xCoordinate) { this.xCoordinate = xCoordinate; }

    public Double getYCoordinate() { return yCoordinate; }
    public void setYCoordinate(Double yCoordinate) { this.yCoordinate = yCoordinate; }

    public Integer getPageNumber() { return pageNumber; }
    public void setPageNumber(Integer pageNumber) { this.pageNumber = pageNumber; }

    public Double getWidthPx() { return widthPx; }
    public void setWidthPx(Double widthPx) { this.widthPx = widthPx; }

    public Double getHeightPx() { return heightPx; }
    public void setHeightPx(Double heightPx) { this.heightPx = heightPx; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
