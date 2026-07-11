import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Bot, Target, TrendingUp, Building2, MapPin, CheckCircle, Sparkles } from 'lucide-react'

export default function AIMatching() {
  const [orgId, setOrgId] = useState('')
  const [loading, setLoading] = useState(false)
  const [matches, setMatches] = useState(null)
  const [error, setError] = useState('')

  const handleFindPartners = async () => {
    if (!orgId) {
      setError('Please enter an organization ID')
      return
    }

    setLoading(true)
    setError('')
    setMatches(null)

    try {
      const response = await fetch('http://localhost:8000/api/partnerships/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          organization_id: parseInt(orgId),
          preferences: {}
        })
      })

      if (response.ok) {
        const data = await response.json()
        setMatches(data)
      } else {
        const errorData = await response.json()
        setError(errorData.detail || 'Failed to find partners')
      }
    } catch (err) {
      console.error('Error:', err)
      setError('Failed to connect to backend. Make sure backend is running.')
    } finally {
      setLoading(false)
    }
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
            <Bot className="text-purple-400" size={32} />
            AI Partner Matching
          </h1>
          <p className="text-gray-400">
            Find compatible partners using our advanced AI-powered matching algorithm
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Organization ID
              </label>
              <input
                type="number"
                value={orgId}
                onChange={(e) => setOrgId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleFindPartners()}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                placeholder="Enter organization ID (e.g., 1, 2)"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleFindPartners}
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-medium rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/25 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search size={20} />
                    Find Partners
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {matches && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Organization Info */}
            <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-2">
                {matches.organization?.name}
              </h2>
              <p className="text-gray-400 text-sm">
                {matches.organization?.org_type} • {matches.organization?.location}
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-300">
                <Target size={16} className="text-purple-400" />
                <span>{matches.organization?.focus_areas}</span>
              </div>
            </div>

            {/* Match Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                  <Building2 size={16} />
                  Total Organizations
                </div>
                <p className="text-2xl font-bold text-white">{matches.total_matches || 0}</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                  <TrendingUp size={16} />
                  Best Match Score
                </div>
                <p className="text-2xl font-bold text-emerald-400">
                  {matches.matches?.[0]?.match_score || 0}%
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                  <Sparkles size={16} />
                  AI Algorithm
                </div>
                <p className="text-sm font-medium text-white">Multi-Factor Analysis</p>
              </div>
            </div>

            {/* Match Cards */}
            <h3 className="text-xl font-bold text-white mb-4">Recommended Partners</h3>
            <div className="grid grid-cols-1 gap-4">
              {matches.matches?.map((match, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <Building2 size={24} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">
                          {match.partner_name}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <MapPin size={14} />
                          {match.partner_location || 'Location not specified'}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {match.shared_focus_areas?.map((area, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg text-xs"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                        {match.match_score}%
                      </div>
                      <div className="text-xs text-gray-400 mt-1">Match Score</div>
                    </div>
                  </div>

                  {/* Compatibility Reasons */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <h5 className="text-sm font-medium text-gray-300 mb-2">
                      Why this is a good match:
                    </h5>
                    <ul className="space-y-1">
                      {match.compatibility_reasons?.map((reason, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                          <CheckCircle size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4 flex gap-3">
                    <button className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-sm font-medium transition">
                      View Profile
                    </button>
                    <button className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg text-sm font-medium transition">
                      Send Connection Request
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {(!matches.matches || matches.matches.length === 0) && (
              <div className="text-center py-12">
                <Bot size={64} className="text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No compatible partners found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Try adding more organizations to the database
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Empty State */}
        {!matches && !loading && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bot size={48} className="text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Ready to Find Partners?
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Enter an organization ID above and let our AI analyze compatibility to find your perfect partnership matches.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}