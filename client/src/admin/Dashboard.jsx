import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserCheck, TrendingUp, Briefcase, FileText, DollarSign, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { getDashboardStats } from '../services/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="p-6 rounded-2xl bg-[#101014] border border-[#292929] hover:border-[#8000FF]/30 transition-all">
    <div className="flex items-center justify-between mb-4">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
        <Icon size={20} style={{ color }} />
      </div>
    </div>
    <div className="text-3xl font-black text-white mb-1">{value}</div>
    <div className="text-[#A1A1AA] text-sm">{label}</div>
  </div>
);

const statusBarColors = {
  new: '#8000FF',
  contacted: '#D000FF',
  qualified: '#FF8A45',
  converted: '#22c55e',
  lost: '#ef4444',
};

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    convertedLeads: 0,
    clients: 0,
    activeProjects: 0,
    revenue: 0,
    leadsByStatus: [],
    recentLeads: [],
  });

  useEffect(() => {
    getDashboardStats().then(r => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="text-[#A1A1AA] text-sm mt-1">Welcome back! Here's your agency overview.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Inquiries" value={stats.totalLeads} color="#8000FF" />
        <StatCard icon={TrendingUp} label="New Leads" value={stats.newLeads} color="#D000FF" />
        <StatCard icon={UserCheck} label="Converted Leads" value={stats.convertedLeads} color="#22c55e" />
        <StatCard icon={Briefcase} label="Active Clients" value={stats.clients} color="#8000FF" />
        <StatCard icon={FileText} label="Active Projects" value={stats.activeProjects} color="#D000FF" />
        <StatCard icon={DollarSign} label="Recorded Revenue" value={`₹${(stats.revenue || 0).toLocaleString()}`} color="#FF8A45" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#101014] border border-[#292929]">
          <h2 className="text-white font-semibold mb-4">Leads Pipeline Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.leadsByStatus}>
                <XAxis dataKey="status" stroke="#A1A1AA" fontSize={12} tickLine={false} />
                <YAxis stroke="#A1A1AA" fontSize={12} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#050505', border: '1px solid #292929', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {stats.leadsByStatus.map((entry) => (
                    <Cell key={entry.status} fill={statusBarColors[entry.status] || '#8000FF'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#101014] border border-[#292929]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Inquiries</h2>
            <Link to="/admin/leads" className="text-xs text-[#8000FF] inline-flex items-center gap-1 hover:underline">
              View All <ArrowRight size={12} />
            </Link>
          </div>
          {stats.recentLeads?.length === 0 ? (
            <p className="text-[#A1A1AA] text-sm">No recent inquiries yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentLeads.map(l => (
                <div key={l._id} className="flex items-center justify-between p-3 rounded-xl bg-[#050505] border border-[#292929]">
                  <div>
                    <div className="text-white text-sm font-medium">{l.name}</div>
                    <div className="text-[#A1A1AA] text-xs">{l.service || l.email}</div>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full border capitalize"
                    style={{ color: statusBarColors[l.status] || '#8000FF', borderColor: statusBarColors[l.status] || '#8000FF' }}>
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
