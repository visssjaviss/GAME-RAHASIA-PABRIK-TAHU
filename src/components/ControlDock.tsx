import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Flashlight,
  Lock,
  RotateCcw,
  RotateCw,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ClueItem, InteractableTarget, RoomLevel } from '../types/game';
import { MobileMoveInput } from './ThreeViewport';

interface ControlDockProps {
  level: RoomLevel;
  collectedClueIds: string[];
  isDoorUnlocked: boolean;
  flashlightOn: boolean;
  muted: boolean;
  dockCollapsed: boolean;
  hoverTarget: InteractableTarget | null;
  mobileInputRef: React.MutableRefObject<MobileMoveInput>;
  onToggleDock: () => void;
  onToggleFlashlight: () => void;
  onToggleMute: () => void;
  onResetPosition: () => void;
  onOpenClue: (clue: ClueItem) => void;
  onOpenDoorQuiz: () => void;
  onOpenNotebook: () => void;
}

export const ControlDock: React.FC<ControlDockProps> = ({
  level,
  collectedClueIds,
  isDoorUnlocked,
  flashlightOn,
  muted,
  dockCollapsed,
  hoverTarget,
  mobileInputRef,
  onToggleDock,
  onToggleFlashlight,
  onToggleMute,
  onResetPosition,
  onOpenClue,
  onOpenDoorQuiz,
  onOpenNotebook,
}) => {
  const roomCollectedCount = level.clues.filter((c) => collectedClueIds.includes(c.id)).length;
  const allCluesFound = roomCollectedCount === level.clues.length;

  const setMove = (forward: number, turn: number) => {
    mobileInputRef.current.forward = forward;
    mobileInputRef.current.turn = turn;
  };

  return (
    <>
      {/* Minimal Top HUD (Single clean row, zero side-panel clutter) */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-20 px-4 py-3 flex items-center justify-between gap-4">
        <div className="pointer-events-auto bg-[#0B101B]/92 border border-white/15 rounded-lg px-4 py-2 shadow-lg">
          <div className="font-display text-sm sm:text-base font-bold text-white whitespace-nowrap">
            Sekolah Misteri: Rahasia Pabrik Tahu
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5 flex-wrap">
            <span className="font-mono-tabular text-amber-400 font-semibold">
              Level {level.levelNumber}/5
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{level.roomName}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono-tabular">
              Petunjuk {roomCollectedCount}/2
            </span>
          </div>
        </div>

        <div className="hidden md:block pointer-events-auto bg-[#0B101B]/92 border border-white/15 rounded-lg px-4 py-2 shadow-lg text-right max-w-sm">
          <div className="text-xs font-semibold text-amber-400">Misi Ruangan</div>
          <div className="text-xs text-slate-200 mt-0.5">
            {isDoorUnlocked
              ? 'Pintu sudah terbuka! Klik pintu atau tombol di bawah untuk lanjut.'
              : allCluesFound
              ? 'Semua catatan ditemukan! Periksa pintu terkunci di depan ruangan.'
              : 'Jelajahi ruangan & klik 2 item materi yang bersinar.'}
          </div>
        </div>
      </div>

      {/* Center subtle aiming crosshair */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
      >
        <div className="w-2 h-2 rounded-full border border-amber-300/60 bg-amber-300/20" />
      </div>

      {/* Bottom-Center Collapsible Control Dock */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-[min(940px,95vw)] pointer-events-none">
        {/* Hover raycast target prompt */}
        {hoverTarget && (
          <div className="mb-2 px-3.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold shadow-lg">
            {hoverTarget.label}
          </div>
        )}

        {/* Collapse / Expand toggle */}
        <button
          type="button"
          onClick={onToggleDock}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0B101B]/95 border border-white/15 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tampilkan Kontrol</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sembunyikan Kontrol</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto w-full bg-[#0B101B]/95 border border-white/15 rounded-xl px-4 py-3 shadow-2xl space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Current Room Clue Slots + Door Action */}
              <div className="flex flex-wrap items-center gap-2">
                {level.clues.map((clue, idx) => {
                  const found = collectedClueIds.includes(clue.id);
                  return (
                    <button
                      key={clue.id}
                      type="button"
                      disabled={!found}
                      onClick={() => found && onOpenClue(clue)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        found
                          ? 'bg-amber-500/15 border-amber-400/60 text-amber-200 hover:bg-amber-500/25'
                          : 'bg-slate-900 border-slate-700 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {found ? `Catatan ${idx + 1}: ${clue.title}` : `Item ${idx + 1}: Belum Ditemukan`}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={onOpenDoorQuiz}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    isDoorUnlocked
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      : allCluesFound
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                      : 'bg-slate-800 text-slate-200 border border-slate-600 hover:bg-slate-700'
                  }`}
                >
                  {isDoorUnlocked ? (
                    <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isDoorUnlocked ? 'Masuk Level Berikutnya' : 'Periksa Pintu'}</span>
                </button>
              </div>

              {/* Utility Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenNotebook}
                  title="Buka Buku Saku Materi"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  <span>Buku Saku</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleFlashlight}
                  title="Nyalakan/Matikan Senter (F)"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    flashlightOn
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  <Flashlight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Senter</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                  title={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                  className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={onResetPosition}
                  aria-label="Reset posisi kamera"
                  title="Kembali ke Tengah Ruangan (R)"
                  className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Navigation Help + Touch/Mouse Step Pad */}
            <div className="pt-2 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                WASD / Panah: Jalan · Seret layar: Lihat sekitar · Klik item bersinar atau pintu untuk berinteraksi
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Putar kiri"
                  onPointerDown={() => setMove(0, -1)}
                  onPointerUp={() => setMove(0, 0)}
                  onPointerLeave={() => setMove(0, 0)}
                  className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 active:bg-amber-500 active:text-slate-950"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Jalan maju"
                  onPointerDown={() => setMove(1, 0)}
                  onPointerUp={() => setMove(0, 0)}
                  onPointerLeave={() => setMove(0, 0)}
                  className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 active:bg-amber-500 active:text-slate-950"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Jalan mundur"
                  onPointerDown={() => setMove(-1, 0)}
                  onPointerUp={() => setMove(0, 0)}
                  onPointerLeave={() => setMove(0, 0)}
                  className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 active:bg-amber-500 active:text-slate-950"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Putar kanan"
                  onPointerDown={() => setMove(0, 1)}
                  onPointerUp={() => setMove(0, 0)}
                  onPointerLeave={() => setMove(0, 0)}
                  className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 active:bg-amber-500 active:text-slate-950"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
