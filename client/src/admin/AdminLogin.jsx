import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { setCredentials } from '../redux/authSlice';
import { adminLogin } from '../services/api';
import { Lock, Mail, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await adminLogin(form);
      dispatch(setCredentials({ user: data.user, token: data.token }));
      localStorage.setItem('token', data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(128,0,255,0.18) 0%, rgba(208,0,255,0.06) 45%, transparent 70%)',
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Back to website */}
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> Back to Website
          </Link>
        </div>

        {/* Brand Logo with Glowing Pulse */}
        <div className="text-center mb-8">
          <motion.div
            className="relative w-36 mx-auto mb-4 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, #8000FF 0%, #D000FF 50%, transparent 80%)',
                filter: 'blur(20px)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.45, 0.8, 0.45],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <img
              src="/logo-nobg.png"
              alt="AdPluss Media"
              className="relative w-full h-auto object-contain drop-shadow-[0_0_28px_rgba(128,0,255,0.65)]"
            />
          </motion.div>

          <h1 className="text-2xl font-black text-white tracking-tight">
            AdPluss <span className="bg-gradient-to-r from-[#8000FF] via-[#D000FF] to-[#FF8A45] bg-clip-text text-transparent">Admin</span>
          </h1>
          <p className="text-[#A1A1AA] text-xs mt-1">Sign in to manage agency operations & leads</p>
        </div>

        {/* Login Card */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#101014] border border-[#292929] rounded-2xl p-7 space-y-4 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        >
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1.5 font-medium">Admin Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
              <input
                required
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] transition-colors"
                placeholder="admin@adplussmedia.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1.5 font-medium">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
              <input
                required
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#050505] border border-[#292929] text-white text-sm focus:outline-none focus:border-[#8000FF] transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8000FF] via-[#D000FF] to-[#FF8A45] text-white font-bold text-sm shadow-[0_0_25px_rgba(128,0,255,0.4)] hover:shadow-[0_0_35px_rgba(128,0,255,0.7)] transition-shadow duration-300 disabled:opacity-60 cursor-pointer"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </motion.button>

          <div className="pt-2 text-center text-xs text-[#A1A1AA]">
            Default credentials: <code className="text-white bg-[#050505] px-1.5 py-0.5 rounded">admin@adplussmedia.com</code> / <code className="text-white bg-[#050505] px-1.5 py-0.5 rounded">Admin@2026</code>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
