import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EyeIcon } from 'lucide-react';
export function PolicyLogin() {
  const { policyLogin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (policyLogin(username, password)) {
      navigate('/policy/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };
  return (
    <div className="min-h-screen bg-warmWhite flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-purple/10 p-4 rounded-full">
            <EyeIcon size={40} className="text-purple" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-[#2D3748] mb-2">
          Policy Maker Login
        </h1>
        <p className="text-center text-gray-500 text-sm mb-8">
          Read-only access to grievance insights
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-purple focus:ring-purple focus:outline-none"
              placeholder="Enter username" />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 focus:border-purple focus:ring-purple focus:outline-none"
              placeholder="Enter password" />
            
          </div>

          {error && <p className="text-crimson text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 bg-purple text-white rounded-xl font-bold shadow-md hover:bg-purple/90 transition-colors">
            
            Login
          </button>
        </form>
      </div>
    </div>);

}