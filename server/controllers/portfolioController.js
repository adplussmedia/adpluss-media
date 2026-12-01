import Portfolio from '../models/Portfolio.js';
import { generateSlug } from '../utils/generateSlug.js';

export const getPortfolio = async (req, res) => {
  try { res.json(await Portfolio.find(req.user ? {} : { isPublished: true }).sort({ createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
export const getPortfolioBySlug = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ slug: req.params.slug, isPublished: true });
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json(p);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
export const createPortfolio = async (req, res) => {
  try { res.status(201).json(await Portfolio.create({ ...req.body, slug: req.body.slug || generateSlug(req.body.title) })); }
  catch (err) { res.status(400).json({ message: err.message }); }
};
export const updatePortfolio = async (req, res) => {
  try {
    const p = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json(p);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
export const deletePortfolio = async (req, res) => {
  try { await Portfolio.findByIdAndDelete(req.params.id); res.json({ message: 'Project deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
