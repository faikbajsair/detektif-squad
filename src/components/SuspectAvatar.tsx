"use client";

import { Suspect } from "@/types/game";

interface SuspectAvatarProps {
  suspect: Suspect;
  size?: "md" | "lg";
}

export function SuspectAvatar({ suspect, size = "lg" }: SuspectAvatarProps) {
  const dim = size === "lg" ? "h-14 w-14 rounded-xl" : "h-10 w-10 rounded-lg";

  if (suspect.avatarUrl) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={suspect.avatarUrl}
        alt={suspect.name}
        className={`${dim} shrink-0 border border-amber-500/35 object-cover shadow-md`}
      />
    );
  }

  // Dramatic Noir Silhouette Mugshot Portrait (when custom raster photo is not yet uploaded)
  return (
    <div
      className={`${dim} relative shrink-0 overflow-hidden border border-amber-500/35 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black shadow-md`}
    >
      {/* Subtle mugshot height lines */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 7px, rgba(245,158,11,0.5) 8px)",
        }}
      />
      {/* Noir rim spotlight glow */}
      <div className="absolute -top-3 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-amber-500/25 blur-md" />
      {/* Mysterious silhouette */}
      <svg
        viewBox="0 0 64 64"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="32" cy="23" r="11" fill="#090a0f" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.2" />
        <path
          d="M12 62 C12 44 21 37 32 37 C43 37 52 44 52 62 Z"
          fill="#090a0f"
          stroke="#f59e0b"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      </svg>
      <span className="absolute bottom-0.5 right-1 z-20 rounded bg-black/75 px-1 font-mono text-[9px] font-black text-amber-300">
        {suspect.initials}
      </span>
    </div>
  );
}
