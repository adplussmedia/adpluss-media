import { useEffect, useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { getClients, createClient, updateClient, deleteClient } from '../services/api';

const statusColors = { active: '#22c55e', completed: '#8000FF', paused: '#FF8A45', cancelled: '#ef4444' };

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', services: '', revenue: '', notes: '' });

  useEffect(() => {
    getClients().then(r => setClients(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      services: form.services ? form.services.split(',').map(s => s.trim()).filter(Boolean) : [],
      revenue: Number(form.revenue) || 0,
    };
    const { data } = await createClient(payload);
    setClients([data, ...clients]);
    setForm({ name: '', email: '', phone: '', company: '', services: '', revenue: '', notes: '' });
    setShowForm(false);
  };

  const handleStatusChange = async (id, projectStatus) => {
    const { data } = await updateClient(id, { projectStatus });
    setClients(clients.map(c => c._id === id ? data : c));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client?')) return;
    await deleteClient(id);
    setClients(clients.filter(c => c._id !== id));
  };

  const filtered = clients.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name?.toLowerCase().includes(q) || c.company?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q);
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Clients</h1>
          <p className="text-[#A1A1AA] text-sm">{clients.length} client records</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> Add Client
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <h2 className="text-white font-semibold">New Client</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Client Name *" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email *" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.services} onChange={e => setForm({ ...form, services: e.target.value })} placeholder="Services (comma-separated)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input type="number" value={form.revenue} onChange={e => setForm({ ...form, revenue: e.target.value })} placeholder="Revenue (₹)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          </div>
          <textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Project notes" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] resize-none" />
          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold">Save Client</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#101014] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]"
          placeholder="Search clients..." />
      </div>

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? <div className="p-10 text-center text-[#A1A1AA]">Loading...</div> :
          filtered.length === 0 ? <div className="p-10 text-center text-[#A1A1AA]">No clients found.</div> : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#292929]">
                    {['Client', 'Company', 'Services', 'Revenue', 'Status', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs text-[#A1A1AA] font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c._id} className="border-b border-[#292929] hover:bg-[#050505] transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-white font-medium">{c.name}</div>
                        <div className="text-[#A1A1AA] text-xs">{c.email}</div>
                      </td>
                      <td className="px-4 py-3 text-[#A1A1AA]">{c.company || '-'}</td>
                      <td className="px-4 py-3 text-[#A1A1AA] text-xs">{(c.services || []).join(', ') || '-'}</td>
                      <td className="px-4 py-3 text-[#FF8A45] font-semibold">₹{(c.revenue || 0).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <select value={c.projectStatus || 'active'} onChange={e => handleStatusChange(c._id, e.target.value)}
                          className="text-xs px-2 py-1 rounded-full border bg-transparent cursor-pointer focus:outline-none"
                          style={{ color: statusColors[c.projectStatus], borderColor: statusColors[c.projectStatus] }}>
                          {Object.keys(statusColors).map(s => <option key={s} value={s} className="bg-[#101014] text-white capitalize">{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleDelete(c._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
    </div>
  );
}
