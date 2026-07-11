import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, FileText, Target, ArrowUpRight } from 'lucide-react'

const stats = [
  { title: 'Active Partnerships', value: '12', change: '+12%', icon: Users, color: 'from-purple-500 to-indigo-500' },
  { title: 'Proposals Generated', value: '48', change: '+8%', icon: FileText, color: 'from-blue-500 to-cyan-500' },
  { title: 'Impact Score', value: '92%', change: '+5%', icon: Target, color: 'from-pink-500 to-rose-500' },
  { title: 'Monthly Growth', value: '24%', change: '+18%', icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
]

const chartData = [
  { name: 'Jan', partnerships: 4, proposals: 10 },
  { name: 'Feb', partnerships: 6, proposals: 15 },
  { name: 'Mar', partnerships: 8, proposals: 22 },
  { name: 'Apr', partnerships: 12, proposals: 35 },
  { name: 'May', partnerships: 10, proposals: 40 },
  { name: 'Jun', partnerships: 15, proposals: 48 },
]

const pieData = [
  { name: 'NGO', value: 45 },
  { name: 'CSR', value: 30 },
  { name: 'Govt', value: 15 },
  { name: 'Donor', value: 10 },
]
const COLORS = ['#8B5CF6', '#3B82F6', '#EC4899', '#10B981']

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Renuka</span> 👋</h1>
          <p className="text-gray-400 mt-1">Here's what's happening with your partnerships today.</p>
        </div>
        <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium text-sm hover:opacity-90 transition shadow-lg shadow-purple-500/20 text-white">
          + New Partnership
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl hover:border-purple-500/30 transition-all duration-300 group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg">
                {stat.change} <ArrowUpRight size={12} />
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium">{stat.title}</h3>
            <p className="text-3xl font-bold mt-1 text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-white">Partnership Growth</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm outline-none text-white">
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPartnerships" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProposals" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="partnerships" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorPartnerships)" />
                <Area type="monotone" dataKey="proposals" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorProposals)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6 text-white">Org Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-gray-400">{entry.name}</span>
                </div>
                <span className="font-medium text-white">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-4 text-white">Recent AI Matches</h3>
          <div className="space-y-4">
            {[
              { name: 'TechCorp CSR', score: '94%', type: 'CSR' },
              { name: 'Green Earth NGO', score: '88%', type: 'NGO' },
              { name: 'EduFirst Foundation', score: '76%', type: 'NGO' },
            ].map((match, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center border border-purple-500/20">
                    <span className="text-sm font-bold text-white">{match.type}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-white">{match.name}</p>
                    <p className="text-xs text-gray-500">Matched 2 hours ago</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">{match.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-4 text-white">Upcoming Meetings</h3>
          <div className="space-y-4">
            {[
              { title: 'Partnership Review', time: 'Today, 2:00 PM', color: 'bg-purple-500' },
              { title: 'AI Proposal Draft', time: 'Tomorrow, 10:00 AM', color: 'bg-blue-500' },
              { title: 'Impact Analysis', time: 'Jul 15, 11:30 AM', color: 'bg-pink-500' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                <div className={`w-1 h-12 rounded-full ${event.color}`}></div>
                <div>
                  <p className="font-medium text-sm text-white">{event.title}</p>
                  <p className="text-xs text-gray-500">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}