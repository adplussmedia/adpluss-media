import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getBlogs, createBlog, updateBlog, deleteBlog } from '../services/api';

export default function AdminBlog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', excerpt: '', content: '', tags: '', readTime: '5 min read', status: 'published' });

  useEffect(() => {
    getBlogs().then(r => setBlogs(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm({ title: '', category: '', excerpt: '', content: '', tags: '', readTime: '5 min read', status: 'published' });
    setShowForm(true);
  };

  const openEdit = (b) => {
    setEditingId(b._id);
    setForm({
      title: b.title || '',
      category: b.category || '',
      excerpt: b.excerpt || '',
      content: b.content || '',
      tags: (b.tags || []).join(', '),
      readTime: b.readTime || '5 min read',
      status: b.status || 'draft',
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      publishedAt: form.status === 'published' ? new Date() : undefined,
    };
    if (editingId) {
      const { data } = await updateBlog(editingId, payload);
      setBlogs(blogs.map(b => b._id === editingId ? data : b));
    } else {
      const { data } = await createBlog(payload);
      setBlogs([data, ...blogs]);
    }
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    await deleteBlog(id);
    setBlogs(blogs.filter(b => b._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-white">Blog</h1>
          <p className="text-[#A1A1AA] text-sm">{blogs.length} articles</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold">
          <Plus size={16} /> New Article
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
          <h2 className="text-white font-semibold">{editingId ? 'Edit Article' : 'New Article'}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Article Title *" className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Category (e.g. SEO)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          </div>
          <input value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} placeholder="Short excerpt" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <textarea required rows={5} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Article content *" className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
          <div className="grid sm:grid-cols-3 gap-4">
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="Tags (comma-separated)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <input value={form.readTime} onChange={e => setForm({ ...form, readTime: e.target.value })} placeholder="Read time (e.g. 5 min read)" className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#8000FF] text-white text-sm font-semibold">Save Article</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl border border-[#292929] text-[#A1A1AA] text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl bg-[#101014] border border-[#292929] overflow-hidden">
        {loading ? <div className="p-10 text-center text-[#A1A1AA]">Loading...</div> :
          blogs.length === 0 ? <div className="p-10 text-center text-[#A1A1AA]">No articles yet.</div> : (
            <div className="divide-y divide-[#292929]">
              {blogs.map(b => (
                <div key={b._id} className="flex items-center justify-between p-4 hover:bg-[#050505]">
                  <div>
                    <div className="text-white font-medium">{b.title}</div>
                    <div className="text-xs text-[#A1A1AA]">{b.category} · {b.readTime}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${b.status === 'published' ? 'text-green-400 border-green-400/30' : 'text-[#A1A1AA] border-[#292929]'}`}>
                      {b.status}
                    </span>
                    <button onClick={() => openEdit(b)} className="p-1.5 text-[#A1A1AA] hover:text-[#8000FF]"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(b._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
