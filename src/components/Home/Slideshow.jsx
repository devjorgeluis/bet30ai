import { useRef, useState } from "react";
import VideoSlideshow from "/src/assets/video/slideshow.mp4";

const Slideshow = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleEnableSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;
    video.play();
    setIsMuted(false);
  };

  return (
    <div className="w-full mb-2">
      <div className="media-carousel w-full overflow-hidden">
        <div className="relative w-full">
          <div className="media-item relative w-full overflow-hidden lg:h-[500px]">
            <video
              ref={videoRef}
              src={VideoSlideshow}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              className="w-full h-full object-cover mask-gradient max-h-[70vh]"
            >
              Your browser does not support the video tag.
            </video>
            {isMuted && (
              <button
                type="button"
                onClick={handleEnableSound}
                className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-2 text-sm text-white transition hover:bg-black"
              >
                Enable sound
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slideshow;