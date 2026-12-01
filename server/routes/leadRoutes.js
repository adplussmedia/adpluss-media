import express from 'express';
import rateLimit from 'express-rate-limit';
import { submitLead, getLeads, getLeadById, updateLead, convertLeadToClient, deleteLead } from '../controllers/leadController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { z } from 'zod';

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().optional().default(''),
  company: z.string().optional().default(''),
  service: z.string().optional().default(''),
  budget: z.string().optional().default(''),
  message: z.string().trim().min(5, 'Message must be at least 5 characters'),
});

const inquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, message: { message: 'Too many inquiries, please try again later.' } });

const router = express.Router();
router.post('/', inquiryLimiter, validate(leadSchema), submitLead);
router.get('/', protect, getLeads);
router.get('/:id', protect, getLeadById);
router.put('/:id', protect, updateLead);
router.post('/:id/convert', protect, convertLeadToClient);
router.delete('/:id', protect, deleteLead);
export default router;
