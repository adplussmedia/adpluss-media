import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getPortfolio, createPortfolio, updatePortfolio, deletePortfolio } from '../services/api';

export default function AdminPortfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', client: '', results: '', description: '', challenge: '', solution: '', technologies: '', thumbnail: '', isPublished: true });

  useEffect(() => {
    getPortfolio().then(r => setProjects(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm({ title: '', category: '', client: '', results: '', description: '', challenge: '', solution: '', technologies: '', thumbnail: '', isPublished: true });
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      category: p.category || '',
      client: p.client || '',
      results: p.results || '',
      description: p.description || '',
      challenge: p.challenge || '',
      solution: p.solution || '',
      technologies: (p.technologies || []).join(', '),
      thumbnail: p.thumbnail || '',
      isPublished: Boolean(p.isPublished),
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      technologies: form.technologies ? form.technologies.split(',').map(t => t.trim()).filter(Boolean) : [],
      publishedAt: form.isPublished ? new Date() : undefined,
    };
    if (editingId) {
      const { data } = await updatePortfolio(editingId, payload);
      setProjects(projects.map(p => p._id === editingId ? data : p));
    } else {
      const { data } = await createPortfolio(payload);
      setProjects([data, ...projects]);
    }
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await deletePortfolio(id);
    setProjects(projects.filter(p => p._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Portfolio</h1>
          <p className="text-[#A1A1AA] text-sm">{projects.length} case studies</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> Add Project
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <h2 className="text-white font-semibold">{editingId ? 'Edit Project' : 'New Project'}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Project Title *" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Category (e.g. SEO, Social Media)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="Client Name" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.results} onChange={e => setForm({ ...form, results: e.target.value })} placeholder="Results (e.g. +300% traffic)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          </div>
          <textarea rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] resize-none" />
          <div className="grid sm:grid-cols-2 gap-4">
            <textarea rows={2} value={form.challenge} onChange={e => setForm({ ...form, challenge: e.target.value })} placeholder="Challenge" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] resize-none" />
            <textarea rows={2} value={form.solution} onChange={e => setForm({ ...form, solution: e.target.value })} placeholder="Solution" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] resize-none" />
          </div>
          <input value={form.technologies} onChange={e => setForm({ ...form, technologies: e.target.value })} placeholder="Technologies / Channels (comma-separated)" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <label className="flex items-center gap-2 text-sm text-[#A1A1AA] cursor-pointer">
            <input type="checkbox" checked={form.isPublished} onChange={e => setForm({ ...form, isPublished: e.target.checked })} /> Published
          </label>
          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold">Save Project</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? <div className="p-10 text-center text-[#A1A1AA]">Loading...</div> :
          projects.length === 0 ? <div className="p-10 text-center text-[#A1A1AA]">No projects yet.</div> : (
            <div className="divide-y divide-[#292929]">
              {projects.map(p => (
                <div key={p._id} className="flex items-center justify-between p-4 hover:bg-[#050505]">
                  <div>
                    <div className="text-white font-medium">{p.title}</div>
                    <div className="text-xs text-[#A1A1AA]">{p.category} · {p.client} · <span className="text-[#FF8A45]">{p.results}</span></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${p.isPublished ? 'text-green-400 border-green-400/30' : 'text-[#A1A1AA] border-[#292929]'}`}>
                      {p.isPublished ? 'Published' : 'Draft'}
                    </span>
                    <button onClick={() => openEdit(p)} className="p-1.5 text-[#A1A1AA] hover:text-[#8000FF]"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(p._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
