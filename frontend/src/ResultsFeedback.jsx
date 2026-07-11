import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Star, TrendingUp, Calendar, Building2, ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react'

export default function ResultsFeedback() {
  const [feedbacks] = useState([
    {
      id: 1,
      partner: 'TechCorp CSR Initiative',
      date: '2026-06-15',
      status: 'Active',
      rating: 5,
      feedback: 'Excellent collaboration. The AI matching process was seamless and we found the perfect partner for our environmental initiatives.',
      sentiment: 'positive',
      impact: 'High'
    },
    {
      id: 2,
      partner: 'Education First NGO',
      date: '2026-05-10',
      status: 'Completed',
      rating: 4,
      feedback: 'Very smooth process. The proposal generator saved us weeks of work. Partnership delivered expected outcomes.',
      sentiment: 'positive',
      impact: 'Medium'
    },
    {
      id: 3,
      partner: 'Green Earth Foundation',
      date: '2026-04-02',
      status: 'Pending',
      rating: 0,
      feedback: 'Awaiting response from partner organization. Initial proposal looks promising.',
      sentiment: 'neutral',
      impact: 'TBD'
    },
    {
      id: 4,
      partner: 'Healthcare Alliance',
      date: '2026-03-20',
      status: 'Completed',
      rating: 5,
      feedback: 'Outstanding partnership! The AI-powered matching identified perfect alignment in our healthcare access goals.',
      sentiment: 'positive',
      impact: 'High'
    }
  ])

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      case 'Completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'Pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getSentimentIcon = (sentiment) => {
    if (sentiment === 'positive') return <ThumbsUp size={16} className="text-emerald-400" />
    if (sentiment === 'negative') return <ThumbsDown size={16} className="text-red-400" />
    return <AlertCircle size={16} className="text-yellow-400" />
  }

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <MessageSquare className="text-purple-400" size={32} />
            Results & Feedback
          </h1>
          <p className="text-gray-400">
            View partnership history, performance reviews, and feedback
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <TrendingUp size={16} />
              Total Partnerships
            </div>
            <p className="text-2xl font-bold text-white">12</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
              Active
            </div>
            <p className="text-2xl font-bold text-emerald-400">3</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              Completed
            </div>
            <p className="text-2xl font-bold text-blue-400">8</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <Star size={16} />
              Avg Rating
            </div>
            <p className="text-2xl font-bold text-yellow-400">4.6/5</p>
          </div>
        </div>

        {/* Feedback Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300">
                    Partner Organization
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300">
                    Date
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300">
                    Rating
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300">
                    Feedback
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {feedbacks.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="hover:bg-white/5 transition"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                          <Building2 size={20} className="text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{item.partner}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {getSentimentIcon(item.sentiment)}
                            <span className="text-xs text-gray-400 capitalize">{item.sentiment}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <Calendar size={14} />
                        {item.date}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {item.rating > 0 ? renderStars(item.rating) : <span className="text-gray-600 text-sm">-</span>}
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-300 text-sm max-w-md">{item.feedback}</p>
                      <div className="mt-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.impact === 'High' ? 'bg-emerald-500/20 text-emerald-400' :
                          item.impact === 'Medium' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          Impact: {item.impact}
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {feedbacks.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare size={64} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No feedback records yet</p>
              <p className="text-gray-500 text-sm mt-2">Start partnerships to collect feedback</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}