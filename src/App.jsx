import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Gamepad2, X, Maximize2, ExternalLink, Filter, TrendingUp, Clock } from 'lucide-react';
import { games } from './data/games';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeGame, setActiveGame] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(games.map(g => g.category));
    return Array.from(cats);
  }, []);

  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = !selectedCategory || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00ff00] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,0,0.3)]">
              <Gamepad2 className="text-black w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter uppercase italic">Nexus Unblocked</h1>
              <p className="text-[10px] text-white/50 font-mono uppercase tracking-widest">System Status: Online</p>
            </div>
          </div>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="SEARCH PROTOCOL..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#00ff00] transition-colors font-mono"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-white/60">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#00ff00]" />
              <span>{games.length} GAMES</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#00ff00]" />
              <span>UPTIME: 99.9%</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {/* Hero / Featured */}
        {!searchQuery && !selectedCategory && (
          <section className="mb-12">
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden brutal-border group cursor-pointer" onClick={() => setActiveGame(games[0])}>
              <img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop"
                alt="Featured"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="bg-[#00ff00] text-black text-[10px] font-bold px-2 py-1 rounded uppercase mb-4 inline-block">Featured Release</span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase italic mb-2">Nexus Prime</h2>
                <p className="text-white/70 max-w-md text-sm md:text-base">The ultimate unblocked experience. No lag, no limits, just pure gameplay.</p>
              </div>
            </div>
          </section>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              !selectedCategory ? 'bg-[#00ff00] text-black' : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            ALL_UNITS
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedCategory === cat ? 'bg-[#00ff00] text-black' : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Game Grid */}
        <div className="game-grid">
          {filteredGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-white/5 rounded-xl overflow-hidden brutal-border flex flex-col cursor-pointer"
              onClick={() => setActiveGame(game)}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-[#00ff00] rounded-full flex items-center justify-center text-black">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="bg-black/60 backdrop-blur-md text-[10px] px-2 py-1 rounded-md border border-white/10 font-mono">
                    {game.category}
                  </span>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-1 group-hover:text-[#00ff00] transition-colors">{game.title}</h3>
                <p className="text-white/50 text-xs line-clamp-2 mb-4">{game.description}</p>
                <div className="mt-auto flex flex-wrap gap-1">
                  {game.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[9px] text-white/30 font-mono uppercase">#{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-white/10 mx-auto mb-4" />
            <p className="text-white/40 font-mono">NO GAMES FOUND IN THIS SECTOR</p>
          </div>
        )}
      </main>

      {/* Game Modal */}
      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 glass">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setActiveGame(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="font-bold text-xl tracking-tight">{activeGame.title}</h2>
                  <p className="text-[10px] text-[#00ff00] font-mono uppercase tracking-widest">Active Session</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60">
                  <Maximize2 className="w-5 h-5" />
                </button>
                <a
                  href={activeGame.iframeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="flex-1 bg-white flex items-center justify-center relative">
              <iframe
                src={activeGame.iframeUrl}
                className="w-full h-full border-none"
                title={activeGame.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              {/* Overlay for loading or errors could go here */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/10 p-8 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-bold tracking-tighter uppercase italic">Nexus Unblocked</span>
          </div>
          <div className="flex gap-8 text-[10px] font-mono text-white/30 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy_Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms_of_Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact_Admin</a>
          </div>
          <p className="text-[10px] font-mono text-white/20">© 2026 NEXUS_SYSTEMS. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}
