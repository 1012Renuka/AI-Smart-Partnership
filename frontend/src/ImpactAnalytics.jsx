import { motion } from 'framer-motion'
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts'
import { 
  TrendingUp, Users, DollarSign, Clock, Target, 
  Award, Activity, Globe, Download, Calendar 
} from 'lucide-react'

const monthlyData = [
  { month: 'Jan', beneficiaries: 1200, funds: 12000, projects: 2 },
  { month: 'Feb', beneficiaries: 1800, funds: 18000, projects: 3 },
  { month: 'Mar', beneficiaries: 2400, funds: 25000, projects: 4 },
  { month: 'Apr', beneficiaries: 3200, funds: 32000, projects: 5 },
  { month: 'May', beneficiaries: 4100, funds: 41000, projects: 7 },
  { month: 'Jun', beneficiaries: 5200, funds: 52000, projects: 9 },
]

const sectorData = [
  { name: 'Education', value: 35, color: '#8B5CF6' },
  { name: 'Environment', value: 30, color: '#3B82F6' },
  { name: 'Healthcare', value: 20, color: '#EC4899' },
  { name: 'Women Empowerment', value: 15, color: '#10B981' },
]

const regionalData = [
  { region: 'North', impact: 4500, color: '#8B5CF6' },
  { region: 'South', impact: 5200, color: '#3B82F6' },
  { region: 'East', impact: 3100, color: '#EC4899' },
  { region: 'West', impact: 2800, color: '#10B981' },
]

export default function ImpactAnalytics() {
  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <Activity className="text-purple-400" size={32} />
              Impact Analytics
            </h1>
            <p className="text-gray-400">
              Track and visualize your social impact metrics and growth
            </p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/25 flex items-center gap-2">
            <Download size={20} />
            Download Report
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                <Users size={24} className="text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                +12%
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">Lives Impacted</h3>
            <p className="text-3xl font-bold text-white">15,420</p>
            <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" style={{ width: '77%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Target: 20,000</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500">
                <DollarSign size={24} className="text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                +18%
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">Funds Raised</h3>
            <p className="text-3xl font-bold text-white">₹85,000</p>
            <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Target: ₹1,00,000</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                <Clock size={24} className="text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                +8%
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">Volunteer Hours</h3>
            <p className="text-3xl font-bold text-white">3,200</p>
            <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '64%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Target: 5,000</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-500">
                <Target size={24} className="text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                +15%
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">Projects Completed</h3>
            <p className="text-3xl font-bold text-white">12</p>
            <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{ width: '80%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Target: 15</p>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Growth Chart */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-purple-400" />
                Monthly Growth
              </h3>
              <select className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="colorBeneficiaries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="beneficiaries" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorBeneficiaries)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sector Distribution */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Globe size={20} className="text-purple-400" />
                Impact by Sector
              </h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={sectorData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={60} 
                    outerRadius={100} 
                    paddingAngle={5} 
                    dataKey="value"
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {sectorData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-400">{item.name}</span>
                  <span className="text-white font-medium ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional Impact */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award size={20} className="text-purple-400" />
              Regional Impact Distribution
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {regionalData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-400 text-sm">{item.region}</span>
                </div>
                <p className="text-2xl font-bold text-white">{item.impact.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">Lives Impacted</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Calendar size={20} className="text-purple-400" />
              <h4 className="font-bold text-white">Active Partnerships</h4>
            </div>
            <p className="text-3xl font-bold text-white mb-2">8</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-emerald-400">↑ 3 new</span>
              <span className="text-gray-400">this quarter</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Award size={20} className="text-emerald-400" />
              <h4 className="font-bold text-white">Success Rate</h4>
            </div>
            <p className="text-3xl font-bold text-white mb-2">92%</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-emerald-400">↑ 5%</span>
              <span className="text-gray-400">from last year</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Target size={20} className="text-orange-400" />
              <h4 className="font-bold text-white">Avg. Project Duration</h4>
            </div>
            <p className="text-3xl font-bold text-white mb-2">6.5 months</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">On track</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}