import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Plus, Trash2, Check } from 'lucide-react';
import { getSettings, updateSettings, getUsers, createUser, deleteUser } from '../services/api';

export default function AdminSettings() {
  const { user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ agencyName: '', email: '', phone: '', whatsapp: '', address: '', instagram: '', twitter: '', linkedin: '', facebook: '' });
  const [saved, setSaved] = useState(false);
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'admin' });

  useEffect(() => {
    getSettings().then(r => { if (r.data) setForm(prev => ({ ...prev, ...r.data })); }).catch(() => { });
    if (user?.role === 'super_admin') {
      getUsers().then(r => setUsers(r.data)).catch(() => { });
    }
  }, [user]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const { data } = await createUser(newUser);
      setUsers([data, ...users]);
      setNewUser({ name: '', email: '', password: '', role: 'admin' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating admin user');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this admin account?')) return;
    await deleteUser(id);
    setUsers(users.filter(u => u._id !== id));
  };

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white mb-1">Settings</h1>
        <p className="text-[#A1A1AA] text-sm">Manage agency contact information and admin accounts.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-3">
          <h2 className="text-white font-semibold mb-2">Agency Details</h2>
          {[
            ['agencyName', 'Agency Name'],
            ['email', 'Contact Email'],
            ['phone', 'Phone Number'],
            ['whatsapp', 'WhatsApp Number'],
            ['address', 'Address'],
            ['instagram', 'Instagram URL'],
            ['linkedin', 'LinkedIn URL'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs text-[#A1A1AA] mb-1">{label}</label>
              <input value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF]" />
            </div>
          ))}
          <button type="submit" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white text-sm font-semibold flex items-center justify-center gap-2 mt-2">
            {saved ? <><Check size={16} /> Saved!</> : 'Save Changes'}
          </button>
        </form>

        {user?.role === 'super_admin' && (
          <div className="p-6 rounded-2xl bg-[#101014] border border-[#292929] space-y-4">
            <h2 className="text-white font-semibold">Admin Accounts</h2>
            <form onSubmit={handleCreateUser} className="space-y-3 pb-4 border-b border-[#292929]">
              <div className="grid sm:grid-cols-2 gap-3">
                <input required value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} placeholder="Name *" className="px-3 py-2 rounded-xl bg-[#050505] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#8000FF]" />
                <input required type="email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} placeholder="Email *" className="px-3 py-2 rounded-xl bg-[#050505] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#8000FF]" />
                <input required type="password" minLength={6} value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} placeholder="Password (min 6) *" className="px-3 py-2 rounded-xl bg-[#050505] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#8000FF]" />
                <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} className="px-3 py-2 rounded-xl bg-[#050505] border border-[#292929] text-white text-xs focus:outline-none focus:border-[#8000FF]">
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8000FF] text-white text-xs font-semibold">
                <Plus size={14} /> Add Admin
              </button>
            </form>

            <div className="space-y-2">
              {users.map(u => (
                <div key={u._id} className="flex items-center justify-between p-3 rounded-xl bg-[#050505] border border-[#292929]">
                  <div>
                    <div className="text-white text-sm font-medium">{u.name}</div>
                    <div className="text-xs text-[#A1A1AA]">{u.email} · {u.role}</div>
                  </div>
                  {u._id !== user._id && (
                    <button onClick={() => handleDeleteUser(u._id)} className="p-1.5 text-[#A1A1AA] hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
