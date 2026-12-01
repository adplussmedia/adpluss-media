import Client from '../models/Client.js';

export const getClients = async (req, res) => {
  try { res.json(await Client.find().sort({ createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};

export const createClient = async (req, res) => {
  try { res.status(201).json(await Client.create(req.body)); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

export const updateClient = async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json(client);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

export const deleteClient = async (req, res) => {
  try { await Client.findByIdAndDelete(req.params.id); res.json({ message: 'Client deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
