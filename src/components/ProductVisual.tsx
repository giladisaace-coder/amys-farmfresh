import React, { useRef, useState } from 'react';
import { Sparkles, Droplets, ShieldAlert, Play, Pause } from 'lucide-react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  isBulkSelected?: boolean;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  isBulkSelected = false,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activePhoto =
    isBulkSelected && product.bulkImage ? product.bulkImage : product.image;

  const toggleVideoPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  if (product.video && !videoFailed) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F5F2EA] ${className}`}
      >
        <video
          ref={videoRef}
          src={product.video}
          autoPlay
          loop
          muted
          playsInline
          aria-label={`${product.name} — Amy's FarmFresh product video`}
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C241E]/25 via-transparent to-transparent"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={isPlaying ? `Pause ${product.name} video` : `Play ${product.name} video`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1C241E]/75 text-[#FAF8F3] text-xs font-medium backdrop-blur-xs hover:bg-[#1C241E] transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    );
  }

  if (activePhoto && !imgFailed) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F5F2EA] ${className}`}
      >
        <img
          src={activePhoto}
          alt={`${product.name} — Amy's FarmFresh`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] ${
            !product.inStock ? 'grayscale opacity-75' : ''
          }`}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C241E]/15 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F5F2EA] via-[#FAF8F3] to-[#EAE4D5] p-6 overflow-hidden ${className}`}
    >
      <BottleIllustration
        type={product.illustrationKey || 'air-freshener'}
        inStock={product.inStock}
        label={product.category}
      />
    </div>
  );
};

interface BottleIllustrationProps {
  type: 'air-freshener' | 'bleach' | 'glass-cleaner' | 'disinfectant';
  inStock: boolean;
  label: string;
}

const BottleIllustration: React.FC<BottleIllustrationProps> = ({
  type,
  inStock,
  label,
}) => {
  if (type === 'air-freshener') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="w-full h-full max-w-[230px] max-h-[190px]"
        role="img"
        aria-label={`Amy's FarmFresh ${label} bottle`}
      >
        <defs>
          <linearGradient id="afBottle" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B824E" />
            <stop offset="100%" stopColor="#1F4E2B" />
          </linearGradient>
          <linearGradient id="afMist" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2E6F40" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2E6F40" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="182" rx="48" ry="7" fill="#1C241E" opacity="0.1" />
        {/* Fine mist arc */}
        <path
          d="M138 42 L198 20 L198 64 Z"
          fill="url(#afMist)"
        />
        <circle cx="164" cy="38" r="2" fill="#2E6F40" opacity="0.45" />
        <circle cx="176" cy="31" r="1.5" fill="#2E6F40" opacity="0.35" />
        <circle cx="182" cy="48" r="2" fill="#2E6F40" opacity="0.3" />
        {/* Trigger spray head */}
        <path
          d="M96 36 H134 L138 44 H122 L120 56 H100 L102 44 H92 Z"
          fill="#FAF8F3"
          stroke="#1F4E2B"
          strokeWidth="2"
        />
        <rect x="101" y="54" width="18" height="10" rx="2" fill="#1F4E2B" />
        {/* Bottle body */}
        <path
          d="M84 82 C84 70 96 64 110 64 C124 64 136 70 136 82 L140 166 C140 174 134 178 126 178 H94 C86 178 80 174 80 166 Z"
          fill="url(#afBottle)"
        />
        {/* Label */}
        <rect
          x="88"
          y="94"
          width="44"
          height="58"
          rx="4"
          fill="#FAF8F3"
        />
        <text
          x="110"
          y="112"
          textAnchor="middle"
          fill="#1F4E2B"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          AMY&apos;S
        </text>
        <text
          x="110"
          y="122"
          textAnchor="middle"
          fill="#2E6F40"
          fontSize="6.5"
          fontWeight="600"
        >
          FarmFresh
        </text>
        <line x1="96" y1="128" x2="124" y2="128" stroke="#E4DFD3" strokeWidth="1" />
        <text
          x="110"
          y="140"
          textAnchor="middle"
          fill="#1C241E"
          fontSize="6"
          fontWeight="600"
        >
          AIR FRESHENER
        </text>
      </svg>
    );
  }

  if (type === 'bleach') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="w-full h-full max-w-[230px] max-h-[190px]"
        role="img"
        aria-label={`Amy's FarmFresh ${label} bottle`}
      >
        <defs>
          <linearGradient id="blBottle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EAE6DA" />
          </linearGradient>
        </defs>
        <ellipse cx="120" cy="182" rx="52" ry="7" fill="#1C241E" opacity="0.1" />
        {/* Cap */}
        <rect x="108" y="28" width="24" height="16" rx="3" fill="#2E6F40" />
        {/* Jug body */}
        <path
          d="M104 44 H136 L154 68 C158 74 160 82 160 90 V166 C160 174 154 178 146 178 H94 C86 178 80 174 80 166 V90 C80 82 82 74 86 68 Z"
          fill="url(#blBottle)"
          stroke="#D7D0BF"
          strokeWidth="2"
        />
        {/* Handle cutout */}
        <path
          d="M134 62 H142 C146 62 148 66 148 72 V88 C148 92 145 94 140 94 H134 Z"
          fill="#F5F2EA"
          stroke="#D7D0BF"
          strokeWidth="1.5"
        />
        {/* Label */}
        <rect
          x="90"
          y="96"
          width="58"
          height="60"
          rx="4"
          fill="#2E6F40"
        />
        <text
          x="119"
          y="114"
          textAnchor="middle"
          fill="#FAF8F3"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          AMY&apos;S
        </text>
        <text
          x="119"
          y="124"
          textAnchor="middle"
          fill="#DCEADF"
          fontSize="6.5"
          fontWeight="600"
        >
          FarmFresh
        </text>
        <rect x="97" y="131" width="44" height="14" rx="2" fill="#FAF8F3" />
        <text
          x="119"
          y="141"
          textAnchor="middle"
          fill="#1F4E2B"
          fontSize="7"
          fontWeight="700"
        >
          BLEACH
        </text>
      </svg>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 opacity-80">
      <div className="w-16 h-16 rounded-2xl border border-[#D7D0BF] bg-[#FAF8F3] flex items-center justify-center text-[#4A574D]">
        {!inStock ? (
          <ShieldAlert className="w-7 h-7" strokeWidth={1.6} />
        ) : type === 'glass-cleaner' ? (
          <Sparkles className="w-7 h-7" strokeWidth={1.6} />
        ) : (
          <Droplets className="w-7 h-7" strokeWidth={1.6} />
        )}
      </div>
      <div className="space-y-0.5">
        <p className="font-display text-base font-semibold text-[#1C241E]">
          {label}
        </p>
        <p className="text-xs text-[#4A574D]">
          {inStock ? "Amy's FarmFresh" : 'Restocking Batch in Port Harcourt'}
        </p>
      </div>
    </div>
  );
};
