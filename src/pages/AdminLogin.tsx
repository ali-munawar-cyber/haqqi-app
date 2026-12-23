import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Lock } from 'lucide-react';
export function AdminLogin() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };
  return (
    <div className="min-h-screen bg-warmWhite flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-teal/10 p-4 rounded-full">
            <Lock size={40} className="text-teal" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-teal mb-8">
          {t('adminLogin')}
        </h1>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('username')}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-teal focus:ring-teal" />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('password')}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-teal focus:ring-teal" />
            
          </div>

          {error && <p className="text-crimson text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 bg-teal text-white rounded-xl font-bold shadow-md hover:bg-teal/90">
            
            {t('login')}
          </button>
        </form>
      </div>
    </div>);

}