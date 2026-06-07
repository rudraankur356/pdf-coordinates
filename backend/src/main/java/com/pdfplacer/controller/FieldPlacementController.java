package com.pdfplacer.controller;

import com.pdfplacer.model.FieldPlacement;
import com.pdfplacer.service.FieldPlacementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/placements")
@CrossOrigin(origins = "*")
public class FieldPlacementController {

    @Autowired
    private FieldPlacementService service;

    @GetMapping
    public ResponseEntity<List<FieldPlacement>> getAll() {
        return ResponseEntity.ok(service.getAllPlacements());
    }

    @GetMapping("/document/{documentId}")
    public ResponseEntity<List<FieldPlacement>> getByDocument(@PathVariable String documentId) {
        return ResponseEntity.ok(service.getPlacementsByDocumentId(documentId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FieldPlacement> getById(@PathVariable Long id) {
        return service.getPlacementById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<FieldPlacement> create(@RequestBody FieldPlacement placement) {
        FieldPlacement saved = service.savePlacement(placement);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/batch")
    public ResponseEntity<List<FieldPlacement>> createBatch(@RequestBody List<FieldPlacement> placements) {
        List<FieldPlacement> saved = service.saveAllPlacements(placements);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FieldPlacement> update(@PathVariable Long id, @RequestBody FieldPlacement placement) {
        try {
            FieldPlacement updated = service.updatePlacement(id, placement);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deletePlacement(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/document/{documentId}")
    public ResponseEntity<Void> deleteByDocument(@PathVariable String documentId) {
        service.deleteByDocumentId(documentId);
        return ResponseEntity.noContent().build();
    }
}
