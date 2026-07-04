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

router.post('/', verifyToken, createConsultation);
router.get('/', verifyToken, getAllConsultations);
router.get('/:id', verifyToken, getConsultationById);
router.put('/:id', verifyToken, updateConsultation);
router.patch('/:id/cancel', verifyToken, cancelConsultation);

module.exports = router;
