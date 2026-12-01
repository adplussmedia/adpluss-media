import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getPackages, createPackage, updatePackage, deletePackage } from '../services/api';

export default function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', priceDisplay: '', billingType: 'monthly', description: '', features: '', isPopular: false, isActive: true });

  useEffect(() => {
    getPackages().then(r => setPackages(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm({ name: '', price: '', priceDisplay: '', billingType: 'monthly', description: '', features: '', isPopular: false, isActive: true });
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name || '',
      price: p.price ?? '',
      priceDisplay: p.priceDisplay || '',
      billingType: p.billingType || 'monthly',
      description: p.description || '',
      features: (p.features || []).join(', '),
      isPopular: Boolean(p.isPopular),
      isActive: p.isActive ?? true,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      features: form.features ? form.features.split(',').map(f => f.trim()).filter(Boolean) : [],
    };
    if (editingId) {
      const { data } = await updatePackage(editingId, payload);
      setPackages(packages.map(p => p._id === editingId ? data : p));
    } else {
      const { data } = await createPackage(payload);
      setPackages([...packages, data]);
    }
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    await deletePackage(id);
    setPackages(packages.filter(p => p._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Packages</h1>
          <p className="text-[#A1A1AA] text-sm">{packages.length} pricing packages</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> Add Package
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <h2 className="text-white font-semibold">{editingId ? 'Edit Package' : 'New Package'}</h2>
          <div className="grid sm:grid-cols-4 gap-4">
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Package Name *" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Numeric Price" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.priceDisplay} onChange={e => setForm({ ...form, priceDisplay: e.target.value })} placeholder="Display (e.g. ₹35,000)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <select value={form.billingType} onChange={e => setForm({ ...form, billingType: e.target.value })} className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]">
              {['monthly', 'yearly', 'one-time', 'custom'].map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <input value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} placeholder="Features (comma-separated)" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <div className="flex items-center gap-6 text-sm text-[#A1A1AA]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isPopular} onChange={e => setForm({ ...form, isPopular: e.target.checked })} /> Popular Badge
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} /> Active
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold">Save Package</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <div className="text-[#A1A1AA]">Loading...</div> : (
        <div className="grid md:grid-cols-2 gap-4">
          {packages.map(pkg => (
            <div key={pkg._id} className="p-5 rounded-2xl bg-[#101014] border border-[#292929] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{pkg.name}</span>
                  {pkg.isPopular && <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#8000FF]/20 text-[#8000FF]">Popular</span>}
                </div>
                <div className="text-sm text-[#D000FF] mt-0.5">{pkg.priceDisplay || `₹${pkg.price}`} / {pkg.billingType}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full border ${pkg.isActive ? 'text-green-400 border-green-400/30' : 'text-[#A1A1AA] border-[#292929]'}`}>
                  {pkg.isActive ? 'Active' : 'Inactive'}
                </span>
                <button onClick={() => openEdit(pkg)} className="p-1.5 text-[#A1A1AA] hover:text-[#8000FF]"><Pencil size={14} /></button>
                <button onClick={() => handleDelete(pkg._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
