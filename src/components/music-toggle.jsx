import { useRef, useState } from "react";
import "../style/footer.scss";

const MusicToggle = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

     audioRef.current.volume = 0.3;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <>
    <div className="music-toggle">
        <p>Hymne confrerie des grands vinaigriers xuclatap :</p>
        <button onClick={toggleMusic}>
             {isPlaying ? "❚❚" : "▶︎"}
        </button>
    </div>
      <audio
        ref={audioRef}
        src="/music/ambiance-xuclatap.mp3"
        loop
      />
    </>
  );
};

export default MusicToggle;
