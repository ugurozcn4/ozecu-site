import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, SkipForward, Volume2, VolumeX, X, Music } from "lucide-react";

type Track =
  | { title: string; artist: string; type: "mp3"; src: string }
  | { title: string; artist: string; type: "youtube"; videoId: string };

const tracks: Track[] = [
  { title: "Phonk Drift 01", artist: "OZECU Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { title: "Phonk Drift 02", artist: "OZECU Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Phonk Drift 03", artist: "OZECU Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { title: "Phonk Drift 04", artist: "OZECU Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { title: "Phonk Drift 05", artist: "OZECU Mix", type: "mp3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { title: "Selam Trabzonuma", artist: "Hayri Yaşar Karagülle", type: "youtube", videoId: "NGJGZvG4Ra8" },
];

function ytCommand(iframe: HTMLIFrameElement | null, func: string, args: unknown[] = []) {
  if (!iframe || !iframe.contentWindow) return;
  iframe.contentWindow.postMessage(
    JSON.stringify({ event: "command", func, args }),
    "*"
  );
}

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [volume, setVolume] = useState(30);
  const [showVolume, setShowVolume] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia("(max-width: 600px)").matches : false
  );

  const audioRef = useRef<HTMLAudioElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const trackIdxRef = useRef(0);
  const playingRef = useRef(false);
  const volumeRef = useRef(30);
  trackIdxRef.current = trackIdx;
  playingRef.current = playing;
  volumeRef.current = volume;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const track = tracks[trackIdx];

  const nextTrack = useCallback(() => {
    const newIdx = (trackIdxRef.current + 1) % tracks.length;
    setTrackIdx(newIdx);
    // playing state will be handled by the track-change effect
  }, []);

  // Listen for YouTube state changes via postMessage
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.origin !== "https://www.youtube.com") return;
      let data: any;
      try { data = JSON.parse(e.data); } catch { return; }
      if (data.event === "onStateChange") {
        // 1=playing, 2=paused, 0=ended
        if (data.info === 1) setPlaying(true);
        else if (data.info === 2) setPlaying(false);
        else if (data.info === 0) nextTrack();
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [nextTrack]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
    if (track.type === "youtube") {
      ytCommand(iframeRef.current, "setVolume", [volume]);
    }
  }, [volume, track.type]);

  // When track changes: stop everything, load new source
  useEffect(() => {
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    // YouTube iframe src change handles stopping automatically
  }, [trackIdx]);

  // When playing state changes, send commands
  useEffect(() => {
    if (track.type === "youtube") {
      if (playing) {
        ytCommand(iframeRef.current, "playVideo");
        ytCommand(iframeRef.current, "setVolume", [volumeRef.current]);
      } else {
        ytCommand(iframeRef.current, "pauseVideo");
      }
    }
  }, [playing, track.type]);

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
      setPlaying((p) => !p);
    }
  };

  const handleNext = () => {
    const wasPlaying = playingRef.current;
    const newIdx = (trackIdxRef.current + 1) % tracks.length;
    const newTrack = tracks[newIdx];
    setPlaying(false);
    setTrackIdx(newIdx);

    if (wasPlaying) {
      setTimeout(() => {
        if (newTrack.type === "mp3") {
          const audio = audioRef.current;
          if (audio) {
            audio.volume = volumeRef.current / 100;
            audio.play().then(() => setPlaying(true)).catch(() => {});
          }
        } else {
          // For YouTube, the iframe src change + playing state will trigger playback
          setPlaying(true);
        }
      }, 200);
    }
  };

  // Auto-start first phonk song on first user interaction (browsers block pure autoplay)
  const autoStartedRef = useRef(false);
  useEffect(() => {
    if (autoStartedRef.current) return;
    const tryStart = () => {
      if (autoStartedRef.current) return;
      autoStartedRef.current = true;
      const audio = audioRef.current;
      if (audio) {
        audio.volume = volumeRef.current / 100;
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    };
    window.addEventListener("click", tryStart, { once: true });
    window.addEventListener("scroll", tryStart, { once: true });
    window.addEventListener("touchstart", tryStart, { once: true });
    window.addEventListener("keydown", tryStart, { once: true });
    return () => {
      window.removeEventListener("click", tryStart);
      window.removeEventListener("scroll", tryStart);
      window.removeEventListener("touchstart", tryStart);
      window.removeEventListener("keydown", tryStart);
    };
  }, []);

  const closePlayer = () => {
    if (audioRef.current) audioRef.current.pause();
    if (track.type === "youtube") ytCommand(iframeRef.current, "pauseVideo");
    setPlaying(false);
    setVisible(false);
  };

  // Build YouTube iframe src
  const ytSrc = track.type === "youtube"
    ? `https://www.youtube.com/embed/${track.videoId}?enablejsapi=1&controls=0&disablekb=1&fs=0&modestbranding=1&playsinline=1&origin=${encodeURIComponent(window.location.origin)}`
    : undefined;

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        aria-label="Müzik oynatıcıyı aç"
        style={{
          position: "fixed", bottom: isMobile ? 16 : 100, left: isMobile ? 16 : 28, zIndex: 500,
          width: 40, height: 40, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)",
          border: "1px solid #242424", borderRadius: "50%", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <Music size={16} color="#e8161e" />
      </button>
    );
  }

  // Mobile compact layout: a small floating pill
  if (isMobile) {
    return (
      <div
        style={{
          position: "fixed", bottom: 16, left: 16, zIndex: 500,
          display: "flex", alignItems: "center", gap: 6,
          background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)",
          border: "1px solid #242424", borderRadius: 26, padding: "6px 8px 6px 6px",
        }}
      >
        {track.type === "youtube" && (
          <iframe
            ref={iframeRef}
            src={ytSrc}
            style={{ position: "fixed", left: -9999, top: -9999, width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none" }}
            allow="autoplay; encrypted-media"
            title="youtube-audio"
          />
        )}

        {track.type === "mp3" && (
          <audio ref={audioRef} src={track.src} loop={false} onEnded={nextTrack} preload="auto" />
        )}

        <button
          onClick={togglePlay}
          aria-label={playing ? "Durdur" : "Çal"}
          style={{
            width: 30, height: 30, background: "#e8161e", border: "none", borderRadius: "50%",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}
        >
          {playing ? <Pause size={12} color="#fff" /> : <Play size={12} color="#fff" />}
        </button>

        <button
          onClick={handleNext}
          aria-label="Sonraki şarkı"
          style={{ width: 24, height: 24, background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
        >
          <SkipForward size={12} color="#888" />
        </button>

        <button
          onClick={() => setShowVolume((v) => !v)}
          aria-label="Ses"
          style={{ width: 24, height: 24, background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
        >
          {volume === 0 ? <VolumeX size={12} color="#888" /> : <Volume2 size={12} color="#888" />}
        </button>

        {showVolume && (
          <input
            type="range" min={0} max={100} step={5} value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            style={{ width: 56, accentColor: "#e8161e", cursor: "pointer" }}
          />
        )}

        <button
          onClick={closePlayer}
          aria-label="Kapat"
          style={{
            width: 22, height: 22, background: "transparent", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 1,
          }}
        >
          <X size={12} color="#666" />
        </button>
      </div>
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
      {/* Hidden YouTube iframe — off-screen, NOT display:none */}
      {track.type === "youtube" && (
        <iframe
          ref={iframeRef}
          src={ytSrc}
          style={{ position: "fixed", left: -9999, top: -9999, width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none" }}
          allow="autoplay; encrypted-media"
          title="youtube-audio"
        />
      )}

      {track.type === "mp3" && (
        <audio ref={audioRef} src={track.src} loop={false} onEnded={nextTrack} preload="auto" />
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
