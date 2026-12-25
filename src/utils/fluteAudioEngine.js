// Hybrid Devotional Audio Engine:
// Track 1: Official YouTube embed of "Om Gan Ganpataye Mantra" by Meditative India & Parul Mishra (with local MP3 fallback)
// Tracks 2-6: Local devotional MP3 tracks in /public/audio/

export const FLUTE_TRACKS = [
  {
    id: 'om-gan-ganapataye',
    type: 'youtube',
    youtubeId: '91LkQD8R-pw',
    fallbackSrc: '/audio/01-om-gan-ganapataye.mp3',
    hi: { title: 'ॐ गं गणपतये नमः (मंत्र)', subtitle: 'मेडिटेटिव इंडिया • पारुल मिश्रा' },
    mr: { title: 'ॐ गं गणपतये नमः (मंत्र)', subtitle: 'मेडिटेटिव्ह इंडिया • पारुल मिश्रा' },
    en: { title: 'Om Gan Ganpataye Mantra', subtitle: 'Meditative India, Parul Mishra' },
  },
  {
    id: 'shiv-tandav',
    type: 'mp3',
    src: '/audio/06-shiv-tandav.mp3',
    hi: { title: 'शिव तांडव स्तोत्रम्', subtitle: 'रुद्राभिषेक पावन स्तुति' },
    mr: { title: 'शिव तांडव स्तोत्रम्', subtitle: 'रुद्राभिषेक पावन स्तुती' },
    en: { title: 'Shiv Tandav Stotram', subtitle: 'Sacred Shiva Stuti' },
  },
  {
    id: 'ganesh-gayatri',
    type: 'mp3',
    src: '/audio/02-ganesh-gayatri.mp3',
    hi: { title: 'श्री गणेश गायत्री मंत्र', subtitle: 'विघ्नहर्ता वैदिक मंत्र' },
    mr: { title: 'श्री गणेश गायत्री मंत्र', subtitle: 'विघ्नहर्ता वैदिक मंत्र' },
    en: { title: 'Shri Ganesh Gayatri Mantra', subtitle: 'Auspicious Ganesha Chanting' },
  },
  {
    id: 'bansuri-meditation',
    type: 'mp3',
    src: '/audio/03-bansuri-meditation.mp3',
    hi: { title: 'दिव्य बांसुरी ध्यान धुन', subtitle: 'शांत वैदिक बांसुरी' },
    mr: { title: 'दिव्य बासरी ध्यान धून', subtitle: 'शांत वैदिक बासरी' },
    en: { title: 'Divine Bansuri Meditation', subtitle: 'Peaceful Indian Flute' },
  },
  {
    id: 'mahamrityunjay',
    type: 'mp3',
    src: '/audio/04-mahamrityunjay-mantra.mp3',
    hi: { title: 'महामृत्युंजय मंत्र', subtitle: 'सवा लाख शिव आराधना' },
    mr: { title: 'महामृत्युंजय मंत्र', subtitle: 'शिव आराधना महामंत्र' },
    en: { title: 'Mahamrityunjaya Mantra', subtitle: 'Sacred Lord Shiva Chant' },
  },
  {
    id: 'krishna-flute',
    type: 'mp3',
    src: '/audio/05-krishna-flute.mp3',
    hi: { title: 'श्री कृष्ण मुरली बांसुरी', subtitle: 'भागवत भक्ति बांसुरी' },
    mr: { title: 'श्री कृष्ण मुरली बासरी', subtitle: 'भागवत भक्ती बासरी' },
    en: { title: 'Shri Krishna Flute', subtitle: 'Devotional Krishna Bansuri' },
  },
];

class PoojaAudioEngine {
  constructor() {
    this.audio = null;
    this.ytPlayer = null;
    this.ytReady = false;
    this.ytFailed = false;
    this.ytLoading = false;
    this.currentTrackIndex = 0;
    this.isPlaying = false;
    this.onTrackChange = null;
    this.onPlayStateChange = null;
  }

  initYouTubePlayer(elementId = 'yt-om-ganpati-player') {
    if (this.ytLoading || this.ytPlayer) return;
    this.ytLoading = true;

    const createPlayer = () => {
      if (!document.getElementById(elementId) || !window.YT?.Player) return;
      this.ytPlayer = new window.YT.Player(elementId, {
        videoId: FLUTE_TRACKS[0].youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            this.ytReady = true;
            event.target.setVolume(80);
            if (this.currentTrackIndex === 0) {
              try {
                event.target.playVideo();
              } catch {
                // wait for user gesture if browser blocks autoplay
              }
            }
          },
          onStateChange: (event) => {
            if (this.currentTrackIndex !== 0) return;
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            if (event.data === YTState.PLAYING) {
              this.isPlaying = true;
              this.onPlayStateChange?.(true);
            } else if (event.data === YTState.ENDED) {
              this.start(1);
            }
          },
          onError: () => {
            this.ytFailed = true;
            if (this.currentTrackIndex === 0) {
              this.playLocalAudio(FLUTE_TRACKS[0].fallbackSrc);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      createPlayer();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        this.ytFailed = true;
        if (this.currentTrackIndex === 0) {
          this.playLocalAudio(FLUTE_TRACKS[0].fallbackSrc);
        }
      };
      document.head.appendChild(tag);
    }
  }

  ensureAudio() {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = 'auto';
      this.audio.volume = 0.78;
      this.audio.addEventListener('ended', () => {
        const nextIndex = (this.currentTrackIndex + 1) % FLUTE_TRACKS.length;
        this.start(nextIndex);
      });
      this.audio.addEventListener('play', () => {
        if (this.currentTrackIndex !== 0 || this.ytFailed) {
          this.isPlaying = true;
          this.onPlayStateChange?.(true);
        }
      });
      this.audio.addEventListener('pause', () => {
        if (this.currentTrackIndex !== 0 || this.ytFailed) {
          this.isPlaying = false;
          this.onPlayStateChange?.(false);
        }
      });
    }
    return this.audio;
  }

  async playLocalAudio(src) {
    const audio = this.ensureAudio();
    if (!audio.src.endsWith(src)) {
      audio.src = src;
      audio.load();
    }
    try {
      await audio.play();
      this.isPlaying = true;
      this.onPlayStateChange?.(true);
      return true;
    } catch {
      this.isPlaying = false;
      this.onPlayStateChange?.(false);
      return false;
    }
  }

  async start(trackIndex = this.currentTrackIndex) {
    const normalizedIdx = ((trackIndex % FLUTE_TRACKS.length) + FLUTE_TRACKS.length) % FLUTE_TRACKS.length;
    this.currentTrackIndex = normalizedIdx;
    this.onTrackChange?.(normalizedIdx);
    const track = FLUTE_TRACKS[normalizedIdx];

    if (track.type === 'youtube' && !this.ytFailed) {
      if (this.audio) this.audio.pause();
      if (this.ytReady && this.ytPlayer) {
        try {
          this.ytPlayer.setVolume(80);
          this.ytPlayer.playVideo();
          return true;
        } catch {
          return false;
        }
      }
      return false;
    }

    // Pause YouTube if switching to MP3 track
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }

    return this.playLocalAudio(track.src || track.fallbackSrc);
  }

  async resumeIfPaused() {
    const track = FLUTE_TRACKS[this.currentTrackIndex];
    if (track.type === 'youtube' && !this.ytFailed) {
      if (this.ytReady && this.ytPlayer) {
        try {
          const state = this.ytPlayer.getPlayerState?.();
          if (state !== window.YT?.PlayerState?.PLAYING) {
            this.ytPlayer.unMute?.();
            this.ytPlayer.setVolume(80);
            this.ytPlayer.playVideo();
          }
          return true;
        } catch {
          return false;
        }
      }
      return false;
    }

    if (!this.audio) return this.start(this.currentTrackIndex);
    if (this.audio.paused) {
      try {
        await this.audio.play();
        this.isPlaying = true;
        this.onPlayStateChange?.(true);
        return true;
      } catch {
        return false;
      }
    }
    return true;
  }

  pause() {
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.onPlayStateChange?.(false);
  }
}

export const fluteEngine = new PoojaAudioEngine();
