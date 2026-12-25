import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipBack, SkipForward, ChevronUp, Music } from 'lucide-react';
import { FLUTE_TRACKS } from '../utils/fluteAudioEngine';
import { useLanguage } from '../context/useLanguage';

const MUSIC_TEXT = {
  hi: {
    playlistTitle: 'पावन पूजा संगीत (6 दिव्य धुनें)',
    playingStatus: 'संगीत शुरू है',
    unlockHint: 'ध्वनि हेतु स्क्रीन पर स्पर्श करें',
  },
  mr: {
    playlistTitle: 'पावन पूजा संगीत (6 दिव्य धुन)',
    playingStatus: 'संगीत सुरू आहे',
    unlockHint: 'गाण्यासाठी स्क्रीनवर कोठेही टच करा',
  },
  en: {
    playlistTitle: 'Sacred Pooja Music (6 Tracks)',
    playingStatus: 'Playing Automatically',
    unlockHint: 'Tap anywhere to enable sound',
  },
};

export default function FluteMusicPlayer({ isPlaying, trackIndex, onSelectTrack }) {
  const { lang } = useLanguage();
  const t = MUSIC_TEXT[lang];
  const [expanded, setExpanded] = useState(false);

  const currentTrack = FLUTE_TRACKS[trackIndex] || FLUTE_TRACKS[0];

  const handlePrev = () => {
    const nextIdx = (trackIndex - 1 + FLUTE_TRACKS.length) % FLUTE_TRACKS.length;
    onSelectTrack(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (trackIndex + 1) % FLUTE_TRACKS.length;
    onSelectTrack(nextIdx);
  };

  return (
    <div
      data-music-player="true"
      className="fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-40 max-w-[calc(100vw-6.5rem)] sm:max-w-xs"
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-2.5 rounded-2xl bg-[#2A0D07]/95 backdrop-blur-md border border-amber-400/35 shadow-2xl p-3 text-amber-50"
          >
            <div className="border-b border-amber-400/20 pb-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 font-devanagari">
                {t.playlistTitle}
              </span>
            </div>

            <div className="space-y-1 max-h-56 overflow-y-auto pr-0.5">
              {FLUTE_TRACKS.map((track, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      onSelectTrack(idx);
                      setExpanded(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-amber-500/90 to-orange-600/90 text-white'
                        : 'hover:bg-white/10 text-amber-100/90'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold font-devanagari truncate">
                        {idx + 1}. {track[lang].title}
                      </p>
                      <p className={`text-[10px] font-devanagari truncate ${active ? 'text-amber-100' : 'text-amber-300/70'}`}>
                        {track[lang].subtitle}
                      </p>
                    </div>
                    {active && isPlaying && (
                      <span className="flex items-end gap-0.5 h-3 shrink-0">
                        <span className="w-0.5 h-full bg-white animate-pulse" />
                        <span className="w-0.5 h-2 bg-white animate-pulse" />
                        <span className="w-0.5 h-2.5 bg-white animate-pulse" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auto-Playing Sacred Music Bar (No Stop/Start Button) */}
      <div className="flex items-center gap-2 rounded-full bg-[#2A0D07]/95 backdrop-blur-md border border-amber-400/40 shadow-2xl px-3 py-2 text-amber-50">
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow">
          <Music className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="min-w-0 flex-1 text-left pr-1 cursor-pointer"
        >
          <p className="text-[11px] sm:text-xs font-bold font-devanagari text-amber-100 truncate">
            {currentTrack[lang].title}
          </p>
          <p className="text-[10px] font-devanagari text-amber-300/85 truncate">
            {isPlaying ? t.playingStatus : t.unlockHint} ({trackIndex + 1}/{FLUTE_TRACKS.length})
          </p>
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous track"
            className="p-1.5 rounded-full hover:bg-white/10 text-amber-200 cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next track"
            className="p-1.5 rounded-full hover:bg-white/10 text-amber-200 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Toggle music playlist"
          className="p-1.5 rounded-full hover:bg-white/10 text-amber-200 shrink-0 cursor-pointer"
        >
          <ChevronUp className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}
