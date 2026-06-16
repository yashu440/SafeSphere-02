import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-navy-900 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-navy-700/30 via-navy-600/20 to-gold-700/20 blur-3xl animate-gradient"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-navy-800/30 via-navy-700/20 to-gold-600/20 blur-3xl animate-gradient"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 border-b border-gold-500/10 backdrop-blur-xl bg-navy-900/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg group-hover:shadow-gold-500/50 transition-all">
                <i className="fas fa-shield-alt text-navy-900 text-lg"></i>
              </div>
              <span className="text-xl font-display font-bold bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
                SafeSphere
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gold-300/70 hover:text-gold-300 transition text-sm font-medium">Features</a>
              <a href="#how-it-works" className="text-gold-300/70 hover:text-gold-300 transition text-sm font-medium">How It Works</a>
              <a href="#about" className="text-gold-300/70 hover:text-gold-300 transition text-sm font-medium">About</a>
            </div>

            <div className="flex items-center space-x-4">
              {currentUser ? (
                <Link
                  to="/dashboard"
                  className="group px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-700 text-navy-900 font-semibold shadow-lg hover:shadow-gold-500/50 transition-all btn-modern btn-shine relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Dashboard
                    <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                  </span>
                </Link>
              ) : (
                <>
                  <Link to="/seed" className="text-gold-300/70 hover:text-gold-300 px-4 py-2 text-sm font-medium transition hidden lg:block">
                    🌱 Seed
                  </Link>
                  <Link to="/login" className="text-gold-300/70 hover:text-gold-300 px-4 py-2 text-sm font-medium transition hover:underline decoration-2 decoration-gold-500 underline-offset-4">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="group px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-700 text-navy-900 font-semibold shadow-lg hover:shadow-gold-500/50 transition-all btn-modern relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started
                      <i className="fas fa-sparkles group-hover:rotate-12 transition-transform"></i>
                    </span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
            <span className="text-sm text-gold-300">Next-Gen Community Safety Platform</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 leading-tight">
            <span className="text-gold-300">Your Community,</span>
            <br />
            <span className="gradient-text">Protected & Connected</span>
          </h1>
          
          <p className="text-xl text-gold-200/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Real-time emergency alerts, instant help coordination, and seamless communication.
            <br />All in one powerful platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link
              to="/register"
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-700 text-navy-900 font-bold text-lg shadow-2xl hover:shadow-gold-500/50 transition-all transform hover:scale-105 btn-modern btn-shine relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <i className="fas fa-rocket icon-rotate"></i>
                Get Started Free
              </span>
            </Link>
            <a
              href="#features"
              className="group px-8 py-4 rounded-xl bg-navy-800/60 backdrop-blur-sm text-gold-300 font-bold text-lg border-2 border-gold-500/20 hover:bg-navy-800 hover:border-gold-500/40 transition-all btn-glass btn-slide relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Learn More
                <i className="fas fa-arrow-down group-hover:translate-y-1 transition-transform"></i>
              </span>
            </a>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: 'fa-bell', title: 'Emergency SOS', desc: 'One-tap alerts to security & emergency services', color: 'from-red-500 to-orange-500' },
              { icon: 'fa-comments', title: 'Help Board', desc: 'Community assistance & support requests', color: 'from-gold-400 to-gold-600' },
              { icon: 'fa-robot', title: 'AI Assistant', desc: 'Instant answers to your questions 24/7', color: 'from-gold-500 to-gold-700' }
            ].map((feature, idx) => (
              <div key={idx} className="group relative animate-scale-in" style={{animationDelay: `${idx * 0.1}s`}}>
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" style={{background: `linear-gradient(to right, ${feature.color})`}}></div>
                <div className="relative bg-navy-800/60 backdrop-blur-sm border border-gold-500/10 rounded-2xl p-8 hover:bg-navy-800/80 hover:border-gold-500/30 transition-all duration-300 card-hover shadow-expand">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`fas ${feature.icon} text-white text-2xl group-hover:rotate-12 transition-transform duration-300`}></i>
                  </div>
                  <h3 className="text-gold-300 font-bold text-xl mb-2 group-hover:text-shimmer transition-colors">{feature.title}</h3>
                  <p className="text-gold-200/70 text-sm leading-relaxed">{feature.desc}</p>
                  <div className="mt-4 flex items-center text-gold-300 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span>Explore</span>
                    <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform duration-300"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-400">Powerful features for modern apartment living</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fa-lock', title: 'Secure Authentication', desc: 'Enterprise-grade security with Firebase' },
              { icon: 'fa-address-book', title: 'Contact Directory', desc: 'Instant access to verified contacts' },
              { icon: 'fa-bolt', title: 'Real-time Updates', desc: 'Live notifications for emergencies' },
              { icon: 'fa-message', title: 'Community Chat', desc: 'Connect with neighbors instantly' },
              { icon: 'fa-chart-line', title: 'Admin Dashboard', desc: 'Comprehensive monitoring tools' },
              { icon: 'fa-mobile', title: 'Cross-Platform', desc: 'Access from any device' }
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 card-hover shadow-expand cursor-pointer animate-pop"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <i className={`fas ${feature.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-indigo-300 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                <div className="mt-3 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-800/80 via-navy-700/80 to-gold-900/30 border border-gold-500/20 p-12 text-center backdrop-blur-sm shadow-2xl card-hover">
            <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 to-gold-700/5 animate-gradient"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-shimmer">
                Ready to Make Your Community Safer?
              </h2>
              <p className="text-xl text-gold-200/80 mb-8">
                Join thousands of residents already using SafeSphere
              </p>
              <Link
                to="/register"
                className="group inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-700 text-navy-900 font-bold text-lg shadow-2xl hover:shadow-gold-500/50 transition-all transform hover:scale-105 btn-modern btn-neon"
              >
                <i className="fas fa-rocket icon-rotate"></i>
                <span>Start Free Today</span>
                <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gold-500/10 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gold-300/50 text-sm">
          <p>&copy; 2024 SafeSphere. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
