import Package from '../models/Package.js';

export const getPackages = async (req, res) => {
  try { res.json(await Package.find(req.user ? {} : { isActive: true }).sort({ order: 1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
export const createPackage = async (req, res) => {
  try { res.status(201).json(await Package.create(req.body)); }
  catch (err) { res.status(400).json({ message: err.message }); }
};
export const updatePackage = async (req, res) => {
  try {
    const p = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ message: 'Package not found' });
    res.json(p);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
export const deletePackage = async (req, res) => {
  try { await Package.findByIdAndDelete(req.params.id); res.json({ message: 'Package deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
