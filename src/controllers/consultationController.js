const pool = require('../config/db');

const createConsultation = async (req, res) => {
  const { patient_id, personnel_id, date_consultation, motif, notes } = req.body;
  const hopital_id = req.user.hopital_id;

  if (!patient_id || !personnel_id || !date_consultation) {
    return res.status(400).json({ message: 'patient_id, personnel_id et date_consultation sont requis.' });
  }

  if (!hopital_id) {
    return res.status(403).json({ message: "Votre compte n'est rattache a aucun hopital." });
  }

  try {
    const newConsultation = await pool.query(
      `INSERT INTO consultations (patient_id, personnel_id, date_consultation, motif, notes, hopital_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [patient_id, personnel_id, date_consultation, motif, notes, hopital_id]
    );

    res.status(201).json({ message: 'Consultation créée avec succès.', consultation: newConsultation.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la création.' });
  }
};

const getAllConsultations = async (req, res) => {
  const hopital_id = req.user.hopital_id;

  try {
    const result = await pool.query(
      'SELECT * FROM consultations WHERE hopital_id = $1 ORDER BY date_consultation ASC',
      [hopital_id]
    );
    res.status(200).json({ consultations: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la récupération.' });
  }
};

const getConsultationById = async (req, res) => {
  const { id } = req.params;
  const hopital_id = req.user.hopital_id;

  try {
    const result = await pool.query(
      'SELECT * FROM consultations WHERE id = $1 AND hopital_id = $2',
      [id, hopital_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Consultation non trouvée dans votre etablissement.' });
    }

    res.status(200).json({ consultation: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

const updateConsultation = async (req, res) => {
  const { id } = req.params;
  const hopital_id = req.user.hopital_id;
  const { date_consultation, motif, statut, notes } = req.body;

  try {
    const result = await pool.query(
      `UPDATE consultations SET date_consultation = $1, motif = $2, statut = $3, notes = $4, updated_at = NOW()
       WHERE id = $5 AND hopital_id = $6 RETURNING *`,
      [date_consultation, motif, statut, notes, id, hopital_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Consultation non trouvée dans votre etablissement.' });
    }

    res.status(200).json({ message: 'Consultation mise à jour avec succès.', consultation: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la mise à jour.' });
  }
};

const cancelConsultation = async (req, res) => {
  const { id } = req.params;
  const hopital_id = req.user.hopital_id;

  try {
    const result = await pool.query(
      `UPDATE consultations SET statut = 'annule', updated_at = NOW() WHERE id = $1 AND hopital_id = $2 RETURNING *`,
      [id, hopital_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Consultation non trouvée dans votre etablissement.' });
    }

    res.status(200).json({ message: 'Consultation annulée avec succès.', consultation: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de l\'annulation.' });
  }
};

module.exports = { createConsultation, getAllConsultations, getConsultationById, updateConsultation, cancelConsultation };
