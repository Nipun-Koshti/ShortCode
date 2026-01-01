import React, { useState } from 'react';
import { Link2, Trash2, Copy, ExternalLink, BarChart3, Calendar, TrendingUp } from 'lucide-react';

const Listing = () => {
  const [shortCodes, setShortCodes] = useState([
    {
      id: 1,
      longUrl: 'https://www.example.com/very-long-url-with-parameters?utm_source=newsletter&utm_campaign=spring2024',
      shortUrl: 'short-cd.io/abc123x',
      clicks: 1247,
      created: '2024-12-15',
      status: 'active'
    },
    {
      id: 2,
      longUrl: 'https://github.com/username/repository-name/issues/42',
      shortUrl: 'short-cd.io/gh42iss',
      clicks: 523,
      created: '2024-12-20',
      status: 'active'
    },
    {
      id: 3,
      longUrl: 'https://docs.google.com/document/d/1234567890abcdef/edit',
      shortUrl: 'short-cd.io/doc2024',
      clicks: 89,
      created: '2024-12-28',
      status: 'active'
    },
    {
      id: 4,
      longUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      shortUrl: 'short-cd.io/vid4fun',
      clicks: 3421,
      created: '2024-11-10',
      status: 'active'
    }
  ]);

  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (shortUrl, id) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id) => {
    setShortCodes(shortCodes.filter(code => code.id !== id));
  };

  const totalClicks = shortCodes.reduce((sum, code) => sum + code.clicks, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg shadow-purple-500/50">
              <Link2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                My ShortCodes
              </h1>
              <p className="text-gray-400 mt-1">Manage and track all your shortened URLs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">Total Links</p>
                  <p className="text-3xl font-bold text-white mt-2">{shortCodes.length}</p>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <Link2 className="w-6 h-6 text-purple-400" />
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">Total Clicks</p>
                  <p className="text-3xl font-bold text-white mt-2">{totalClicks.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">Avg. Clicks/Link</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {Math.round(totalClicks / shortCodes.length)}
                  </p>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <BarChart3 className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Long URL
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Short URL
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Clicks
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {shortCodes.map((code) => (
                  <tr 
                    key={code.id}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                          <ExternalLink className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="max-w-md">
                          <p className="text-white text-sm font-medium truncate">
                            {code.longUrl}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <code className="text-purple-400 font-mono text-sm bg-purple-500/10 px-3 py-1.5 rounded-lg">
                          {code.shortUrl}
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-green-400" />
                        <span className="text-white font-semibold">
                          {code.clicks.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300 text-sm">
                          {new Date(code.created).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleCopy(code.shortUrl, code.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors group/btn relative"
                          title="Copy short URL"
                        >
                          <Copy className="w-4 h-4 text-gray-400 group-hover/btn:text-white" />
                          {copiedId === code.id && (
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                              Copied!
                            </span>
                          )}
                        </button>
                        <button
                          onClick={() => window.open(`https://${code.shortUrl}`, '_blank')}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors group/btn"
                          title="Visit short URL"
                        >
                          <ExternalLink className="w-4 h-4 text-gray-400 group-hover/btn:text-blue-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(code.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group/btn"
                          title="Delete short URL"
                        >
                          <Trash2 className="w-4 h-4 text-gray-400 group-hover/btn:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {shortCodes.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                <Link2 className="w-12 h-12 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No ShortCodes yet</h3>
              <p className="text-gray-400">Create your first shortened URL to get started!</p>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Showing {shortCodes.length} {shortCodes.length === 1 ? 'link' : 'links'} • Last updated just now
          </p>
        </div>
      </div>
    </div>
  );
};

export default Listing;