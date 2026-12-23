import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2Icon } from 'lucide-react';
export function EntityLogin() {
  const { entityLogin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (entityLogin(username, password)) {
      navigate('/entity/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };
  return (
    <div className="min-h-screen bg-warmWhite flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-[#3730A3]/10 p-4 rounded-full">
            <Building2Icon size={40} className="text-[#3730A3]" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-[#3730A3] mb-2">
          Entity Portal
        </h1>
        <p className="text-center text-gray-500 text-sm mb-8">
          For NGOs, Embassies & Ministry of Labour
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#3730A3] focus:ring-[#3730A3] focus:outline-none"
              placeholder="Enter username" />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#3730A3] focus:ring-[#3730A3] focus:outline-none"
              placeholder="Enter password" />
            
          </div>

          {error && <p className="text-crimson text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 bg-[#3730A3] text-white rounded-xl font-bold shadow-md hover:bg-[#3730A3]/90 transition-colors">
            
            Login
          </button>
        </form>
      </div>
    </div>);

}