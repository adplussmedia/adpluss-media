import Testimonial from '../models/Testimonial.js';

export const getTestimonials = async (req, res) => {
  try {
    const filter = req.user ? {} : { isPublished: true };
    res.json(await Testimonial.find(filter).sort({ createdAt: -1 }));
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const createTestimonial = async (req, res) => {
  try { res.status(201).json(await Testimonial.create(req.body)); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

export const updateTestimonial = async (req, res) => {
  try {
    const item = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Testimonial not found' });
    res.json(item);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

export const deleteTestimonial = async (req, res) => {
  try { await Testimonial.findByIdAndDelete(req.params.id); res.json({ message: 'Testimonial deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
