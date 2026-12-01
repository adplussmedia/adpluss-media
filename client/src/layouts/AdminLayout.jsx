import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';
import { adminLogout } from '../services/api';
import {
  LayoutDashboard, Users, UserCheck, Settings, Briefcase,
  FileText, Image, Package, MessageSquareQuote, LogOut, Menu, X, ExternalLink
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/leads', label: 'Leads', icon: Users },
  { to: '/admin/clients', label: 'Clients', icon: UserCheck },
  { to: '/admin/services', label: 'Services', icon: Briefcase },
  { to: '/admin/packages', label: 'Packages', icon: Package },
  { to: '/admin/portfolio', label: 'Portfolio', icon: Image },
  { to: '/admin/blog', label: 'Blog', icon: FileText },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    try { await adminLogout(); } catch {}
    dispatch(logout());
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-[#101014] border-r border-[#292929] flex flex-col transition-all duration-300 shrink-0`}>
        <div className="p-4 border-b border-[#292929] flex items-center justify-between">
          {sidebarOpen ? (
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo-nobg.png" alt="AdPluss Media" className="w-8 h-8 object-contain" />
              <span className="text-base font-bold bg-gradient-to-r from-white via-white to-[#D000FF] bg-clip-text text-transparent">
                AdPluss Admin
              </span>
            </Link>
          ) : (
            <img src="/logo-nobg.png" alt="AdPluss Media" className="w-8 h-8 mx-auto object-contain" />
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-[#A1A1AA] hover:text-white">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#8000FF]/20 text-[#8000FF] border border-[#8000FF]/30'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-[#292929] space-y-1">
          {sidebarOpen && user && (
            <div className="px-3 py-2 text-xs text-[#A1A1AA] truncate">
              <div className="text-white font-medium truncate">{user.name}</div>
              <div className="truncate">{user.role}</div>
            </div>
          )}
          <Link to="/" target="_blank" className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-all">
            <ExternalLink size={16} className="shrink-0" />
            {sidebarOpen && <span className="text-xs font-medium">View Website</span>}
          </Link>
          <button onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-[#A1A1AA] hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer">
            <LogOut size={18} className="shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
