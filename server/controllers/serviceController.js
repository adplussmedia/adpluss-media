import Service from '../models/Service.js';
import { generateSlug } from '../utils/generateSlug.js';

export const getServices = async (req, res) => {
  try { res.json(await Service.find(req.user ? {} : { isActive: true }).sort({ order: 1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
export const getServiceBySlug = async (req, res) => {
  try {
    const s = await Service.findOne({ slug: req.params.slug, isActive: true });
    if (!s) return res.status(404).json({ message: 'Service not found' });
    res.json(s);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
export const createService = async (req, res) => {
  try { res.status(201).json(await Service.create({ ...req.body, slug: req.body.slug || generateSlug(req.body.title) })); }
  catch (err) { res.status(400).json({ message: err.message }); }
};
export const updateService = async (req, res) => {
  try {
    const s = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!s) return res.status(404).json({ message: 'Service not found' });
    res.json(s);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
export const deleteService = async (req, res) => {
  try { await Service.findByIdAndDelete(req.params.id); res.json({ message: 'Service deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
