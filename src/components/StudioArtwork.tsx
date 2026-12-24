import React from 'react';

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
    <svg
      viewBox="0 0 220 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gemTop" x1="18" y1="22" x2="88" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c9eeff" />
          <stop offset="100%" stopColor="#69b8ff" />
        </linearGradient>
        <linearGradient id="gemLeft" x1="2" y1="42" x2="46" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8bd0ff" />
          <stop offset="100%" stopColor="#3585f6" />
        </linearGradient>
        <linearGradient id="gemMid" x1="36" y1="48" x2="66" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72bfff" />
          <stop offset="100%" stopColor="#2670ea" />
        </linearGradient>
        <linearGradient id="gemRight" x1="60" y1="44" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4699ff" />
          <stop offset="100%" stopColor="#2258d8" />
        </linearGradient>
        <linearGradient id="arcadeShell" x1="115" y1="6" x2="212" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffaa70" />
          <stop offset="55%" stopColor="#ff7479" />
          <stop offset="100%" stopColor="#f35898" />
        </linearGradient>
        <linearGradient id="arcadeSide" x1="175" y1="12" x2="225" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff95bc" />
          <stop offset="100%" stopColor="#d868c6" />
        </linearGradient>
        <linearGradient id="arcadeScreen" x1="130" y1="30" x2="176" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#263b8a" />
          <stop offset="60%" stopColor="#4f6fd8" />
          <stop offset="100%" stopColor="#9cd7ff" />
        </linearGradient>
        <linearGradient id="arcadeDeck" x1="108" y1="78" x2="180" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffdc7a" />
          <stop offset="100%" stopColor="#ffa559" />
        </linearGradient>
      </defs>

      {/* Ambient shadow */}
      <ellipse cx="52" cy="116" rx="44" ry="12" fill="rgba(53,108,219,0.22)" />
      <ellipse cx="156" cy="118" rx="46" ry="12" fill="rgba(164,74,158,0.22)" />

      {/* Faceted blue crystal */}
      <g transform="translate(-8, 12)">
        <polygon points="18,16 58,10 92,24 64,46 14,40" fill="url(#gemTop)" />
        <polygon points="18,16 14,40 4,48 0,34" fill="#d8f4ff" opacity="0.88" />
        <polygon points="14,40 38,44 48,112 0,68" fill="url(#gemLeft)" />
        <polygon points="38,44 64,46 48,112" fill="url(#gemMid)" />
        <polygon points="64,46 92,24 102,44 48,112" fill="url(#gemRight)" />
        <polygon points="32,20 56,17 62,38 26,35" fill="rgba(255,255,255,0.42)" />
        <line x1="14" y1="40" x2="64" y2="46" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      </g>

      {/* Retro studio arcade object */}
      <g transform="translate(8, 2)">
        {/* Side body */}
        <path
          d="M174 12 L198 18 C205 20 209 27 208 35 L202 82 L205 118 L166 122 L174 12 Z"
          fill="url(#arcadeSide)"
        />
        {/* Front body */}
        <path
          d="M114 26 C115 16 124 8 134 9 L175 12 C183 13 187 21 185 30 L176 80 L182 96 C183 102 180 110 174 114 L164 122 L102 120 L108 82 Z"
          fill="url(#arcadeShell)"
        />
        {/* Marquee top */}
        <rect x="122" y="16" width="54" height="11" rx="4" transform="rotate(6 122 16)" fill="#ffde7d" />
        <rect x="127" y="19" width="26" height="4" rx="2" transform="rotate(6 127 19)" fill="rgba(255,255,255,0.75)" />
        {/* Bezel & screen */}
        <rect x="118" y="34" width="54" height="42" rx="8" transform="rotate(6 118 34)" fill="#ff8f66" />
        <rect x="124" y="39" width="42" height="32" rx="5" transform="rotate(6 124 39)" fill="url(#arcadeScreen)" />
        {/* Screen diagonal shine */}
        <path d="M127 42 L141 43 L127 65 Z" fill="rgba(255,255,255,0.22)" />
        <circle cx="148" cy="54" r="6" fill="rgba(164,225,255,0.35)" />
        {/* Control deck */}
        <path d="M108 82 L166 86 L178 103 C179 107 176 112 170 112 L99 108 C94 108 93 102 96 97 Z" fill="url(#arcadeDeck)" />
        {/* Joystick & buttons */}
        <rect x="115" y="88" width="4" height="12" rx="2" fill="#e55a8b" />
        <circle cx="117" cy="85" r="5" fill="#51a2ff" />
        <circle cx="115.5" cy="83.5" r="1.6" fill="rgba(255,255,255,0.7)" />
        <circle cx="142" cy="96" r="4" fill="#ff5e7d" />
        <circle cx="154" cy="94" r="4" fill="#5caeff" />
        <circle cx="163" cy="100" r="3.6" fill="#6f66ff" />
      </g>
    </svg>
  );
}

function FilmStripSegment({ xOffset }: { xOffset: number }) {
  return (
    <g transform={`translate(${xOffset}, 0)`}>
      {/* Film tape rail */}
      <rect x="0" y="18" width="240" height="58" rx="4" fill="rgba(255,255,255,0.42)" />
      {/* Sprocket holes top & bottom */}
      {[10, 34, 58, 82, 106, 130, 154, 178, 202, 226].map((sx) => (
        <React.Fragment key={sx}>
          <rect x={sx} y="22" width="10" height="5" rx="1.5" fill="rgba(126,112,196,0.28)" />
          <rect x={sx} y="67" width="10" height="5" rx="1.5" fill="rgba(126,112,196,0.28)" />
        </React.Fragment>
      ))}
      {/* Frame 1: Sunset hills */}
      <rect x="6" y="31" width="68" height="32" rx="4" fill="#ffe1ec" />
      <circle cx="52" cy="41" r="7" fill="#ff9bb8" opacity="0.85" />
      <path d="M6 63 L26 44 L44 56 L58 46 L74 63 Z" fill="#f36f9c" opacity="0.45" />
      {/* Frame 2: Sky horizon & pulse orb */}
      <rect x="86" y="31" width="68" height="32" rx="4" fill="#dff3ff" />
      <circle cx="110" cy="44" r="8" fill="#5cb3ff" opacity="0.65" />
      <circle cx="134" cy="48" r="5" fill="#9a88ef" opacity="0.72" />
      <path d="M86 58 Q112 46 154 57 L154 63 L86 63 Z" fill="#46a1ff" opacity="0.35" />
      {/* Frame 3: Lavender motion waves */}
      <rect x="166" y="31" width="68" height="32" rx="4" fill="#ebe4ff" />
      <path d="M166 50 Q186 36 204 49 T234 44 L234 63 L166 63 Z" fill="#9f8df0" opacity="0.48" />
      <polygon points="196,39 211,47 196,55" fill="#ffffff" opacity="0.78" />
    </g>
  );
}

export function VideoMotionArtwork() {
  const uid = React.useId().replace(/:/g, '');
  const camBodyId = `camBody-${uid}`;
  const camTopId = `camTop-${uid}`;
  const lensRimId = `lensRim-${uid}`;
  const playPrismId = `playPrism-${uid}`;
  const lensClipId = `lensClip-${uid}`;
  const sheenGradId = `sheenGrad-${uid}`;
  const beamGradId = `beamGrad-${uid}`;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <svg
        viewBox="0 0 220 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={camBodyId} x1="25" y1="22" x2="146" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff9bc0" />
            <stop offset="48%" stopColor="#f35c8d" />
            <stop offset="100%" stopColor="#cc2d63" />
          </linearGradient>
          <linearGradient id={camTopId} x1="48" y1="16" x2="146" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffc5db" />
            <stop offset="100%" stopColor="#ff88b2" />
          </linearGradient>
          <linearGradient id={lensRimId} x1="88" y1="30" x2="146" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f4dde6" />
            <stop offset="48%" stopColor="#a96c84" />
            <stop offset="100%" stopColor="#522637" />
          </linearGradient>
          <linearGradient id={playPrismId} x1="154" y1="42" x2="218" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f6efff" />
            <stop offset="48%" stopColor="#cabcf6" />
            <stop offset="100%" stopColor="#9483e0" />
          </linearGradient>
          <linearGradient id={sheenGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.78)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id={beamGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.52)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <clipPath id={lensClipId}>
            <ellipse cx="124" cy="59" rx="16.5" ry="18" transform="rotate(-14 124 59)" />
          </clipPath>
        </defs>

        {/* Continuously scrolling angled storyboard film reel behind the camera */}
        <g transform="translate(-10, -4) rotate(-6 110 52)">
          <g className="anim-video-film">
            <FilmStripSegment xOffset={0} />
            <FilmStripSegment xOffset={240} />
          </g>
        </g>

        {/* Sweeping cinematic light beam panning across the scene */}
        <g transform="rotate(-16 110 60)">
          <rect
            x="0"
            y="-20"
            width="62"
            height="170"
            fill={`url(#${beamGradId})`}
            className="anim-video-beam"
          />
        </g>

        {/* Crisp horizontal motion streaks gliding right-to-left */}
        <rect x="0" y="24" width="38" height="2.6" rx="1.3" fill="rgba(255,255,255,0.72)" className="anim-video-streak-a" />
        <rect x="0" y="66" width="52" height="2.4" rx="1.2" fill="rgba(160,144,242,0.5)" className="anim-video-streak-b" />
        <rect x="0" y="96" width="30" height="2.2" rx="1.1" fill="rgba(255,134,178,0.52)" className="anim-video-streak-c" />

        {/* Soft floor shadows synced to camera & play prism float */}
        <ellipse
          cx="95"
          cy="116"
          rx="68"
          ry="11"
          fill="rgba(166,64,108,0.22)"
          className="video-loop-pivot anim-video-shadow-cam"
        />
        <ellipse
          cx="182"
          cy="108"
          rx="34"
          ry="8"
          fill="rgba(116,96,192,0.2)"
          className="video-loop-pivot anim-video-shadow-prism"
        />

        {/* Right tilted lavender play card with dual pulsing motion echoes */}
        <g transform="translate(150, 32) rotate(-14)">
          <g className="video-loop-pivot anim-video-prism">
            <path
              d="M14 12 Q6 16 6 25 L6 56 Q6 66 15 64 L52 48 Q61 43 54 36 L14 12 Z"
              fill="none"
              stroke="rgba(128,108,224,0.68)"
              strokeWidth="2.1"
              className="video-loop-pivot anim-video-ring"
            />
            <path
              d="M14 12 Q6 16 6 25 L6 56 Q6 66 15 64 L52 48 Q61 43 54 36 L14 12 Z"
              fill="none"
              stroke="rgba(154,138,228,0.5)"
              strokeWidth="1.6"
              className="video-loop-pivot anim-video-ring-delay"
            />
            <path
              d="M12 10 Q4 14 4 24 L4 58 Q4 68 14 66 L52 49 Q62 44 54 36 L12 10 Z"
              fill={`url(#${playPrismId})`}
            />
            <path
              d="M15 15 Q9 18 9 25 L9 54 Q9 61 16 59 L48 45 Q55 42 49 36 L15 15 Z"
              fill="rgba(255,255,255,0.44)"
            />
          </g>
        </g>

        {/* Glossy cinema camera with pronounced 3s looping dolly motion */}
        <g transform="translate(8, 2)">
          <g className="video-loop-pivot anim-video-cam">
            {/* Side white triangle emblem on back */}
            <path d="M12 62 L44 50 L36 106 Z" fill="#fff6fa" opacity="0.94" />
            {/* Main body */}
            <path
              d="M34 46 C35 30 48 19 64 20 L118 28 C134 30 144 43 142 60 L135 110 C133 122 122 129 109 127 L48 117 C36 115 28 104 30 92 Z"
              fill={`url(#${camBodyId})`}
            />
            {/* Top bevel */}
            <path
              d="M42 36 C48 24 61 18 76 20 L122 28 C130 30 135 35 137 42 L74 37 Z"
              fill={`url(#${camTopId})`}
              opacity="0.72"
            />
            {/* Lens barrel */}
            <ellipse cx="118" cy="60" rx="28" ry="30" transform="rotate(-14 118 60)" fill={`url(#${lensRimId})`} />
            <ellipse cx="122" cy="59" rx="21" ry="23" transform="rotate(-14 122 59)" fill="#ffd8e7" />
            <ellipse cx="124" cy="59" rx="16.5" ry="18" transform="rotate(-14 124 59)" fill="#2d1722" />
            {/* Aperture iris pulse */}
            <g className="video-loop-pivot anim-video-iris">
              <ellipse cx="125" cy="59" rx="10" ry="11" transform="rotate(-14 125 59)" fill="#15101a" />
              <circle cx="131" cy="64" r="2.6" fill="rgba(165,205,255,0.72)" />
            </g>
            {/* Clipped shutter flash & diagonal sweeping glass reflection sheen */}
            <g clipPath={`url(#${lensClipId})`}>
              <ellipse
                cx="124"
                cy="59"
                rx="18"
                ry="19"
                fill="#ffffff"
                className="video-loop-pivot anim-video-shutter"
              />
              <g transform="rotate(24 124 59)">
                <rect
                  x="114"
                  y="34"
                  width="20"
                  height="52"
                  fill={`url(#${sheenGradId})`}
                  className="anim-video-lens-sweep"
                />
              </g>
            </g>
            {/* Glass reflection highlight */}
            <ellipse cx="121" cy="53" rx="5.5" ry="3.2" transform="rotate(-26 121 53)" fill="rgba(255,255,255,0.75)" />
            {/* Top specular highlight */}
            <ellipse cx="72" cy="36" rx="18" ry="5" transform="rotate(-12 72 36)" fill="rgba(255,255,255,0.38)" />
            {/* High-visibility pulsing recording beacon dot */}
            <circle cx="52" cy="48" r="5.6" fill="rgba(255,59,92,0.35)" className="video-loop-pivot anim-video-rec" />
            <circle cx="52" cy="48" r="2.9" fill="#ff3355" className="video-loop-pivot anim-video-rec" />
            <circle cx="51" cy="47" r="0.9" fill="rgba(255,255,255,0.85)" className="video-loop-pivot anim-video-rec" />
            {/* Front play emboss */}
            <path d="M52 72 L72 86 L50 96 Z" fill="rgba(255,244,249,0.68)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function ImageCollageArtwork() {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="rightPhotoClip">
          <rect x="94" y="8" width="128" height="122" rx="18" />
        </clipPath>
        <clipPath id="leftPhotoClip">
          <rect x="14" y="34" width="126" height="108" rx="18" />
        </clipPath>
        <linearGradient id="skyBackdrop" x1="94" y1="8" x2="210" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6c8094" />
          <stop offset="55%" stopColor="#a39c96" />
          <stop offset="100%" stopColor="#d9b496" />
        </linearGradient>
        <linearGradient id="rockGrad" x1="120" y1="62" x2="220" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a25f3c" />
          <stop offset="52%" stopColor="#6b3722" />
          <stop offset="100%" stopColor="#2e1812" />
        </linearGradient>
        <linearGradient id="portraitSky" x1="18" y1="36" x2="132" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ec5eb" />
          <stop offset="52%" stopColor="#6d9ad1" />
          <stop offset="100%" stopColor="#4f78b4" />
        </linearGradient>
        <linearGradient id="portraitSkin" x1="48" y1="54" x2="88" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8c3ac" />
          <stop offset="100%" stopColor="#be8d74" />
        </linearGradient>
      </defs>

      {/* Right tilted mountain landscape photo card */}
      <g transform="rotate(-12 158 68)">
        <rect x="94" y="8" width="128" height="122" rx="18" fill="url(#skyBackdrop)" />
        <g clipPath="url(#rightPhotoClip)">
          <path d="M90 88 L126 52 L162 78 L194 44 L232 82 L232 135 L90 135 Z" fill="url(#rockGrad)" />
          <path d="M126 52 L144 76 L116 94 L94 86 Z" fill="#c9855a" opacity="0.65" />
          <path d="M194 44 L208 72 L180 86 L162 78 Z" fill="#d99a6e" opacity="0.5" />
          <path d="M98 118 L152 84 L196 108 L226 94 L226 135 L98 135 Z" fill="#3a1f16" />
        </g>
        <rect x="94" y="8" width="128" height="122" rx="18" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
      </g>

      {/* Left tilted editorial portrait card */}
      <g transform="rotate(9 74 88)">
        <rect x="14" y="34" width="126" height="108" rx="18" fill="url(#portraitSky)" />
        <g clipPath="url(#leftPhotoClip)">
          {/* Soft sunlit arch backdrop */}
          <path d="M22 140 V78 C22 54 44 38 72 38 C100 38 122 54 122 78 V140 Z" fill="rgba(255,255,255,0.22)" />
          {/* Sun orb */}
          <circle cx="96" cy="56" r="14" fill="#ffe4cb" opacity="0.9" />
          {/* Editorial bust silhouette in warm dusk tone */}
          <path d="M36 142 C38 112 52 100 72 100 C92 100 106 112 108 142 Z" fill="#1e2a3a" />
          <path d="M52 104 C50 86 58 66 74 66 C90 66 96 86 92 106 Z" fill="#233042" />
          <ellipse cx="73" cy="79" rx="15" ry="18" fill="#ebd0bc" />
          {/* Hair sweep shadow */}
          <path d="M56 76 C56 59 68 53 84 58 C91 61 95 70 92 84 C88 73 80 68 68 68 C62 68 58 72 56 76 Z" fill="#1c2430" />
          <path d="M54 78 C53 92 55 104 60 112 L52 112 C48 100 48 88 54 78 Z" fill="#1c2430" />
          {/* Warm rim light highlight */}
          <path d="M84 68 C89 74 89 84 85 90" stroke="#ffe5cc" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" fill="none" />
          {/* Soft collar accent */}
          <path d="M58 106 L72 124 L86 106" stroke="#d5e5f7" strokeWidth="2.2" fill="none" opacity="0.7" />
        </g>
        <rect x="14" y="34" width="126" height="108" rx="18" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
