import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('username', username)
    navigate('/dashboard')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f0f23]">
      <div className="bg-slate-800/50 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-purple-500/20 w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6">Sign In</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-slate-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500" 
              required 
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 px-4 rounded-lg transition font-medium shadow-lg">
            Login
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">Use any username and password for this demo.</p>
      </div>
    </div>
  )
}