import React from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { GAME_LEVELS } from '../data/levels';
import { ClueItem, RoomLevel } from '../types/game';

interface NotebookModalProps {
  collectedClueIds: string[];
  currentLevelIndex: number;
  onSelectClue: (clue: ClueItem, level: RoomLevel) => void;
  onClose: () => void;
}

export const NotebookModal: React.FC<NotebookModalProps> = ({
  collectedClueIds,
  currentLevelIndex,
  onSelectClue,
  onClose,
}) => {
  const totalCollected = collectedClueIds.length;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-modal-title"
    >
      <div className="w-full max-w-2xl bg-[#111827] text-slate-100 rounded-xl border border-slate-700 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
        <div className="px-6 py-4 bg-[#0B101B] border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Buku Saku Peneliti IPA</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono-tabular text-slate-300">{totalCollected}/10 Catatan Terkumpul</span>
            </div>
            <h2 id="notebook-modal-title" className="font-display text-xl font-bold text-white">
              Catatan Materi Pembuatan Tahu
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup buku catatan"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto custom-scroll">
          {GAME_LEVELS.map((lvl, idx) => {
            const isReached = idx <= currentLevelIndex;
            return (
              <div
                key={lvl.id}
                className="rounded-lg bg-[#1A2234] border border-slate-700/80 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-white">
                    Level {lvl.levelNumber}. {lvl.roomName}
                  </div>
                  <span className="text-xs text-slate-400">
                    {lvl.tofuStage}
                  </span>
                </div>

                {!isReached ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500 py-1">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ruangan belum dimasuki</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {lvl.clues.map((clue) => {
                      const found = collectedClueIds.includes(clue.id);
                      return (
                        <button
                          key={clue.id}
                          type="button"
                          disabled={!found}
                          onClick={() => found && onSelectClue(clue, lvl)}
                          className={`text-left p-3 rounded-lg border transition-colors ${
                            found
                              ? 'bg-[#0F172A] border-amber-500/40 hover:border-amber-400 text-slate-100'
                              : 'bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <div className="text-xs font-semibold text-amber-400">
                            {found ? clue.title : 'Belum Ditemukan'}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 truncate">
                            {found ? clue.subtitle : clue.locationHint}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-[#0B101B] border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors"
          >
            Tutup Buku Saku
          </button>
        </div>
      </div>
    </div>
  );
};
