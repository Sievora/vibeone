import { useEffect, useRef, useState } from 'react';
import studioObjectHero from '../assets/images/studio_object_hero_1798473362020.jpg';
import humanoidVideoPoster from '../assets/images/humanoid_video_hero_1798473361856.jpg';
import editorialImageHero from '../assets/images/editorial_image_hero_1798473362487.jpg';

export function BrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sievoraMarkBg" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4381ff" />
          <stop offset="100%" stopColor="#1e4de0" />
        </linearGradient>
      </defs>
      <rect width="28" height="28" rx="8" fill="url(#sievoraMarkBg)" />
      <path
        d="M17.8 9.2a6 6 0 1 0 0 9.6"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="18.2" cy="14" r="1.7" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
}

export function SparkleEmblem({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sparkle-glow ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mainStarGrad" x1="12" y1="10" x2="36" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72ccff" />
          <stop offset="48%" stopColor="#2f99ff" />
          <stop offset="100%" stopColor="#1e75eb" />
        </linearGradient>
        <linearGradient id="miniStarGrad" x1="34" y1="6" x2="46" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ce0ff" />
          <stop offset="100%" stopColor="#44a8ff" />
        </linearGradient>
      </defs>
      <path
        d="M23 9C24.2 18.6 27.9 22.8 39 24.4C27.9 26 24.2 30.2 23 39.8C21.8 30.2 18.1 26 7 24.4C18.1 22.8 21.8 18.6 23 9Z"
        fill="url(#mainStarGrad)"
        transform="translate(0 4)"
      />
      <path
        d="M39 7C39.6 11.4 41.3 13.1 45.6 13.7C41.3 14.3 39.6 16 39 20.4C38.4 16 36.7 14.3 32.4 13.7C36.7 13.1 38.4 11.4 39 7Z"
        fill="url(#miniStarGrad)"
        transform="translate(-1 3)"
      />
      <path
        d="M23 14.2C23.8 19.6 25.8 22.5 31.8 24.1"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.2"
        strokeLinecap="round"
        transform="translate(0 4)"
      />
    </svg>
  );
}

export function StudioAvatar({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="avatarBg" x1="12" y1="6" x2="68" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e5e8ee" />
          <stop offset="55%" stopColor="#d1d5de" />
          <stop offset="100%" stopColor="#b8bfcc" />
        </linearGradient>
        <linearGradient id="avatarSuit" x1="22" y1="50" x2="60" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e222b" />
          <stop offset="100%" stopColor="#111317" />
        </linearGradient>
        <linearGradient id="avatarSkin" x1="30" y1="20" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f2dfd4" />
          <stop offset="100%" stopColor="#d6b4a2" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" fill="url(#avatarBg)" />
      {/* Soft studio rim halo */}
      <circle cx="30" cy="24" r="22" fill="rgba(255,255,255,0.45)" />
      {/* Shoulders */}
      <path d="M16 84C19 64 29 56 41 56C53 56 62 64 65 84H16Z" fill="url(#avatarSuit)" />
      {/* Neck */}
      <path d="M35 46L35 61C38.5 64 43.5 64 47 60V46H35Z" fill="#d9b7a5" />
      <path d="M35 50C38.5 53 43 53 47 49V46H35V50Z" fill="rgba(120,80,68,0.18)" />
      {/* Hair back */}
      <ellipse cx="52" cy="36" rx="9" ry="11" fill="#1b1e25" />
      {/* Minimal sculptural head */}
      <ellipse cx="39" cy="35" rx="13" ry="15.5" fill="url(#avatarSkin)" transform="rotate(-3 39 35)" />
      {/* Hairline contour */}
      <path
        d="M26 33C26 20 35 15 45 18C52 20 55 27 53 36C49 28 43 24 35 25C30 25.5 27.5 28.5 26 33Z"
        fill="#1a1d24"
      />
      {/* Crisp studio light accent */}
      <path d="M29 58L41 72L52 58" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none" />
      {/* Initial monogram badge subtle glint */}
      <circle cx="34" cy="33" r="0" fill="none" />
    </svg>
  );
}

export function Object3DArtwork() {
  return (
    <img
      src={studioObjectHero}
      alt=""
      aria-hidden="true"
      loading="eager"
      className="w-full h-full object-cover object-center select-none pointer-events-none"
    />
  );
}

export function VideoMotionArtwork() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
    } else if (!prefersReduced && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        src="/assets/humanoid-video-loop.mp4"
        poster={humanoidVideoPoster}
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="w-full h-full object-cover object-[center_22%] select-none pointer-events-none"
      />
      {/* Subtle soft-glass light sheen sweeping over the playing clip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#c7eaff]/10 via-transparent to-[#e8d9ff]/18"
      />
    </div>
  );
}

export function ImageCollageArtwork() {
  return (
    <img
      src={editorialImageHero}
      alt=""
      aria-hidden="true"
      loading="eager"
      className="w-full h-full object-cover object-center select-none pointer-events-none"
    />
  );
}
