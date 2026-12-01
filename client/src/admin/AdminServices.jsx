import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getServices, createService, updateService, deleteService } from '../services/api';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', icon: '🚀', shortDescription: '', description: '', features: '', isActive: true });
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getServices().then(r => setServices(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm({ title: '', icon: '🚀', shortDescription: '', description: '', features: '', isActive: true });
    setShowForm(true);
  };

  const openEdit = (s) => {
    setEditingId(s._id);
    setForm({
      title: s.title || '',
      icon: s.icon || '🚀',
      shortDescription: s.shortDescription || '',
      description: s.description || '',
      features: (s.features || []).join(', '),
      isActive: s.isActive ?? true,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        features: form.features ? form.features.split(',').map(f => f.trim()).filter(Boolean) : [],
      };
      if (editingId) {
        const { data } = await updateService(editingId, payload);
        setServices(services.map(s => s._id === editingId ? data : s));
      } else {
        const { data } = await createService(payload);
        setServices([...services, data]);
      }
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving service');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (s) => {
    const { data } = await updateService(s._id, { isActive: !s.isActive });
    setServices(services.map(item => item._id === s._id ? data : item));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await deleteService(id);
    setServices(services.filter(s => s._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Services</h1>
          <p className="text-[#A1A1AA] text-sm">{services.length} services</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <h2 className="text-white font-semibold">{editingId ? 'Edit Service' : 'New Service'}</h2>
          <div className="grid sm:grid-cols-4 gap-4">
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              className="sm:col-span-3 px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]"
              placeholder="Service title *" />
            <input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })}
              className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]"
              placeholder="Emoji icon" />
          </div>
          <input value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]"
            placeholder="Short description" />
          <textarea required rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] resize-none"
            placeholder="Full description *" />
          <input value={form.features} onChange={e => setForm({ ...form, features: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]"
            placeholder="Features (comma-separated)" />
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold disabled:opacity-70">
              {saving ? 'Saving...' : 'Save Service'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? <div className="p-10 text-center text-[#A1A1AA]">Loading...</div> :
          services.length === 0 ? <div className="p-10 text-center text-[#A1A1AA]">No services yet.</div> : (
            <div className="divide-y divide-[#292929]">
              {services.map(s => (
                <div key={s._id} className="flex items-center justify-between p-4 hover:bg-[#050505] transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{s.icon || '🚀'}</span>
                    <div>
                      <div className="text-white font-medium">{s.title}</div>
                      <div className="text-[#A1A1AA] text-xs mt-0.5">{s.shortDescription}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleActive(s)}
                      className={`text-xs px-2.5 py-0.5 rounded-full border cursor-pointer ${s.isActive ? 'text-green-400 border-green-400/30' : 'text-[#A1A1AA] border-[#292929]'}`}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button onClick={() => openEdit(s)} className="p-1.5 text-[#A1A1AA] hover:text-[#8000FF] transition-colors">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(s._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
