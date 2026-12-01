import { useEffect, useState } from 'react';
import { Search, Trash2, Eye, UserPlus, X } from 'lucide-react';
import { getLeads, updateLead, deleteLead, convertLeadToClient } from '../services/api';

const statusColors = { new: '#8000FF', contacted: '#D000FF', qualified: '#FF8A45', converted: '#22c55e', lost: '#ef4444' };
const statuses = ['all', 'new', 'contacted', 'qualified', 'converted', 'lost'];

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [noteText, setNoteText] = useState('');

  const load = () => {
    setLoading(true);
    getLeads().then(r => setLeads(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = leads.filter(l => {
    const matchStatus = statusFilter === 'all' || l.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q || l.name?.toLowerCase().includes(q) || l.email?.toLowerCase().includes(q) || l.company?.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleStatusChange = async (id, status) => {
    const { data } = await updateLead(id, { status });
    setLeads(leads.map(l => l._id === id ? data : l));
    if (selected?._id === id) setSelected(data);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim() || !selected) return;
    const { data } = await updateLead(selected._id, { noteText });
    setLeads(leads.map(l => l._id === selected._id ? data : l));
    setSelected(data);
    setNoteText('');
  };

  const handleConvert = async (lead) => {
    try {
      const { data } = await convertLeadToClient(lead._id, { revenue: 0 });
      setLeads(leads.map(l => l._id === lead._id ? data.lead : l));
      if (selected?._id === lead._id) setSelected(data.lead);
      alert('Lead converted to client!');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not convert lead');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await deleteLead(id);
    setLeads(leads.filter(l => l._id !== id));
    if (selected?._id === id) setSelected(null);
  };

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Leads</h1>
          <p className="text-[#A1A1AA] text-sm">{leads.length} total inquiries</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${statusFilter === s ? 'bg-[#8000FF] text-white' : 'border border-[#292929] text-[#A1A1AA] hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#101014] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] transition-colors"
          placeholder="Search leads by name, email, or company..." />
      </div>

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-[#A1A1AA]">Loading leads...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-[#A1A1AA]">No leads found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#292929]">
                  {['Name', 'Email', 'Phone', 'Service', 'Budget', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-[#A1A1AA] font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(lead => (
                  <tr key={lead._id} className="border-b border-[#292929] hover:bg-[#050505] transition-colors">
                    <td className="px-4 py-3 text-white font-medium">{lead.name}</td>
                    <td className="px-4 py-3 text-[#A1A1AA]">{lead.email}</td>
                    <td className="px-4 py-3 text-[#A1A1AA]">{lead.phone || '-'}</td>
                    <td className="px-4 py-3 text-[#A1A1AA]">{lead.service || '-'}</td>
                    <td className="px-4 py-3 text-[#A1A1AA]">{lead.budget || '-'}</td>
                    <td className="px-4 py-3">
                      <select value={lead.status || 'new'} onChange={e => handleStatusChange(lead._id, e.target.value)}
                        className="text-xs px-2 py-1 rounded-full border focus:outline-none bg-transparent cursor-pointer"
                        style={{ color: statusColors[lead.status] || statusColors.new, borderColor: statusColors[lead.status] || statusColors.new }}>
                        {Object.keys(statusColors).map(s => <option key={s} value={s} className="bg-[#101014] text-white capitalize">{s}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-[#A1A1AA] text-xs">{new Date(lead.createdAt).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3 flex items-center gap-1">
                      <button onClick={() => setSelected(lead)} title="View & Notes" className="p-1.5 text-[#A1A1AA] hover:text-[#8000FF] transition-colors">
                        <Eye size={14} />
                      </button>
                      {lead.status !== 'converted' && (
                        <button onClick={() => handleConvert(lead)} title="Convert to Client" className="p-1.5 text-[#A1A1AA] hover:text-green-400 transition-colors">
                          <UserPlus size={14} />
                        </button>
                      )}
                      <button onClick={() => handleDelete(lead._id)} title="Delete" className="p-1.5 text-[#A1A1AA] hover:text-red-400 transition-colors">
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

      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-[#101014] border border-[#292929] rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">{selected.name}</h2>
              <button onClick={() => setSelected(null)} className="text-[#A1A1AA] hover:text-white"><X size={18} /></button>
            </div>
            <div className="text-xs text-[#A1A1AA] space-y-1">
              <p><span className="text-white">Email:</span> {selected.email}</p>
              <p><span className="text-white">Phone:</span> {selected.phone || 'N/A'} | <span className="text-white">Company:</span> {selected.company || 'N/A'}</p>
              <p><span className="text-white">Service:</span> {selected.service || 'N/A'} | <span className="text-white">Budget:</span> {selected.budget || 'N/A'}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#050505] border border-[#292929] text-sm text-[#A1A1AA]">
              {selected.message}
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-2">Internal Notes</h3>
              <div className="space-y-2 max-h-36 overflow-y-auto mb-3">
                {(selected.notes || []).length === 0 ? (
                  <p className="text-xs text-[#A1A1AA]">No notes yet.</p>
                ) : (
                  selected.notes.map((n, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#050505] border border-[#292929] text-xs text-[#A1A1AA]">
                      {n.note}
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input value={noteText} onChange={e => setNoteText(e.target.value)}
                  placeholder="Add an internal note..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#050505] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#8000FF]" />
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#8000FF] text-white text-xs font-semibold">Add</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
