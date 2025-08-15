import { useRef, useEffect, useState } from "react";

import style from "./VideoPlayer.module.scss";

const VideoPlayer = ({ className, id }: { className?: string; id: string }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlay, setIsPlay] = useState(true);

  const handleClick = () => {
    setIsPlay((prev) => !prev);
  };

  const playVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const pauseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  useEffect(() => {
    playVideo();
  }, []);

  useEffect(() => {
    if (isPlay) {
      playVideo();
    } else {
      pauseVideo();
    }
  });

  return (
    <div className={className || style.videoWrap}>
      <video
        id={id}
        className={style.video}
        ref={videoRef}
        autoPlay
        loop
        muted
        onClick={handleClick}
        controlsList="nodownload"
        playsInline
        onDoubleClick={() => videoRef.current!.requestFullscreen()}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoPlayer;
