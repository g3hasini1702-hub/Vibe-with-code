import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-mono flex flex-col items-center justify-center p-4 crt-flicker relative">
      
      <div className="absolute top-4 left-4 text-xs text-magenta-500 opacity-50 hidden md:block">
        <p>SYS.VER: 9.4.2</p>
        <p>MEM: 640K OK</p>
        <p>PROTOCOL: OMEGA</p>
      </div>

      <div className="absolute top-4 right-4 text-xs text-cyan-500 opacity-50 hidden md:block text-right">
        <p>UPLINK: ESTABLISHED</p>
        <p>ENCRYPTION: ACTIVE</p>
        <p className="animate-pulse">AWAITING_INPUT...</p>
      </div>

      <header className="mb-8 text-center z-10 w-full">
        <h1 
          className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500 glitch-text" 
          data-text="NEON_SERPENT.exe"
        >
          NEON_SERPENT.exe
        </h1>
        <p className="mt-2 text-cyan-600 tracking-widest text-sm md:text-base uppercase">
          // Unauthorized access detected //
        </p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center z-10">
        <div className="order-2 lg:order-1 flex flex-col justify-center">
          <MusicPlayer />
          <div className="mt-8 p-4 border border-magenta-900 bg-magenta-900/10 text-magenta-400 text-xs leading-relaxed max-w-md mx-auto w-full">
            <p className="font-bold mb-2">&gt; SYSTEM_LOG:</p>
            <p>&gt; Initializing neural interface...</p>
            <p>&gt; Loading audio subsystems...</p>
            <p>&gt; Bypassing security protocols...</p>
            <p className="animate-pulse">&gt; Ready.</p>
          </div>
        </div>
        
        <div className="order-1 lg:order-2 flex justify-center">
          <SnakeGame />
        </div>
      </main>
    </div>
  );
}
