import Lead from '../models/Lead.js';
import Client from '../models/Client.js';
import Portfolio from '../models/Portfolio.js';

export const getStats = async (req, res) => {
  try {
    const [totalLeads, newLeads, convertedLeads, clients, activeProjects, revenueAgg, statusAgg, recentLeads] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
      Lead.countDocuments({ status: 'converted' }),
      Client.countDocuments(),
      Client.countDocuments({ projectStatus: 'active' }),
      Client.aggregate([{ $group: { _id: null, total: { $sum: '$revenue' } } }]),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Lead.find().sort({ createdAt: -1 }).limit(5).select('name email service budget status createdAt'),
    ]);

    const publishedProjects = await Portfolio.countDocuments({ isPublished: true });
    const revenue = revenueAgg[0]?.total || 0;
    const leadsByStatus = ['new', 'contacted', 'qualified', 'converted', 'lost'].map(s => ({
      status: s,
      count: statusAgg.find(item => item._id === s)?.count || 0,
    }));

    res.json({
      totalLeads,
      newLeads,
      convertedLeads,
      clients,
      activeProjects: activeProjects || publishedProjects,
      revenue,
      leadsByStatus,
      recentLeads,
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
