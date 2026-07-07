const express = require('express');
const router = express.Router();
const {
  createConsultation,
  getAllConsultations,
  getConsultationById,
  updateConsultation,
  cancelConsultation,
} = require('../controllers/consultationController');
const verifyToken = require('../middlewares/authMiddleware');
const requireRole = require('../middlewares/requireRole');

// Lecture : tous les roles authentifies de l'hopital
router.get('/', verifyToken, getAllConsultations);
router.get('/:id', verifyToken, getConsultationById);

// Ecriture : reservee aux medecins
router.post('/', verifyToken, requireRole(['medecin']), createConsultation);
router.put('/:id', verifyToken, requireRole(['medecin']), updateConsultation);
router.patch('/:id/cancel', verifyToken, requireRole(['medecin']), cancelConsultation);

module.exports = router;
