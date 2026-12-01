import React from 'react';
import { BookOpen, CheckCircle2, Sparkles, X } from 'lucide-react';
import { ClueItem, RoomLevel } from '../types/game';
import { ScienceDiagram } from './ScienceDiagram';

interface StudyClueModalProps {
  clue: ClueItem;
  level: RoomLevel;
  isNewDiscovery: boolean;
  onClose: () => void;
}

export const StudyClueModal: React.FC<StudyClueModalProps> = ({
  clue,
  level,
  isNewDiscovery,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clue-modal-title"
    >
      <div className="w-full max-w-xl bg-[#FAF7F0] text-slate-900 rounded-xl border border-amber-900/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 bg-[#111827] text-slate-100 flex items-start justify-between gap-4 border-b border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              {isNewDiscovery ? (
                <>
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Petunjuk Baru Ditemukan</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Catatan Materi IPA</span>
                </>
              )}
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-slate-300">Level {level.levelNumber}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-slate-300">{level.difficulty}</span>
            </div>
            <h2 id="clue-modal-title" className="font-display text-xl font-bold text-white">
              {clue.title}
            </h2>
            <p className="text-sm text-slate-300">{clue.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup catatan"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto custom-scroll">
          <ScienceDiagram diagramId={clue.diagramId} />

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">Inti Materi IPA</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{clue.scienceSummary}</p>
          </div>

          <ul className="space-y-2.5 bg-white rounded-lg p-4 border border-slate-200">
            {clue.keyPoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 space-y-1">
            <div className="text-xs font-bold text-amber-900">Jejak Misteri Sekolah</div>
            <p className="text-sm text-amber-950 italic leading-relaxed">{clue.mysteryNote}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-100 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-semibold hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500 whitespace-nowrap shrink-0"
          >
            Simpan & Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
};
