import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="bg-white">
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-primary">SmartPartnership AI</h1>
        <Link to="/login" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition">Login</Link>
      </nav>
      <header className="text-center py-20 px-4">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6">AI-Powered Partnerships for Social Impact</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Connect NGOs, CSR Companies, Government Organizations, and Donors seamlessly using our advanced Multi-Agent AI system.
        </p>
        <Link to="/login" className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-600 transition">Get Started</Link>
      </header>
      <section className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 py-16">
        <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">🤖 AI Matching</h3>
          <p className="text-gray-600">Our CrewAI agents analyze your profile to find the most compatible partners.</p>
        </div>
        <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">📝 Auto Proposals</h3>
          <p className="text-gray-600">Generate professional partnership proposals in seconds with AI.</p>
        </div>
        <div className="p-6 bg-gray-50 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">📊 Impact Analytics</h3>
          <p className="text-gray-600">Track and evaluate the real-world social impact of your collaborations.</p>
        </div>
      </section>
    </div>
  )
}