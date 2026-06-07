package com.pdfplacer.service;

import com.pdfplacer.model.FieldPlacement;
import com.pdfplacer.repository.FieldPlacementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class FieldPlacementService {

    @Autowired
    private FieldPlacementRepository repository;

    public List<FieldPlacement> getAllPlacements() {
        return repository.findAll();
    }

    public List<FieldPlacement> getPlacementsByDocumentId(String documentId) {
        return repository.findByDocumentId(documentId);
    }

    public Optional<FieldPlacement> getPlacementById(Long id) {
        return repository.findById(id);
    }

    public FieldPlacement savePlacement(FieldPlacement placement) {
        return repository.save(placement);
    }

    public FieldPlacement updatePlacement(Long id, FieldPlacement updated) {
        return repository.findById(id).map(existing -> {
            existing.setFieldType(updated.getFieldType());
            existing.setFieldLabel(updated.getFieldLabel());
            existing.setXCoordinate(updated.getXCoordinate());
            existing.setYCoordinate(updated.getYCoordinate());
            existing.setPageNumber(updated.getPageNumber());
            existing.setWidthPx(updated.getWidthPx());
            existing.setHeightPx(updated.getHeightPx());
            return repository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Placement not found with id: " + id));
    }

    public void deletePlacement(Long id) {
        repository.deleteById(id);
    }

    @Transactional
    public void deleteByDocumentId(String documentId) {
        repository.deleteByDocumentId(documentId);
    }

    @Transactional
    public List<FieldPlacement> saveAllPlacements(List<FieldPlacement> placements) {
        return repository.saveAll(placements);
    }
}
