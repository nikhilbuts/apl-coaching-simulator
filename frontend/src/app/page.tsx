'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useMatchStore } from '@/store/matchStore';
import { v4 as uuidv4 } from 'uuid';

export default function HomePage() {
  const router = useRouter();
  const setUser = useMatchStore(s => s.setUser);
  const [name, setName] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsJoining(true);

    const userId = uuidv4().slice(0, 8);
    setUser({ userId, name: name.trim() });

    // Small delay for animation
    await new Promise(r => setTimeout(r, 600));
    router.push('/match/apl-gt-srh-001');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-apl-gold/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[200px] bg-red-500/4 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-apl-gold/10 border border-apl-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-apl-gold text-xs font-mono uppercase tracking-widest">
              Agent Premier League
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold text-white leading-tight mb-2">
            Coaching<br />
            <span className="text-apl-gold">Simulator</span>
          </h1>

          <p className="text-gray-400 text-sm mt-3 max-w-xs mx-auto">
            Make real-time field &amp; bowling decisions. 
            Outsmart the captain. Climb the leaderboard.
          </p>
        </motion.div>

        {/* Match banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4 mb-6 text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="font-display font-bold text-xl text-white">GT</div>
              <div className="text-xs text-gray-500">Gujarat Titans</div>
            </div>
            <div>
              <div className="text-apl-gold font-display text-sm font-semibold px-3 py-1 bg-apl-gold/10 rounded-lg">
                VS
              </div>
              <div className="flex items-center gap-1 justify-center mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs text-red-400 font-mono">LIVE</span>
              </div>
            </div>
            <div className="text-center">
              <div className="font-display font-bold text-xl text-white">SRH</div>
              <div className="text-xs text-gray-500">Sunrisers Hyderabad</div>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-apl-border/50">
            <span className="text-xs text-gray-600">📍 Narendra Modi Stadium · IPL 2025</span>
          </div>
        </motion.div>

        {/* Join form */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleJoin}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs text-gray-400 font-mono uppercase tracking-wider mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name..."
              maxLength={30}
              className="w-full bg-white/5 border border-apl-border rounded-lg px-4 py-3
                text-white placeholder-gray-600 focus:outline-none focus:border-apl-gold/60
                transition-colors font-body text-sm"
            />
          </div>

          <motion.button
            type="submit"
            disabled={!name.trim() || isJoining}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 rounded-xl bg-apl-gold text-apl-dark font-display font-bold
              text-lg tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed
              hover:bg-apl-amber transition-colors relative overflow-hidden"
          >
            {isJoining ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
                  className="inline-block"
                >
                  🏏
                </motion.span>
                Joining...
              </span>
            ) : (
              'Join as Coach'
            )}
          </motion.button>
        </motion.form>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid grid-cols-3 gap-3"
        >
          {[
            { icon: '🏟️', label: 'Set Field' },
            { icon: '🎳', label: 'Pick Bowler' },
            { icon: '📊', label: 'Get Scored' },
          ].map(({ icon, label }) => (
            <div key={label} className="text-center glass rounded-lg py-3 px-2">
              <div className="text-xl mb-1">{icon}</div>
              <div className="text-xs text-gray-400 font-mono">{label}</div>
            </div>
          ))}
        </motion.div>

        <p className="text-center text-xs text-gray-600 mt-6">
          GDG Gandhinagar × Agent Premier League · May 12, 2025
        </p>
      </div>
    </main>
  );
}
