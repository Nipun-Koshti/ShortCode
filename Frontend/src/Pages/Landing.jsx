import React, { useState } from 'react';
import { Link2, Zap, BarChart3, Shield } from 'lucide-react';

const Landing = () => {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');


  const codeGenerator = ()=>{
    //code to get the code from the backend and to verify that the custom code is valid or not
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) {
      const code = customCode || Math.random().toString(36).substring(2, 9);
      setShortenedUrl(`short-cd.io/${code}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          
          <div className="text-white space-y-6">
            <div className="inline-block">
              <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-purple-500/30">
                🚀 Modern URL Management
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Short-Code
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                URL Shortener
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed">
              Transform lengthy, complex URLs into sleek, trackable short links. Boost your brand, monitor engagement, and share with confidence.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-sm">Instant Generation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <BarChart3 className="w-4 h-4 text-green-400" />
                <span className="text-sm">Live Analytics</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Shield className="w-4 h-4 text-blue-400" />
                <span className="text-sm">Secure & Private</span>
              </div>
            </div>
          </div>

          <div className="relative">
           
            <div className="relative bg-white/10 rounded-3xl p-8 border border-white/20 shadow-1xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white rounded-xl">
                  <Link2 className="w-6 h-6 text-purple-600 font-extrabold" />
                </div>
                <h2 className="text-2xl font-bold text-white">Create Short Link</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-2">
                  <label htmlFor="link" className="text-sm font-medium text-gray-300 block">
                    Enter your URL
                  </label>
                  <input
                    type="url"
                    id="link"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/your-long-url"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="custom" className="text-sm font-medium text-gray-300 block">
                    Custom code (optional)
                  </label>
                  <input
                    type="text"
                    id="custom"
                    value={customCode}
                    onChange={(e) => setCustomCode(e.target.value.slice(0, 7))}
                    placeholder="mycustomcode"
                    maxLength={7}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-400">7 characters max. Leave blank for auto-generation.</p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-4 rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Shorten URL
                </button>

                
                  <div className="mt-6 p-4 bg-green-500/20 border border-green-500/30 rounded-xl backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <p className="text-sm text-gray-300 mb-2">Your shortened URL:</p>
                    <div className="flex items-center justify-between gap-3 bg-white/10 px-4 py-3 rounded-lg">
                      <code className="text-purple-300 font-mono text-sm flex-1 truncate">
                        {shortenedUrl !==""?shortenedUrl:"Add the URL to generate"}
                      </code>
                      <button

                        disabled = {shortenedUrl===""}
                        onClick={() => navigator.clipboard.writeText(shortenedUrl)}
                        className="px-3 py-1 bg-purple-500 hover:bg-purple-600 rounded-lg text-xs font-medium transition-colors disabled:bg-gray-400 disabled:text-gray-700
    disabled:cursor-not-allowed disabled:hover:bg-gray-400"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                
              </form>
            </div>
          </div>
        </div>


        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: "Lightning Fast",
              description: "Generate short links instantly with our optimized infrastructure"
            },
            {
              icon: <BarChart3 className="w-8 h-8" />,
              title: "Advanced Analytics",
              description: "Track clicks, locations, and engagement metrics in real-time"
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: "Enterprise Security",
              description: "Bank-level encryption and privacy protection for all your links"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-purple-400 mb-4 group-hover:text-pink-400 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;