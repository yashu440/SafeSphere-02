import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
      
      if (userDoc.exists() && userDoc.data().role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Invalid email or password');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 w-full max-w-md animate-scale-in">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center mb-8 space-x-3 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/50 transition-all group-hover:scale-110">
            <i className="fas fa-shield-alt text-white text-xl"></i>
          </div>
          <span className="text-2xl font-display font-bold gradient-text">SafeSphere</span>
        </Link>

        {/* Login Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-white/20 transition-all">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400">Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-slide-up">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <i className="fas fa-envelope mr-2 text-indigo-400"></i>Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all hover:border-white/20"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <i className="fas fa-lock mr-2 text-indigo-400"></i>Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all hover:border-white/20"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-sm flex items-center animate-scale-in">
                <i className="fas fa-exclamation-circle mr-2"></i>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg hover:shadow-glow hover:shadow-indigo-500/50 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none btn-press animate-slide-up"
              style={{animationDelay: '0.2s'}}
            >
              {loading ? (
                <><i className="fas fa-spinner fa-spin mr-2"></i>Logging in...</>
              ) : (
                <><i className="fas fa-sign-in-alt mr-2"></i>Login</>
              )}
            </button>
          </form>

          <div className="mt-6 text-center animate-fade-in" style={{animationDelay: '0.3s'}}>
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors hover:underline">
                Register here
              </Link>
            </p>
          </div>

          {/* Quick Login Hints */}
          <div className="mt-6 pt-6 border-t border-white/10 animate-fade-in" style={{animationDelay: '0.4s'}}>
            <p className="text-xs text-gray-500 text-center mb-3 flex items-center justify-center gap-2">
              <i className="fas fa-info-circle"></i>
              Quick Test Accounts
            </p>
            <div className="space-y-2 text-xs">
              <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group">
                <p className="text-gray-400 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="fas fa-user-shield text-purple-400"></i>
                    <span>Admin</span>
                  </span>
                  <span className="text-indigo-400 font-mono text-[10px] group-hover:text-indigo-300 transition-colors">admin@safesphere.com</span>
                </p>
              </div>
              <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group">
                <p className="text-gray-400 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="fas fa-user text-blue-400"></i>
                    <span>User</span>
                  </span>
                  <span className="text-indigo-400 font-mono text-[10px] group-hover:text-indigo-300 transition-colors">john.doe@example.com</span>
                </p>
              </div>
              <p className="text-gray-500 text-center pt-2 flex items-center justify-center gap-2">
                <i className="fas fa-key text-gray-600"></i>
                Password: <span className="text-gray-400 font-mono">password123</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center animate-fade-in" style={{animationDelay: '0.5s'}}>
          <Link to="/" className="text-gray-500 hover:text-gray-300 text-sm transition-colors inline-flex items-center gap-2 hover:gap-3">
            <i className="fas fa-arrow-left transition-all"></i>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
