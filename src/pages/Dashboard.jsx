import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot, doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import EmergencyButton from '../components/EmergencyButton';
import Chatbot from '../components/Chatbot';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [recentPosts, setRecentPosts] = useState([]);
  const [myPosts, setMyPosts] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const checkRole = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        console.log('Checking role for user:', currentUser.uid);
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          console.log('User data:', userData);
          console.log('User role:', userData.role);
          
          if (userData.role === 'admin') {
            console.log('Admin detected, redirecting to /admin');
            setIsAdmin(true);
            navigate('/admin', { replace: true });
            return;
          }
        } else {
          console.log('User document does not exist in Firestore');
        }
      } catch (error) {
        console.error('Error checking role:', error);
      }
      
      setLoading(false);
    };
    
    checkRole();
  }, [currentUser, navigate]);

  useEffect(() => {
    const postsQuery = query(collection(db, 'helpPosts'), orderBy('createdAt', 'desc'), limit(5));
    const unsubPosts = onSnapshot(postsQuery, (snapshot) => {
      setRecentPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const myPostsQuery = query(collection(db, 'helpPosts'), orderBy('createdAt', 'desc'));
    const unsubMyPosts = onSnapshot(myPostsQuery, (snapshot) => {
      const posts = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(post => post.userId === currentUser?.uid);
      setMyPosts(posts.slice(0, 3));
    });

    return () => {
      unsubPosts();
      unsubMyPosts();
    };
  }, [currentUser]);

  if (loading || isAdmin) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 shadow-soft-lg hover:shadow-glow transition-all duration-300 animate-slide-up">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm animate-float">
              <i className="fas fa-home text-white text-3xl"></i>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-2">
                Welcome Back! <span className="animate-bounce">👋</span>
              </h1>
              <p className="text-blue-50">Your safe community dashboard</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="animate-bounce">🚀</span> Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/helpboard"
              className="bg-white rounded-xl p-6 hover:shadow-soft-lg transition-all duration-300 border border-slate-200 group card-hover transform hover:-translate-y-1 animate-scale-in"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md group-hover:shadow-glow">
                <i className="fas fa-comments text-white text-2xl"></i>
              </div>
              <h3 className="text-slate-800 font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">Help Board</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Post or browse community help requests</p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Explore</span>
                <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </Link>

            <Link
              to="/directory"
              className="bg-white rounded-xl p-6 hover:shadow-soft-lg transition-all duration-300 border border-slate-200 group card-hover transform hover:-translate-y-1 animate-scale-in"
              style={{animationDelay: '0.1s'}}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md group-hover:shadow-glow">
                <i className="fas fa-address-book text-white text-2xl"></i>
              </div>
              <h3 className="text-slate-800 font-bold text-lg mb-2 group-hover:text-green-600 transition-colors">Directory</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Find emergency contacts and services</p>
              <div className="mt-4 flex items-center text-green-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Browse</span>
                <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </Link>

            <button
              onClick={() => setShowChatbot(true)}
              className="bg-white rounded-xl p-6 hover:shadow-soft-lg transition-all duration-300 border border-slate-200 group text-left card-hover transform hover:-translate-y-1 animate-scale-in"
              style={{animationDelay: '0.2s'}}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md group-hover:shadow-glow">
                <i className="fas fa-robot text-white text-2xl"></i>
              </div>
              <h3 className="text-slate-800 font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">AI Assistant</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Get instant help and guidance</p>
              <div className="mt-4 flex items-center text-purple-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Chat now</span>
                <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </button>
          </div>
        </div>

        {/* My Posts */}
        {myPosts.length > 0 && (
          <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="animate-bounce">📝</span> My Help Requests
            </h2>
            <div className="space-y-3">
              {myPosts.map((post, index) => (
                <div 
                  key={post.id} 
                  className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-soft transition-all duration-300 hover:border-blue-300 animate-scale-in"
                  style={{animationDelay: `${0.1 * index}s`}}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-slate-800 font-semibold text-lg hover:text-blue-600 transition-colors">{post.title}</h3>
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium border border-blue-200 badge-pulse">
                      {post.category}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3 leading-relaxed">{post.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <i className="fas fa-clock"></i>
                      <span>{post.createdAt?.toDate().toLocaleDateString()}</span>
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      post.status === 'open' 
                        ? 'bg-green-50 text-green-600 border border-green-200 hover:bg-green-100' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}>
                      <i className={`fas ${post.status === 'open' ? 'fa-circle-dot' : 'fa-check-circle'} mr-1`}></i>
                      {post.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Community Activity */}
        <div className="animate-slide-up" style={{animationDelay: '0.3s'}}>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="animate-bounce">🏘️</span> Community Activity
          </h2>
          <div className="space-y-3">
            {recentPosts.length > 0 ? (
              recentPosts.slice(0, 3).map((post, index) => (
                <div 
                  key={post.id} 
                  className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-soft transition-all duration-300 hover:border-cyan-300 animate-scale-in"
                  style={{animationDelay: `${0.1 * index}s`}}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-slate-800 font-semibold text-lg hover:text-cyan-600 transition-colors">{post.title}</h3>
                    <span className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-600 text-xs font-medium border border-cyan-200 badge-pulse">
                      {post.category}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3 line-clamp-2 leading-relaxed">{post.description}</p>
                  <div className="flex items-center text-xs text-slate-500 gap-1">
                    <i className="fas fa-user"></i>
                    <span>{post.userEmail}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl p-12 text-center border border-slate-200 animate-scale-in">
                <div className="w-20 h-20 mx-auto mb-4 bg-slate-50 rounded-full flex items-center justify-center">
                  <i className="fas fa-inbox text-5xl text-slate-300"></i>
                </div>
                <p className="text-slate-600 text-lg font-medium mb-2">No community activity yet</p>
                <p className="text-slate-500 text-sm mb-4">Be the first to post a help request!</p>
                <Link 
                  to="/helpboard"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all btn-press"
                >
                  <i className="fas fa-plus"></i>
                  <span>Create Post</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Emergency Info Card */}
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl p-6 shadow-soft-lg hover:shadow-glow-lg transition-all duration-300 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm animate-pulse-slow">
              <i className="fas fa-exclamation-triangle text-white text-2xl"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                <span className="animate-bounce">🚨</span> Emergency SOS
              </h3>
              <p className="text-red-50 text-sm mb-4 leading-relaxed">
                In case of emergency, click the red button at the bottom right corner to instantly alert security and emergency services.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white/20 text-white rounded-lg text-sm font-medium backdrop-blur-sm hover:bg-white/30 transition-all cursor-default">
                  🔒 Security
                </span>
                <span className="px-3 py-1.5 bg-white/20 text-white rounded-lg text-sm font-medium backdrop-blur-sm hover:bg-white/30 transition-all cursor-default">
                  🚑 Medical
                </span>
                <span className="px-3 py-1.5 bg-white/20 text-white rounded-lg text-sm font-medium backdrop-blur-sm hover:bg-white/30 transition-all cursor-default">
                  🔥 Fire
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EmergencyButton />
      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
    </Layout>
  );
}
