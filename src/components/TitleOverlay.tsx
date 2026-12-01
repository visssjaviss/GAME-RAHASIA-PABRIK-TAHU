import React from 'react';
import { Compass, Flashlight, KeyRound } from 'lucide-react';

interface TitleOverlayProps {
  onStart: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B101B]/82">
      <div className="w-full max-w-2xl bg-[#111827] border border-slate-700 rounded-2xl p-7 sm:p-9 shadow-2xl space-y-6">
        <div className="space-y-3">
          <div className="text-xs font-semibold text-amber-400">
            Petualangan Horor-Misteri 3D · IPA Sekolah Dasar (SD)
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
            Sekolah Misteri: Rahasia Pabrik Tahu Tua
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Gedung sekolah tua ini konon menyimpan suara gilingan batu dan kepulan uap di malam hari.
            Masuki 5 ruangan terkunci, temukan catatan materi IPA tersembunyi tentang proses pembuatan tahu, dan pecahkan setiap teka-teki untuk mengungkap kebenarannya!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#1A2234] border border-slate-700/80 p-4 space-y-1.5">
            <Flashlight className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <div className="text-sm font-bold text-white">1. Jelajahi 3D</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Gunakan senter, tombol WASD/Panah, atau seret layar untuk menyusuri tiap kelas gelap.
            </p>
          </div>
          <div className="rounded-xl bg-[#1A2234] border border-slate-700/80 p-4 space-y-1.5">
            <Compass className="w-5 h-5 text-sky-400" aria-hidden="true" />
            <div className="text-sm font-bold text-white">2. Cari 2 Petunjuk</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Temukan item bersinar berisi materi wujud benda, perubahan bentuk, dan energi.
            </p>
          </div>
          <div className="rounded-xl bg-[#1A2234] border border-slate-700/80 p-4 space-y-1.5">
            <KeyRound className="w-5 h-5 text-emerald-400" aria-hidden="true" />
            <div className="text-sm font-bold text-white">3. Buka Pintu</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Jawab tantangan pintu dengan tingkat kesulitan bertahap dari Level 1 hingga Level 5.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
          <span className="text-xs text-slate-400">
            Materi: Perubahan Wujud, Bentuk Benda & Perubahan Energi (SD)
          </span>
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            Mulai Petualangan
          </button>
        </div>
      </div>
    </div>
  );
};
