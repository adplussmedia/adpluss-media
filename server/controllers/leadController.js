import Lead from '../models/Lead.js';
import Client from '../models/Client.js';
import { sendEmail } from '../utils/sendEmail.js';

export const submitLead = async (req, res) => {
  try {
    const { name, email, phone, company, website, service, budget, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
    const lead = await Lead.create({ name, email, phone, company, website, service, budget, message });
    try {
      await sendEmail({
        to: process.env.EMAIL_USER,
        subject: `New Inquiry from ${name}`,
        html: `<h2>New Inquiry</h2><p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Phone:</b> ${phone || 'N/A'}</p><p><b>Company:</b> ${company || 'N/A'}</p><p><b>Service:</b> ${service || 'N/A'}</p><p><b>Budget:</b> ${budget || 'N/A'}</p><p><b>Message:</b> ${message}</p>`,
      });
    } catch (e) { console.error('Email failed:', e.message); }
    res.status(201).json({ message: 'Inquiry submitted successfully', lead });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getLeads = async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }
    res.json(await Lead.find(filter).populate('assignedTo', 'name email').sort({ createdAt: -1 }));
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email').populate('notes.addedBy', 'name');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateLead = async (req, res) => {
  try {
    const { noteText, ...updates } = req.body;
    const updateOps = { ...updates };
    if (noteText && noteText.trim()) {
      updateOps.$push = { notes: { note: noteText.trim(), addedBy: req.user._id } };
    }
    const lead = await Lead.findByIdAndUpdate(req.params.id, updateOps, { new: true, runValidators: true })
      .populate('assignedTo', 'name email')
      .populate('notes.addedBy', 'name');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const convertLeadToClient = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    const existing = await Client.findOne({ leadRef: lead._id });
    if (existing) return res.status(400).json({ message: 'Lead already converted to client', client: existing });

    const client = await Client.create({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      services: lead.service ? [lead.service] : [],
      projectStatus: 'active',
      revenue: Number(req.body?.revenue) || 0,
      notes: lead.message,
      leadRef: lead._id,
    });
    lead.status = 'converted';
    await lead.save();
    res.status(201).json({ message: 'Lead converted to client', client, lead });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteLead = async (req, res) => {
  try { await Lead.findByIdAndDelete(req.params.id); res.json({ message: 'Lead deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
