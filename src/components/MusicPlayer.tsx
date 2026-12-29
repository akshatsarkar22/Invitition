import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MUSIC_CONFIG } from '@/src/data/weddingData';

interface MusicPlayerProps {
  visible: boolean;
}

/**
 * Accessible background music player.
 * - Strictly user-initiated (no forced autoplay with sound).
 * - Attempts to play the configurable local audio file at MUSIC_CONFIG.localAudioPath.
 * - Gracefully synthesizes a soft, tranquil Indian raga tanpura + flute harmonic drone
 *   via Web Audio API if no local MP3 file has been added yet.
 */
export function MusicPlayer({ visible }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<'idle' | 'audio' | 'synth'>('idle');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // oscillator already stopped
      }
    });
    oscNodesRef.current = [];
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      masterGainRef.current = null;
    }
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      stopSynth();
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 1.4);
      master.connect(ctx.destination);

      // Gentle Raag Yaman-inspired tanpura drone (Sa - Pa - Sa)
      const droneFreqs = [130.81, 196.0, 261.63];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(520, ctx.currentTime);
        gain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.16, ctx.currentTime);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
        oscNodesRef.current.push(osc);
      });

      // Soft periodic bansuri-like melodic phrases in Raag Yaman
      const melodyNotes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
      let step = 0;
      const playPhraseNote = () => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const noteFreq = melodyNotes[[0, 2, 4, 3, 2, 5, 4, 2, 1, 0][step % 10]];
        step += 1;
        const osc = audioCtxRef.current.createOscillator();
        const g = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(noteFreq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.18, now + 0.55);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
        osc.connect(g);
        g.connect(masterGainRef.current);
        osc.start(now);
        osc.stop(now + 2.95);
      };

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      playPhraseNote();
      synthTimerRef.current = window.setInterval(playPhraseNote, 3200);
      return true;
    } catch {
      return false;
    }
  }, [stopSynth]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopSynth();
    };
  }, [stopSynth]);

  const toggleMusic = async () => {
    if (isPlaying) {
      if (mode === 'audio' && audioRef.current) {
        audioRef.current.pause();
      }
      if (mode === 'synth') {
        stopSynth();
      }
      setIsPlaying(false);
      return;
    }

    // First attempt configured local audio file
    try {
      if (!audioRef.current) {
        const el = new Audio(MUSIC_CONFIG.localAudioPath);
        el.loop = true;
        el.volume = 0.45;
        el.preload = 'none';
        audioRef.current = el;
      }
      await audioRef.current.play();
      setMode('audio');
      setIsPlaying(true);
    } catch {
      // Fallback to soothing ambient harmonic drone when local MP3 isn't placed yet
      const started = startSynth();
      if (started) {
        setMode('synth');
        setIsPlaying(true);
      }
    }
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause wedding background music' : 'Play wedding background music'}
      aria-pressed={isPlaying}
      title={MUSIC_CONFIG.trackTitle}
      className="fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2.5 rounded-full border border-[#C5A46D]/65 bg-[#FFFDF7]/94 px-4 text-[#702D40] shadow-[0_10px_30px_-10px_rgba(112,45,64,0.28)] backdrop-blur-sm transition-all duration-200 hover:border-[#702D40] hover:bg-[#FFFDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] sm:bottom-6 sm:right-6"
    >
      {isPlaying ? (
        <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
          <span className="animate-eq-bar h-3 w-[2px] rounded-full bg-[#702D40]" style={{ animationDelay: '0s' }} />
          <span className="animate-eq-bar h-3.5 w-[2px] rounded-full bg-[#C5A46D]" style={{ animationDelay: '0.2s' }} />
          <span className="animate-eq-bar h-2.5 w-[2px] rounded-full bg-[#702D40]" style={{ animationDelay: '0.35s' }} />
        </span>
      ) : (
        <VolumeX className="h-4 w-4 text-[#6B5357]" strokeWidth={1.7} />
      )}
      <span className="hidden text-xs font-medium tracking-wide sm:inline">
        {isPlaying ? 'Music On' : 'Play Music'}
      </span>
      {isPlaying && <Volume2 className="hidden h-3.5 w-3.5 text-[#C5A46D] sm:inline" strokeWidth={1.7} />}
    </button>
  );
}
