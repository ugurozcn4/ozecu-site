import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, Volume2, VolumeX, X, Music } from "lucide-react";

const tracks = [
  { title: "Phonk Drift 01", artist: "OZecu Mix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { title: "Phonk Drift 02", artist: "OZecu Mix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Phonk Drift 03", artist: "OZecu Mix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { title: "Phonk Drift 04", artist: "OZecu Mix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { title: "Phonk Drift 05", artist: "OZecu Mix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { title: "Selam Trabzonuma", artist: "Hayri Yaşar — Kara Gülle", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
];

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [volume, setVolume] = useState(0.3);
  const [showVolume, setShowVolume] = useState(false);
  const [visible, setVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync volume without reloading track
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Auto-start on first user interaction
  useEffect(() => {
    if (playing) return;
    const tryStart = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = 0.3;
      audio.play()
        .then(() => { setPlaying(true); setVolume(0.3); })
        .catch(() => {});
    };
    window.addEventListener("click", tryStart, { once: true });
    window.addEventListener("scroll", tryStart, { once: true });
    window.addEventListener("touchstart", tryStart, { once: true });
    return () => {
      window.removeEventListener("click", tryStart);
      window.removeEventListener("scroll", tryStart);
      window.removeEventListener("touchstart", tryStart);
    };
  }, [playing]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = volume;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const nextTrack = () => {
    const newIdx = (trackIdx + 1) % tracks.length;
    setTrackIdx(newIdx);
    setTimeout(() => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = volume;
      if (playing) audio.play().catch(() => {});
    }, 0);
  };

  const track = tracks[trackIdx];

  const closePlayer = () => {
    const audio = audioRef.current;
    if (audio) audio.pause();
    setPlaying(false);
    setVisible(false);
  };

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        aria-label="Müzik oynatıcıyı aç"
        style={{
          position: "fixed",
          bottom: 100,
          left: 28,
          zIndex: 500,
          width: 44,
          height: 44,
          background: "rgba(10,10,10,0.92)",
          backdropFilter: "blur(12px)",
          border: "1px solid #242424",
          borderRadius: "50%",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Music size={18} color="#e8161e" />
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: 100,
        left: 28,
        zIndex: 500,
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "rgba(10,10,10,0.92)",
        backdropFilter: "blur(12px)",
        border: "1px solid #242424",
        borderRadius: 30,
        padding: "8px 14px 8px 8px",
      }}
    >
      <audio
        ref={audioRef}
        src={track.src}
        loop={false}
        onEnded={nextTrack}
        preload="auto"
      />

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
        onClick={nextTrack}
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
          type="range" min={0} max={1} step={0.05} value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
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
