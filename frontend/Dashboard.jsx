import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const username = localStorage.getItem('username') || 'User'
  
  // State for real-time data
  const [stats, setStats] = useState({
    activePartnerships: 2,
    impactScore: 85,
    recentActivity: 5,
    proposalsGenerated: 5,
    totalOrganizations: 2
  })
  
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New partner match found!', type: 'success', time: '5 min ago' },
    { id: 2, message: 'Proposal generated for TechCorp', type: 'info', time: '1 hour ago' },
    { id: 3, message: 'Impact metrics updated', type: 'success', time: '3 hours ago' }
  ])
  
  const [recentPartnerships, setRecentPartnerships] = useState([
    { id: 1, partner: 'TechCorp CSR Initiative', status: 'Active', progress: 65, date: '2026-07-01' },
    { id: 2, partner: 'Education First NGO', status: 'Pending', progress: 30, date: '2026-07-08' }
  ])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('username')
    navigate('/login')
  }

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        recentActivity: prev.recentActivity + Math.floor(Math.random() * 2)
      }))
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const modules = [
    { 
      title: 'Organization Profile', 
      desc: 'Manage your organization details', 
      path: '/profile', 
      badge: 'OP', 
      color: 'bg-blue-500',
      icon: '🏢'
    },
    { 
      title: 'AI Partner Matching', 
      desc: 'Find compatible partners using AI', 
      path: '/ai-matching', 
      badge: 'AI', 
      color: 'bg-purple-500',
      icon: '🤖'
    },
    { 
      title: 'Proposal Generator', 
      desc: 'Draft proposals with AI', 
      path: '/proposal', 
      badge: 'PG', 
      color: 'bg-green-500',
      icon: ''
    },
    { 
      title: 'Impact Analytics', 
      desc: 'Track social impact metrics', 
      path: '/impact', 
      badge: 'IA', 
      color: 'bg-orange-500',
      icon: ''
    },
    { 
      title: 'Results & Feedback', 
      desc: 'View partnership history', 
      path: '/results', 
      badge: 'RF', 
      color: 'bg-pink-500',
      icon: ''
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header with Notifications */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">{username}</span>
            </h1>
            <p className="text-gray-600">Your AI-powered partnership command center</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-3 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <span className="text-2xl">🔔</span>
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>
            <button 
              onClick={handleLogout} 
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-xl hover:shadow-lg transition font-medium"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards with Animations */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-blue-500 hover:shadow-lg transition transform hover:scale-105">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Partnerships</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.activePartnerships}</p>
                <p className="text-sm text-green-500 mt-1">↑ 12% from last month</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-xl">
                <span className="text-2xl">🤝</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-purple-500 hover:shadow-lg transition transform hover:scale-105">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Impact Score</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.impactScore}</p>
                  <p className="text-lg text-gray-400">/100</p>
                </div>
                <p className="text-sm text-green-500 mt-1">↑ 5% improvement</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-xl">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-green-500 hover:shadow-lg transition transform hover:scale-105">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recent Activity</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.recentActivity}</p>
                <p className="text-sm text-gray-500 mt-1">This week</p>
              </div>
              <div className="bg-green-100 p-3 rounded-xl">
                <span className="text-2xl">⚡</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-orange-500 hover:shadow-lg transition transform hover:scale-105">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Proposals</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.proposalsGenerated}</p>
                <p className="text-sm text-gray-500 mt-1">Generated</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-xl">
                <span className="text-2xl"></span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">Q</span>
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {modules.map((mod, index) => (
                <Link 
                  key={index} 
                  to={mod.path}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:scale-105"
                >
                  <div className={`w-12 h-12 rounded-xl ${mod.color} text-white flex items-center justify-center font-bold text-lg mb-3 group-hover:scale-110 transition-transform`}>
                    {mod.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-1 group-hover:text-purple-600 transition">
                    {mod.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {mod.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Notifications Panel */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔔</span>
              Recent Activity
            </h3>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-3 bg-gray-50 rounded-xl border-l-4 border-purple-500 hover:shadow-md transition">
                  <p className="text-sm font-medium text-gray-800">{notif.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Partnerships Table */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl"></span>
            Active Partnerships
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-600">Partner Organization</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-600">Progress</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-600">Start Date</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentPartnerships.map((partnership) => (
                  <tr key={partnership.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-4">
                      <p className="font-semibold text-gray-800">{partnership.partner}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        partnership.status === 'Active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {partnership.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${partnership.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{partnership.progress}%</p>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{partnership.date}</td>
                    <td className="py-4 px-4">
                      <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                        View Details →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Impact Visualization */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white">
            <h4 className="text-sm font-medium opacity-90 mb-2">Lives Impacted</h4>
            <p className="text-4xl font-bold mb-2">3,247</p>
            <p className="text-sm opacity-75">Target: 5,000</p>
            <div className="mt-3 bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white">
            <h4 className="text-sm font-medium opacity-90 mb-2">Funds Raised</h4>
            <p className="text-4xl font-bold mb-2">₹32.5L</p>
            <p className="text-sm opacity-75">Target: ₹50L</p>
            <div className="mt-3 bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white">
            <h4 className="text-sm font-medium opacity-90 mb-2">Projects Completed</h4>
            <p className="text-4xl font-bold mb-2">12</p>
            <p className="text-sm opacity-75">Target: 15</p>
            <div className="mt-3 bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}