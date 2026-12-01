import { useEffect, useState } from 'react';
import { Plus, Trash2, Star } from 'lucide-react';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../services/api';

export default function AdminTestimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ clientName: '', company: '', feedback: '', rating: 5, isPublished: true });

  useEffect(() => {
    getTestimonials().then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await createTestimonial({ ...form, rating: Number(form.rating) });
    setItems([data, ...items]);
    setForm({ clientName: '', company: '', feedback: '', rating: 5, isPublished: true });
    setShowForm(false);
  };

  const togglePublish = async (t) => {
    const { data } = await updateTestimonial(t._id, { isPublished: !t.isPublished });
    setItems(items.map(item => item._id === t._id ? data : item));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    await deleteTestimonial(id);
    setItems(items.filter(t => t._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Testimonials</h1>
          <p className="text-[#A1A1AA] text-sm">{items.length} client reviews</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> Add Testimonial
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <input required value={form.clientName} onChange={e => setForm({ ...form, clientName: e.target.value })} placeholder="Client Name *" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <select value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]">
              {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
            </select>
          </div>
          <textarea required rows={3} value={form.feedback} onChange={e => setForm({ ...form, feedback: e.target.value })} placeholder="Client feedback *" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold">Save Review</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? <div className="p-10 text-center text-[#A1A1AA]">Loading...</div> :
          items.length === 0 ? <div className="p-10 text-center text-[#A1A1AA]">No testimonials yet.</div> : (
            <div className="divide-y divide-[#292929]">
              {items.map(t => (
                <div key={t._id} className="flex items-start justify-between gap-4 p-4 hover:bg-[#050505]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{t.clientName}</span>
                      <span className="text-xs text-[#8000FF]">{t.company}</span>
                      <span className="flex items-center gap-0.5 text-[#FF8A45] text-xs"><Star size={12} fill="#FF8A45" /> {t.rating}</span>
                    </div>
                    <p className="text-xs text-[#A1A1AA] mt-1">"{t.feedback}"</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => togglePublish(t)}
                      className={`text-xs px-2.5 py-0.5 rounded-full border cursor-pointer ${t.isPublished ? 'text-green-400 border-green-400/30' : 'text-[#A1A1AA] border-[#292929]'}`}>
                      {t.isPublished ? 'Published' : 'Hidden'}
                    </button>
                    <button onClick={() => handleDelete(t._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
