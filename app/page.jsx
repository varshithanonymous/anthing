"use client";
import { useState, useEffect } from 'react';

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all duration-300 ${scrolled ? 'py-3 shadow-xl' : 'py-4'}`} style={{borderColor: '#334155', background: scrolled ? '#0f172aee' : '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">anthing</h1>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Features</a>
            <a href="#contact" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Contact</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #6366f1 0%, transparent 70%)`}}>></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #ec4899 0%, transparent 70%)`}}>></div>
          </div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Revolutionize Research with AI-Powered Automation</h1>
            <p className="text-2xl md:text-4xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed animate-slide-up">Discover, analyze, and synthesize data faster than ever to fuel your academic, business, or creative projects.</p>
            <div className="flex gap-6 justify-center flex-wrap animate-fade-in">
              <button className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl" style={{background: '#6366f1'}}>
                Start Your Research →
              </button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 max-w-6xl mx-auto px-6 animate-fade-in">
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              95%
            </div>
            <div className="text-xl opacity-80">Customer Satisfaction Rate</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              10M+
            </div>
            <div className="text-xl opacity-80">Papers and Patents Processed</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              120+
            </div>
            <div className="text-xl opacity-80">Supported Languages</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              3X
            </div>
            <div className="text-xl opacity-80">Faster Research Timelines</div>
          </div>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">About Us</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-6">Our AI-driven research platform simplifies the complexities of data gathering and analysis, making high-quality insights accessible to everyone. With state-of-the-art AI tools, we empower researchers, innovators, and businesses to focus on what truly matters—interpreting and utilizing results.</p>
              <div className="rounded-xl p-6 mb-4 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🎯 Our Mission</div><p className="opacity-80">To empower users with cutting-edge tools for efficient, accurate, and time-saving research.</p></div>
              <div className="rounded-xl p-6 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🚀 Our Vision</div><p className="opacity-80">To be the global leader in AI-powered research automation, enabling innovation and discovery.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center animate-fade-in" style={{background: '#1e293b'}}>
              <div className="text-8xl mb-6 animate-pulse-slow">🚀</div>
              <h3 className="text-3xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Features</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">🔍</div>
            <h3 className="text-2xl font-bold mb-3">AI-Powered Literature Reviews</h3>
            <p className="opacity-80 leading-relaxed">Conduct systematic and PRISMA-ready literature reviews effortlessly with our AI algorithms.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">📋</div>
            <h3 className="text-2xl font-bold mb-3">Patent Searches</h3>
            <p className="opacity-80 leading-relaxed">Find relevant patents and assess novelty with precision and ease.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">📖</div>
            <h3 className="text-2xl font-bold mb-3">Journal Article Extraction</h3>
            <p className="opacity-80 leading-relaxed">Extract key insights from Google Scholar and other academic databases quickly and accurately.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">📊</div>
            <h3 className="text-2xl font-bold mb-3">Data Analysis Tools</h3>
            <p className="opacity-80 leading-relaxed">Visualize and analyze data with advanced statistical tools integrated into the platform.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">💡</div>
            <h3 className="text-2xl font-bold mb-3">Idea Generation</h3>
            <p className="opacity-80 leading-relaxed">Utilize AI to brainstorm innovative research questions and methodologies.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">⚙️</div>
            <h3 className="text-2xl font-bold mb-3">Customizable Workflows</h3>
            <p className="opacity-80 leading-relaxed">Set up your own research processes tailored to your domain and goals.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">🛠️</div>
            <h3 className="text-2xl font-bold mb-3">User-Friendly Interface</h3>
            <p className="opacity-80 leading-relaxed">Navigate and utilize tools with an intuitive interface designed for simplicity and efficiency.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">🌐</div>
            <h3 className="text-2xl font-bold mb-3">Multi-Language Support</h3>
            <p className="opacity-80 leading-relaxed">Conduct research in various languages with built-in translation and localization features.</p>
          </div>
          </div>
        </section>

        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center shadow-2xl animate-slide-up" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110" style={{background: 'white', color: '#6366f1'}}>
                Start Your Research
              </button>
              <button className="rounded-xl px-10 py-5 text-xl font-bold border-2 border-white hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-2xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: '#1e293b'}}>
            <p className="text-center opacity-80 text-lg">Configure Supabase to enable form submissions</p>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-2xl mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">anthing</h3>
              <p className="opacity-70 text-lg">Built with AI</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Contact</h4>
              <p className="opacity-70 mb-2">contact@myapp.com</p>
              <p className="opacity-70">+1 (800) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Twitter</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p className="text-lg">© 2024 anthing • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}