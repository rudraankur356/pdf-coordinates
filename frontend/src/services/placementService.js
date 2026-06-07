import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/placements';

export const placementService = {
  getAll: () => axios.get(BASE_URL),

  getByDocumentId: (documentId) =>
    axios.get(`${BASE_URL}/document/${documentId}`),

  create: (placement) =>
    axios.post(BASE_URL, placement),

  createBatch: (placements) =>
    axios.post(`${BASE_URL}/batch`, placements),

  update: (id, placement) =>
    axios.put(`${BASE_URL}/${id}`, placement),

  delete: (id) =>
    axios.delete(`${BASE_URL}/${id}`),

  deleteByDocument: (documentId) =>
    axios.delete(`${BASE_URL}/document/${documentId}`),
};
