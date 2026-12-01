import React from 'react';
import { Award, BookOpen, RotateCcw, Sparkles } from 'lucide-react';

interface VictoryModalProps {
  totalMistakes: number;
  collectedCount: number;
  onOpenNotebook: () => void;
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  totalMistakes,
  collectedCount,
  onOpenNotebook,
  onRestart,
}) => {
  const rank =
    totalMistakes === 0
      ? 'Peneliti Sains Utama (Sempurna!)'
      : totalMistakes <= 3
      ? 'Detektif Sains Tangguh'
      : 'Penjelajah Sains Pemberani';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="w-full max-w-2xl bg-[#111827] border border-emerald-500/40 rounded-2xl p-7 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto custom-scroll">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Misteri Sekolah Terbengkalai Terpecahkan!</span>
          </div>
          <h2 id="victory-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
            Rahasia Pabrik Tahu Pak Ardi
          </h2>
        </div>

        <div className="rounded-xl bg-emerald-950/50 border border-emerald-700/60 p-5 space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed">
          <p>
            Selamat! Ternyata sekolah tua ini bukanlah tempat berhantu. Dahulu, <strong>Pak Ardi</strong>—guru IPA sekolah ini—membangun laboratorium pembuatan tahu rahasia di tiap kelas untuk mengajarkan ilmu pengetahuan alam secara nyata kepada murid-muridnya.
          </p>
          <p>
            Suara gilingan dan uap hangat berasal dari catatan eksperimen terakhir sebelum sekolah dipindahkan ke gedung baru. Kini seluruh 5 tahap pembuatan tahu telah kamu kuasai!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg bg-[#1A2234] border border-slate-700 p-4">
            <div className="text-xs text-slate-400">Gelar Peneliti</div>
            <div className="text-sm font-bold text-amber-400 mt-1 flex items-center gap-1.5">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{rank}</span>
            </div>
          </div>
          <div className="rounded-lg bg-[#1A2234] border border-slate-700 p-4">
            <div className="text-xs text-slate-400">Catatan Materi</div>
            <div className="font-mono-tabular text-lg font-bold text-white mt-1">
              {collectedCount} / 10
            </div>
          </div>
          <div className="rounded-lg bg-[#1A2234] border border-slate-700 p-4">
            <div className="text-xs text-slate-400">Total Kesalahan Jawab</div>
            <div className="font-mono-tabular text-lg font-bold text-white mt-1">
              {totalMistakes} kali
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Tinjau Semua Catatan IPA</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Main Lagi dari Level 1</span>
          </button>
        </div>
      </div>
    </div>
  );
};
