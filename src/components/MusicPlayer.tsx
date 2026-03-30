import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: '0x01', title: 'SYS_BOOT.wav', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '0x02', title: 'NEURAL_PULSE.mp3', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: '0x03', title: 'DATA_CORRUPTION.ogg', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
        console.error("Audio playback failed:", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8 neon-border-cyan p-4 bg-black/50 backdrop-blur-sm relative overflow-hidden glitch-box">
      {/* Fake visualizer background */}
      {isPlaying && (
        <div className="absolute inset-0 opacity-10 pointer-events-none flex items-end justify-between px-2 pb-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="w-2 bg-magenta-500" 
              style={{ 
                height: `${Math.random() * 100}%`,
                animation: `flicker ${0.2 + Math.random() * 0.5}s infinite alternate`
              }} 
            />
          ))}
        </div>
      )}

      <audio 
        ref={audioRef} 
        src={TRACKS[currentTrack].url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex justify-between items-center mb-4 border-b border-cyan-900 pb-2">
        <div className="flex items-center gap-2">
          <Volume2 className="text-cyan-500 w-5 h-5" />
          <span className="text-cyan-500 font-bold tracking-widest text-sm">AUDIO_SUBSYSTEM</span>
        </div>
        <span className="text-magenta-500 text-xs animate-pulse">
          {isPlaying ? 'TRANSMITTING...' : 'IDLE'}
        </span>
      </div>

      <div className="mb-4">
        <div className="text-xs text-cyan-700 mb-1">CURRENT_STREAM:</div>
        <div className="text-xl text-cyan-400 font-bold truncate glitch-text" data-text={TRACKS[currentTrack].title}>
          [{TRACKS[currentTrack].id}] {TRACKS[currentTrack].title}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-900 mb-4 relative border border-cyan-900">
        <div 
          className="h-full bg-magenta-500 shadow-[0_0_5px_#ff00ff]" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-center items-center gap-6">
        <button onClick={prevTrack} className="text-cyan-500 hover:text-magenta-500 transition-colors">
          <SkipBack className="w-8 h-8" />
        </button>
        <button 
          onClick={togglePlay} 
          className="w-14 h-14 flex items-center justify-center border-2 border-cyan-500 rounded-none text-cyan-500 hover:bg-cyan-500 hover:text-black transition-all neon-border-cyan"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>
        <button onClick={nextTrack} className="text-cyan-500 hover:text-magenta-500 transition-colors">
          <SkipForward className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
