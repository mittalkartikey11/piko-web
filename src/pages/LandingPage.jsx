import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../store/useThemeStore'
import { ArrowRight, Shield, Sun, Moon, Target, Mic, Code, BarChart3, Layers, Eye, CheckCircle, Star, Sparkles, Zap, Gift, BookOpen, Award } from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useThemeStore()
  const O = '#FF8C42'
  const N = '#1E293B'
  const B = '#4A90E2'
  const P = '#8B7FD9'
  const G = '#10B981'
  const T = '#64748B'
  const L = '#94A3B8'

  return (
    <div className="min-h-screen" style={{ background: '#F5F7FA' }}>
      {/* ─── Sticky Nav ─── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <defs>
                <linearGradient id="peacock" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0D7377"/>
                  <stop offset="50%" stopColor="#14FFEC"/>
                  <stop offset="100%" stopColor="#6C5CE7"/>
                </linearGradient>
              </defs>
              {/* body */}
              <ellipse cx="20" cy="22" rx="8" ry="14" fill="url(#peacock)" opacity="0.9" transform="rotate(10,20,22)"/>
              {/* eye feather */}
              <ellipse cx="20" cy="8" rx="4" ry="6" fill="#FF8C42" opacity="0.8"/>
              <circle cx="20" cy="6" r="2.5" fill="#FF6F3C"/>
              <circle cx="20" cy="6" r="1" fill="#fff" opacity="0.6"/>
              {/* stem */}
              <line x1="20" y1="22" x2="20" y2="38" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="font-bold text-lg" style={{ color: N }}>Piko</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {['Features', 'How It Works', 'Pricing'].map((item) => (
              <span key={item} className="text-sm cursor-pointer transition-colors" style={{ color: T }}
                onMouseEnter={(e) => e.target.style.color = O} onMouseLeave={(e) => e.target.style.color = T}>
                {item}
              </span>
            ))}
            <button onClick={() => navigate('/login')}
              className="text-sm font-medium px-4 py-1.5 rounded-lg border transition-all" style={{ borderColor: O, color: O }}
              onMouseEnter={(e) => { e.target.style.background = O; e.target.style.color = '#fff' }}
              onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = O }}>
              Sign In
            </button>
            <button onClick={() => navigate('/signup')}
              className="text-sm font-medium px-4 py-1.5 rounded-lg text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)' }}
              onMouseEnter={(e) => { e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)' }}
              onMouseLeave={(e) => { e.target.style.boxShadow = 'none' }}>
              Start Free Trial
            </button>
            <button onClick={toggleTheme}
              className="w-8 h-8 rounded-lg flex items-center justify-center border" style={{ borderColor: '#E2E8F0' }}>
              {theme === 'dark' ? <Sun className="w-4 h-4" style={{ color: T }} /> : <Moon className="w-4 h-4" style={{ color: T }} />}
            </button>
          </div>
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggleTheme} className="w-8 h-8 rounded-lg flex items-center justify-center border" style={{ borderColor: '#E2E8F0' }}>
              {theme === 'dark' ? <Sun className="w-4 h-4" style={{ color: T }} /> : <Moon className="w-4 h-4" style={{ color: T }} />}
            </button>
            <div className="flex gap-1">
              <button onClick={() => navigate('/login')} className="text-xs font-medium px-3 py-1.5 rounded-lg border" style={{ borderColor: O, color: O }}>Sign In</button>
              <button onClick={() => navigate('/signup')} className="text-xs font-medium px-3 py-1.5 rounded-lg text-white" style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)' }}>Free Trial</button>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── Admin link ─── */}
      <div className="max-w-6xl mx-auto px-4 pt-3 flex justify-end">
        <button onClick={() => navigate('/admin')}
          className="flex items-center gap-1.5 text-xs font-medium transition-all px-3 py-1.5 rounded-lg hover:bg-white/60"
          style={{ color: L }}
          onMouseEnter={(e) => e.target.style.color = P}
          onMouseLeave={(e) => e.target.style.color = L}>
          <Shield className="w-3 h-3" /> Admin Access
        </button>
      </div>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #F5F7FA 0%, #FFF5ED 100%)' }}>
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-full px-3 py-1 mb-4 border" style={{ borderColor: '#E2E8F0' }}>
                <Star className="w-3.5 h-3.5" style={{ color: O }} />
                <span className="text-xs font-medium" style={{ color: T }}>Trusted by 50,000+ job seekers</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: N }}>
                Ace Your Interview with{' '}
                <span className="inline-block px-4 py-1 rounded-full text-white text-[0.8em] align-middle"
                  style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)' }}>
                  AI-Powered
                </span>{' '}
                Confidence
              </h1>
              <p className="mt-4 text-lg max-w-lg mx-auto md:mx-0" style={{ color: T }}>
                Practice with real-time AI feedback. Master any interview — Technical, Behavioral, or HR with confidence.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
                <button onClick={() => navigate('/signup')}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-xl text-white transition-all duration-200 text-sm"
                  style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)' }}
                  onMouseEnter={(e) => { e.target.style.transform = 'scale(1.03)'; e.target.style.boxShadow = '0 8px 24px rgba(255,140,66,0.3)' }}
                  onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = 'none' }}>
                  Start Free Session <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => navigate('/login')}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 font-medium px-6 py-3 rounded-xl text-sm transition-all duration-200 border"
                  style={{ borderColor: N, color: N }}
                  onMouseEnter={(e) => { e.target.style.background = N; e.target.style.color = '#fff' }}
                  onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = N }}>
                  Sign In
                </button>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 mt-5">
                <div className="flex -space-x-2">
                  {['#FF8C42', '#4A90E2', '#8B7FD9', '#10B981'].map((c, i) => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white" style={{ background: c }} />
                  ))}
                </div>
                <span className="text-xs" style={{ color: T }}>
                  <strong style={{ color: N }}>4.9/5</strong> from 12k+ reviews
                </span>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)', opacity: 0.08 }} />
                <div className="absolute top-4 left-4 right-4 bottom-4 rounded-2xl bg-white border shadow-lg flex items-center justify-center" style={{ borderColor: '#E2E8F0', boxShadow: '0 20px 60px rgba(255,140,66,0.1)' }}>
                  <div className="text-center px-4">
                    <Mic className="w-10 h-10 mx-auto mb-2" style={{ color: O }} />
                    <p className="text-xs font-semibold" style={{ color: N }}>AI Interview Practice</p>
                    <p className="text-[10px] mt-1" style={{ color: T }}>Real-time feedback</p>
                    <div className="mt-3 space-y-1.5">
                      {['Answer Quality: 92%', 'Confidence: High', 'Clarity: Excellent'].map((s, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[10px] justify-center" style={{ color: G }}>
                          <CheckCircle className="w-3 h-3" /> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -top-3 -right-3 w-12 h-12 rounded-2xl bg-white border shadow-md flex items-center justify-center" style={{ borderColor: '#E2E8F0', animation: 'bounce 3s infinite' }}>
                  <Sparkles className="w-5 h-5" style={{ color: O }} />
                </div>
                <div className="absolute -bottom-2 -left-2 w-10 h-10 rounded-xl bg-white border shadow-md flex items-center justify-center" style={{ borderColor: '#E2E8F0' }}>
                  <Target className="w-4 h-4" style={{ color: P }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '50K+', label: 'Active Users', sub: 'and growing' },
              { value: '1M+', label: 'Mock Interviews', sub: 'completed' },
              { value: '95%', label: 'Success Rate', sub: 'users report' },
              { value: '500+', label: 'Companies', sub: 'supported' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-bold" style={{ color: O }}>{s.value}</p>
                <p className="text-sm font-semibold mt-1" style={{ color: N }}>{s.label}</p>
                <p className="text-xs" style={{ color: T }}>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold" style={{ color: N }}>Why Choose Piko?</h2>
          <p className="mt-2" style={{ color: T }}>Your complete interview preparation companion</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Target, title: 'Real-Time AI Feedback', desc: 'Get instant analysis of your answers with actionable suggestions', color: O },
            { icon: Mic, title: 'Voice & Video Practice', desc: 'Simulate real interview conditions with voice and camera', color: B },
            { icon: Code, title: 'Coding Interview Support', desc: 'Practice LeetCode-style questions with live AI hints', color: G },
            { icon: BarChart3, title: 'Performance Analytics', desc: 'Track your improvement over time with detailed metrics', color: P },
            { icon: Layers, title: 'Multiple Interview Types', desc: 'Technical, HR, Behavioral, System Design — all covered', color: O },
            { icon: Eye, title: '100% Invisible & Stealth', desc: 'Undetectable during live interviews — completely private', color: B },
          ].map((f) => (
            <div key={f.title}
              className="bg-white border rounded-2xl p-5 transition-all duration-200 cursor-default" style={{ borderColor: '#E2E8F0' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,140,66,0.08)'
                e.currentTarget.style.borderColor = O
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.borderColor = '#E2E8F0'
              }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${f.color}15` }}>
                <f.icon className="w-5 h-5" style={{ color: f.color }} />
              </div>
              <h3 className="text-sm font-semibold" style={{ color: N }}>{f.title}</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: T }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="bg-white border-t border-b py-16" style={{ borderColor: '#E2E8F0' }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2" style={{ color: N }}>Get Started in 3 Simple Steps</h2>
          <p className="text-center mb-10" style={{ color: T }}>From zero to interview-ready in minutes</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              { icon: Gift, title: 'Free Trial', desc: 'Try Piko for free with a 10-minute session', btn: 'Create Free Session' },
              { icon: BookOpen, title: 'Practice & Learn', desc: 'Practice with AI feedback and track improvement', btn: 'Start Practicing' },
              { icon: Award, title: 'Ace the Interview', desc: 'Use Piko during real interviews with confidence', btn: 'Get Started' },
            ].map((s, i) => (
              <div key={s.title} className="text-center relative">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: `linear-gradient(135deg, #FF8C42, #FF6F3C)` }}>
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-2" style={{ background: `${O}15`, color: O }}>Step {i + 1}</div>
                <h3 className="text-lg font-bold" style={{ color: N }}>{s.title}</h3>
                <p className="text-sm mt-1 mb-4" style={{ color: T }}>{s.desc}</p>
                <button onClick={() => navigate('/signup')}
                  className="text-xs font-semibold px-4 py-2 rounded-lg text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #FF8C42, #FF6F3C)' }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}>
                  {s.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="max-w-6xl mx-auto px-4 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
            <ellipse cx="20" cy="22" rx="6" ry="10" fill="#0D7377" opacity="0.9" transform="rotate(10,20,22)"/>
            <ellipse cx="20" cy="10" rx="3" ry="4.5" fill="#FF8C42" opacity="0.8"/>
            <circle cx="20" cy="8" r="1.8" fill="#FF6F3C"/>
            <circle cx="20" cy="8" r="0.7" fill="#fff" opacity="0.6"/>
            <line x1="20" y1="22" x2="20" y2="34" stroke="#64748B" strokeWidth="1" strokeLinecap="round"/>
          </svg>
          <span className="text-sm font-bold" style={{ color: N }}>Piko</span>
        </div>
        <p className="text-xs" style={{ color: L }}>© 2026 Piko. Your AI interview coach.</p>
      </footer>
    </div>
  )
}
