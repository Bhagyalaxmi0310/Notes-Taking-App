import express from 'express';
import Note from '../models/Note.js';
import MiddleWare from '../middlewares/authMiddleWare.js'; 

const router = express.Router();
router.get('/', MiddleWare, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id });
    res.status(200).json(notes); 
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch notes", error: error.message });
  }
});


router.post('/add', MiddleWare, async (req, res) => {
  try {
    const { title, description } = req.body;
    const note = new Note({ title, description, userId: req.user.id });
    await note.save();
    res.status(201).json({ success: true, note });
  } catch (error) {
    res.status(500).json({ success: false, message: "Note creation failed", error: error.message });
  }
});


router.put('/:id', MiddleWare, async (req, res) => {
  try {
    const { title, description } = req.body;
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id }, 
      { title, description },
      { new: true }
    );
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found or unauthorized" });
    }
    res.status(200).json({ success: true, note });
  } catch (error) {
    res.status(500).json({ success: false, message: "Note update failed", error: error.message });
  }
});


router.delete('/:id', MiddleWare, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found or unauthorized" });
    }
    res.status(200).json({ success: true, message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Note deletion failed", error: error.message });
  }
});

export default router;
