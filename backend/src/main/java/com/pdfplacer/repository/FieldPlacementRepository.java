package com.pdfplacer.repository;

import com.pdfplacer.model.FieldPlacement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FieldPlacementRepository extends JpaRepository<FieldPlacement, Long> {
    List<FieldPlacement> findByDocumentId(String documentId);
    void deleteByDocumentId(String documentId);
}
