"use client";

import { useState } from "react";
import { MapRoomInfo } from "@/types/game";
import { Lock, Skull, DoorOpen, ShieldAlert } from "lucide-react";

interface InteractiveMapProps {
  rooms: MapRoomInfo[];
  onPinClue?: (excerpt: string) => void;
}

export function InteractiveMap({ rooms, onPinClue }: InteractiveMapProps) {
  const [selectedId, setSelectedId] = useState<string>("dressing-room");
  const selected = rooms.find((r) => r.id === selectedId) ?? rooms[0];

  const getRoom = (id: string) => rooms.find((r) => r.id === id);

  const RoomTile = ({
    id,
    label,
    className = "",
  }: {
    id: string;
    label: string;
    className?: string;
  }) => {
    const info = getRoom(id);
    const isSelected = selectedId === id;
    const isCrime = info?.isCrimeScene;
    const isSealed = info?.isSealed;

    return (
      <button
        type="button"
        onClick={() => setSelectedId(id)}
        className={`relative flex flex-col items-center justify-center rounded-lg border p-2 text-center transition-all active:scale-95 ${
          isSelected
            ? "border-amber-400 bg-amber-500/20 ring-2 ring-amber-400/50"
            : isCrime
              ? "border-red-500/70 bg-red-950/50 hover:bg-red-950/70"
              : isSealed
                ? "border-orange-500/60 bg-orange-950/40 hover:bg-orange-950/60"
                : "border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800"
        } ${className}`}
      >
        <span className="text-[11px] font-bold leading-tight text-zinc-100">
          {label}
        </span>
        {isCrime && (
          <span className="mt-1 inline-flex items-center gap-0.5 rounded bg-red-600/90 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
            <Skull className="h-2.5 w-2.5" /> TKP
          </span>
        )}
        {isSealed && (
          <span className="mt-1 inline-flex items-center gap-0.5 rounded bg-orange-600/90 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
            <Lock className="h-2.5 w-2.5" /> DISEGEL
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-[11px]">
        <span className="font-semibold text-zinc-300">
          Ketuk ruangan untuk inspeksi pintu:
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <span className="h-2 w-3 rounded-sm bg-emerald-500" /> Pintu Biasa
          </span>
          <span className="inline-flex items-center gap-1 text-red-400">
            <span className="h-2 w-3 rounded-sm bg-red-500" /> Wajib Keycard
          </span>
        </div>
      </div>

      {/* Visual Floorplan Grid mirroring Deceptive Demise Page 12 */}
      <div className="rounded-xl border border-zinc-800 bg-[#0d1017] p-3">
        {/* Row 1: Dressing Room */}
        <div className="grid grid-cols-4 gap-1.5">
          <div />
          <div />
          <RoomTile id="dressing-room" label="Dressing Room" className="h-16" />
          <div />
        </div>

        {/* Connector Dressing -> Screening */}
        <div className="grid grid-cols-4">
          <div />
          <div />
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-emerald-500" title="Pintu Hijau" />
          </div>
          <div />
        </div>

        {/* Row 2: Director's Office, Art Dept, Screening Room */}
        <div className="grid grid-cols-4 gap-1.5">
          <RoomTile id="directors-office" label="Director's Office" className="h-16" />
          <RoomTile id="art-dept" label="Art Dept (Sarung Tangan)" className="h-16" />
          <RoomTile id="screening-room" label="Screening Room" className="h-16" />
          <div />
        </div>

        {/* Connector Row 2 -> Row 3 */}
        <div className="grid grid-cols-4">
          <div />
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-emerald-500" title="Pintu Hijau" />
          </div>
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-emerald-500" title="Pintu Hijau" />
          </div>
          <div />
        </div>

        {/* Row 3: Makeup & Wardrobe, Set Design Workshop, Lunch Room */}
        <div className="grid grid-cols-4 gap-1.5">
          <RoomTile
            id="makeup-wardrobe"
            label="Makeup & Wardrobe"
            className="col-span-2 h-16"
          />
          <RoomTile id="workshop" label="Set Design Workshop" className="h-16" />
          <RoomTile id="studio-4" label="Lunch / Area Atas" className="h-16 opacity-60" />
        </div>

        {/* RED KEYCARD DOOR between Makeup & Studio 1 */}
        <div className="grid grid-cols-4">
          <div className="col-span-2 flex items-center justify-center gap-1 py-1">
            <div className="h-2.5 w-8 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            <span className="text-[9px] font-bold uppercase text-red-400">
              KEYCARD
            </span>
          </div>
          <div />
          <div />
        </div>

        {/* Row 4: Security, Studio 1, [RED DOOR], Studio 3, Studio 4 */}
        <div className="grid grid-cols-4 gap-1.5">
          <RoomTile id="security" label="Security" className="h-16" />
          <div className="relative">
            <RoomTile id="studio-1" label="Studio 1" className="h-16 w-full" />
            <div
              className="absolute -right-1.5 top-1/2 z-10 h-6 w-2 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]"
              title="Pintu Merah Wajib Keycard antara Studio 1 & Studio 3"
            />
          </div>
          <RoomTile id="studio-3" label="Studio 3" className="h-16" />
          <RoomTile id="studio-4" label="Studio 4" className="h-16" />
        </div>

        {/* Connector Row 4 -> Row 5 */}
        <div className="grid grid-cols-4">
          <div />
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex justify-center py-0.5">
            <div className="h-2 w-5 rounded-full bg-red-500" title="Pintu Merah ke Control Room" />
          </div>
        </div>

        {/* Row 5: Studio 2 (Sealed), Control Room */}
        <div className="grid grid-cols-4 gap-1.5">
          <div />
          <RoomTile id="studio-2" label="Studio 2 (Piroteknik)" className="col-span-2 h-14" />
          <RoomTile id="control-room" label="Control Room" className="h-14" />
        </div>
      </div>

      {/* Selected Room Detail Card */}
      {selected && (
        <div className="rounded-xl border border-amber-500/30 bg-zinc-900/95 p-3.5 text-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-bold text-amber-300">{selected.name}</h4>
              {selected.statusNote && (
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {selected.statusNote}
                </p>
              )}
            </div>
            {onPinClue && selected.statusNote && (
              <button
                type="button"
                onClick={() =>
                  onPinClue(`[Denah: ${selected.name}] ${selected.statusNote}`)
                }
                className="shrink-0 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 active:scale-95"
              >
                Sematkan
              </button>
            )}
          </div>

          <div className="mt-3 space-y-1.5 border-t border-zinc-800 pt-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Akses Pintu Terhubung:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selected.connectedDoors.map((door, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium ${
                    door.type === "red"
                      ? "border-red-500/40 bg-red-500/15 text-red-200"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {door.type === "red" ? (
                    <ShieldAlert className="h-3 w-3 text-red-400" />
                  ) : (
                    <DoorOpen className="h-3 w-3 text-emerald-400" />
                  )}
                  Ke {door.to} {door.note ? `(${door.note})` : ""}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
