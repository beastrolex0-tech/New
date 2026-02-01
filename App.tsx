import { useEffect, useState } from 'react';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';
import EmailSignup from './components/EmailSignup';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10">
        <header className="pt-8 pb-12 px-6 sm:px-8 md:px-12">
          <div className={`flex justify-center transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <img
              src="/file_000000007f5071fdb45c9373e6a0a103_(1).png"
              alt="YREXX Logo"
              className="h-20 sm:h-24 object-contain"
            />
          </div>
        </header>

        <main className="flex flex-col items-center justify-center min-h-[70vh] px-6 sm:px-8 md:px-12 py-12">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url('/img_20260114_183711_933.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(8px) brightness(0.3)'
          }}></div>

          <div className="relative z-20 max-w-2xl text-center space-y-8">
            <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '200ms' }}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent animate-pulse">
                  COMING SOON
                </span>
              </h1>
            </div>

            <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
              <p className="text-lg sm:text-xl text-gray-300 font-light leading-relaxed">
                Something extraordinary is in development. We're crafting an experience that redefines what's possible.
              </p>
            </div>

            <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '600ms' }}>
              <div className="mb-8 p-6 rounded-lg border border-gray-800/50 bg-gray-900/30 backdrop-blur-sm">
                <p className="text-cyan-400 font-semibold text-sm tracking-widest mb-2">LAUNCHING</p>
                <p className="text-3xl font-bold">2026 Q2</p>
              </div>
            </div>

            <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '800ms' }}>
              <EmailSignup />
            </div>
          </div>
        </main>

        <footer className={`border-t border-gray-800/50 mt-20 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '1000ms' }}>
          <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <p className="text-sm text-gray-500 mb-2">CONTACT</p>
                <a href="mailto:hello@yrexx.com" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@yrexx.com
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-4">CONNECT</p>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="md:text-right">
                <p className="text-sm text-gray-500 mb-2">FOLLOW THE JOURNEY</p>
                <p className="text-gray-400">Stay tuned for updates</p>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-800/50 text-center">
              <p className="text-xs text-gray-600">
                © 2026 YREXX. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
