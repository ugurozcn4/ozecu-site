import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, Volume2, VolumeX, X, Music } from "lucide-react";

type Track =
  | { title: string; artist: string; type: "mp3"; src: string }
  | { title: string; artist: string; type: "youtube"; videoId: string };

const tracks: Track[] = [
  { title: "Phonk Drift 01", artist: "OZecu Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { title: "Phonk Drift 02", artist: "OZecu Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Phonk Drift 03", artist: "OZecu Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { title: "Phonk Drift 04", artist: "OZecu Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { title: "Phonk Drift 05", artist: "OZecu Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { title: "Selam Trabzonuma", artist: "Hayri Yaşar Karagülle", type: "youtube", videoId: "NGJGZvG4Ra8" },
];

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [volume, setVolume] = useState(30);
  const [showVolume, setShowVolume] = useState(false);
  const [visible, setVisible] = useState(true);

  const audioRef = useRef<HTMLAudioElement>(null);
  const ytPlayerRef = useRef<any>(null);
  const ytDivRef = useRef<HTMLDivElement>(null);
  const ytReadyRef = useRef(false);

  const trackIdxRef = useRef(0);
  const volumeRef = useRef(30);
  trackIdxRef.current = trackIdx;
  volumeRef.current = volume;

  const track = tracks[trackIdx];

  // Ref to handle next track from YT callback without stale closure
  const handleNextRef = useRef<() => void>(() => {});

  // Load YT API and create player once
  useEffect(() => {
    if (document.getElementById("yt-iframe-api")) return;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.id = "yt-iframe-api";
    document.body.appendChild(tag);

    (window as any).onYouTubeIframeAPIReady = () => {
      const YT = (window as any).YT;
      if (!YT || !ytDivRef.current || ytPlayerRef.current) return;
      ytPlayerRef.current = new YT.Player(ytDivRef.current, {
        height: "0",
        width: "0",
        playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, modestbranding: 1 },
        events: {
          onReady: () => { ytReadyRef.current = true; },
          onStateChange: (e: any) => {
            const S = (window as any).YT.PlayerState;
            if (e.data === S.PLAYING) setPlaying(true);
            if (e.data === S.PAUSED) setPlaying(false);
            if (e.data === S.ENDED) handleNextRef.current();
          },
        },
      });
    };

    // If API already loaded
    if ((window as any).YT && (window as any).YT.Player) {
      (window as any).onYouTubeIframeAPIReady();
    }
  }, []);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
    if (ytPlayerRef.current && ytReadyRef.current) ytPlayerRef.current.setVolume(volume);
  }, [volume]);

  // When track changes, load new source
  useEffect(() => {
    if (audioRef.current) audioRef.current.pause();
    if (ytPlayerRef.current && ytReadyRef.current) ytPlayerRef.current.pauseVideo();
    setPlaying(false);

    if (track.type === "youtube" && ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.cueVideoById(track.videoId);
    }
  }, [trackIdx]);

  const togglePlay = () => {
    if (track.type === "mp3") {
      const audio = audioRef.current;
      if (!audio) return;
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.volume = volume / 100;
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    } else {
      const yt = ytPlayerRef.current;
      if (!yt || !ytReadyRef.current) return;
      if (playing) {
        yt.pauseVideo();
      } else {
        yt.setVolume(volume);
        yt.playVideo();
      }
    }
  };

  const handleNext = () => {
    const newIdx = (trackIdxRef.current + 1) % tracks.length;
    const newTrack = tracks[newIdx];
    const wasPlaying = playing;

    // Stop current
    if (audioRef.current) audioRef.current.pause();
    if (ytPlayerRef.current && ytReadyRef.current) ytPlayerRef.current.pauseVideo();
    setPlaying(false);
    setTrackIdx(newIdx);

    // Load and play new track
    setTimeout(() => {
      if (newTrack.type === "mp3") {
        const audio = audioRef.current;
        if (audio) {
          audio.volume = volumeRef.current / 100;
          if (wasPlaying) audio.play().then(() => setPlaying(true)).catch(() => {});
        }
      } else {
        const yt = ytPlayerRef.current;
        if (yt && ytReadyRef.current) {
          yt.loadVideoById(newTrack.videoId);
          yt.setVolume(volumeRef.current);
          if (wasPlaying) yt.playVideo();
        }
      }
    }, 150);
  };
  handleNextRef.current = handleNext;

  const closePlayer = () => {
    if (audioRef.current) audioRef.current.pause();
    if (ytPlayerRef.current && ytReadyRef.current) ytPlayerRef.current.pauseVideo();
    setPlaying(false);
    setVisible(false);
  };

  // Auto-start on first user interaction
  useEffect(() => {
    if (playing) return;
    const tryStart = () => {
      if (track.type === "mp3") {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = 0.3;
        audio.play().then(() => { setPlaying(true); setVolume(30); }).catch(() => {});
      }
    };
    window.addEventListener("click", tryStart, { once: true });
    window.addEventListener("scroll", tryStart, { once: true });
    window.addEventListener("touchstart", tryStart, { once: true });
    return () => {
      window.removeEventListener("click", tryStart);
      window.removeEventListener("scroll", tryStart);
      window.removeEventListener("touchstart", tryStart);
    };
  }, [playing, track.type]);

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        aria-label="Müzik oynatıcıyı aç"
        style={{
          position: "fixed", bottom: 100, left: 28, zIndex: 500,
          width: 44, height: 44, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)",
          border: "1px solid #242424", borderRadius: "50%", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <Music size={18} color="#e8161e" />
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed", bottom: 100, left: 28, zIndex: 500,
        display: "flex", alignItems: "center", gap: 8,
        background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)",
        border: "1px solid #242424", borderRadius: 30, padding: "8px 14px 8px 8px",
      }}
    >
      <div ref={ytDivRef} style={{ display: "none" }} />

      {track.type === "mp3" && (
        <audio ref={audioRef} src={track.src} loop={false} onEnded={handleNext} preload="auto" />
      )}

      <button
        onClick={togglePlay}
        aria-label={playing ? "Durdur" : "Çal"}
        style={{
          width: 36, height: 36, background: "#e8161e", border: "none", borderRadius: "50%",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}
      >
        {playing ? <Pause size={14} color="#fff" /> : <Play size={14} color="#fff" />}
      </button>

      <div style={{ maxWidth: 130, overflow: "hidden" }}>
        <div className="font-display" style={{ fontSize: 12, fontWeight: 700, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.2 }}>
          {track.title}
        </div>
        <div style={{ fontSize: 9, color: "#888", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {track.artist}
        </div>
      </div>

      <button
        onClick={handleNext}
        aria-label="Sonraki şarkı"
        style={{ width: 28, height: 28, background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
      >
        <SkipForward size={14} color="#888" />
      </button>

      <button
        onClick={() => setShowVolume((v) => !v)}
        aria-label="Ses"
        style={{ width: 28, height: 28, background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
      >
        {volume === 0 ? <VolumeX size={14} color="#888" /> : <Volume2 size={14} color="#888" />}
      </button>

      {showVolume && (
        <input
          type="range" min={0} max={100} step={5} value={volume}
          onChange={(e) => setVolume(parseInt(e.target.value))}
          style={{ width: 70, accentColor: "#e8161e", cursor: "pointer" }}
        />
      )}

      <button
        onClick={closePlayer}
        aria-label="Kapat"
        style={{
          width: 24, height: 24, background: "transparent", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 2,
        }}
      >
        <X size={14} color="#666" />
      </button>
    </div>
  );
}
