import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials, logout } from '../redux/authSlice';
import { getMe } from '../services/api';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const token = localStorage.getItem('token');
  const [checking, setChecking] = useState(!isAuthenticated && Boolean(token));

  useEffect(() => {
    if (!isAuthenticated && token) {
      getMe()
        .then(({ data }) => dispatch(setCredentials({ user: data, token })))
        .catch(() => {
          localStorage.removeItem('token');
          dispatch(logout());
        })
        .finally(() => setChecking(false));
    }
  }, [isAuthenticated, token, dispatch]);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-[#A1A1AA] text-sm">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated && !token) return <Navigate to="/admin/login" replace />;
  return children;
}
