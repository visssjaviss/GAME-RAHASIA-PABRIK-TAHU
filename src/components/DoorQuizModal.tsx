import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Compass,
  KeyRound,
  Lock,
  Unlock,
  X,
} from 'lucide-react';
import { ClueItem, RoomLevel } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

interface DoorQuizModalProps {
  level: RoomLevel;
  collectedClueIds: string[];
  isAlreadyUnlocked: boolean;
  onOpenClue: (clue: ClueItem) => void;
  onUnlockSuccess: (mistakesMadeInLevel: number) => void;
  onProceedNext: () => void;
  onClose: () => void;
}

export const DoorQuizModal: React.FC<DoorQuizModalProps> = ({
  level,
  collectedClueIds,
  isAlreadyUnlocked,
  onOpenClue,
  onUnlockSuccess,
  onProceedNext,
  onClose,
}) => {
  const missingClues = level.clues.filter((c) => !collectedClueIds.includes(c.id));
  const allCluesFound = missingClues.length === 0;

  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [mistakes, setMistakes] = useState(0);
  const [unlockedNow, setUnlockedNow] = useState(isAlreadyUnlocked);

  const currentQuestion = level.questions[questionIdx];
  const relatedClue =
    level.clues.find((c) => c.id === currentQuestion?.relatedClueId) || level.clues[0];

  const handleSubmitOption = (idx: number) => {
    if (feedbackState === 'correct') return;
    setSelectedOption(idx);

    if (idx === currentQuestion.correctIndex) {
      soundEngine.playCorrectAnswer();
      setFeedbackState('correct');
    } else {
      soundEngine.playWrongAnswer();
      setFeedbackState('wrong');
      setMistakes((m) => m + 1);
    }
  };

  const handleNextSealOrFinish = () => {
    if (questionIdx + 1 < level.questions.length) {
      setQuestionIdx(questionIdx + 1);
      setSelectedOption(null);
      setFeedbackState('idle');
    } else {
      soundEngine.playDoorUnlock();
      setUnlockedNow(true);
      onUnlockSuccess(mistakes);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="door-modal-title"
    >
      <div className="w-full max-w-2xl bg-[#111827] text-slate-100 rounded-xl border border-slate-700 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B101B] border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              {unlockedNow ? (
                <Unlock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Pintu Level {level.levelNumber}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{level.roomName}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">Tingkat {level.difficulty}</span>
            </div>
            <h2 id="door-modal-title" className="font-display text-xl font-bold text-white">
              {unlockedNow
                ? 'Segel Pintu Terbuka!'
                : allCluesFound
                ? `Tantangan Segel Pintu (${questionIdx + 1}/${level.questions.length})`
                : 'Pintu Masih Terkunci Rapat'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup tantangan pintu"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto custom-scroll space-y-5">
          {!allCluesFound ? (
            /* Case 1: Missing Hidden Clues Prerequisite */
            <div className="space-y-4">
              <div className="rounded-lg bg-amber-950/50 border border-amber-700/50 p-4 flex items-start gap-3">
                <Compass className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-amber-200">
                    Cari {missingClues.length} item petunjuk tersembunyi di ruangan ini terlebih dahulu!
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Setiap item tersembunyi berisi catatan materi IPA yang kamu butuhkan untuk memecahkan teka-teki pintu ini.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-400">
                  Petunjuk Lokasi Item yang Belum Ditemukan:
                </h3>
                {missingClues.map((clue) => (
                  <div
                    key={clue.id}
                    className="rounded-lg bg-[#1A2234] border border-slate-700/80 p-3.5 space-y-1"
                  >
                    <div className="text-sm font-semibold text-amber-300">
                      Item Tersembunyi (Ruangan Level {level.levelNumber})
                    </div>
                    <p className="text-sm text-slate-300">{clue.locationHint}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : unlockedNow ? (
            /* Case 2: Door Unlocked Success */
            <div className="space-y-4">
              <div className="rounded-lg bg-emerald-950/60 border border-emerald-700/60 p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>Berhasil Menjawab Semua Tantangan IPA</span>
                </div>
                <p className="text-base text-white leading-relaxed">
                  {level.unlockStoryFragment}
                </p>
              </div>

              <div className="rounded-lg bg-[#1A2234] border border-slate-700 p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-400">Capaian Belajar Tahap Ini</div>
                <p className="text-sm text-slate-200 leading-relaxed">{level.learningObjective}</p>
              </div>
            </div>
          ) : (
            /* Case 3: Active Quiz Challenge */
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="text-xs font-medium text-slate-400">
                  Topik: <strong className="text-amber-300">{currentQuestion.conceptTag}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenClue(relatedClue)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E293B] border border-slate-600 text-xs font-semibold text-amber-300 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buka Catatan: {relatedClue.title}</span>
                </button>
              </div>

              <p className="text-base font-medium text-white leading-relaxed">
                {currentQuestion.prompt}
              </p>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;
                  let btnStyle =
                    'bg-[#1A2234] border-slate-700 text-slate-200 hover:bg-[#232D44] hover:border-amber-500/60';

                  if (feedbackState === 'correct' && isCorrectOpt) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-100';
                  } else if (feedbackState === 'wrong' && isSelected) {
                    btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-100';
                  } else if (isSelected) {
                    btnStyle = 'bg-amber-950/60 border-amber-400 text-white';
                  }

                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={feedbackState === 'correct'}
                      onClick={() => handleSubmitOption(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-amber-400 ${btnStyle}`}
                    >
                      <span className="font-mono-tabular text-xs font-bold px-2 py-0.5 rounded bg-black/30 text-amber-300 shrink-0 mt-0.5">
                        {letter}
                      </span>
                      <span className="text-sm leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {feedbackState === 'wrong' && (
                <div className="rounded-lg bg-rose-950/70 border border-rose-700 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-rose-200">
                      Belum tepat — coba periksa catatanmu lagi!
                    </div>
                    <p className="text-sm text-rose-100/90 leading-relaxed">
                      {currentQuestion.hintIfWrong}
                    </p>
                  </div>
                </div>
              )}

              {feedbackState === 'correct' && (
                <div className="rounded-lg bg-emerald-950/70 border border-emerald-600 p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-emerald-200">
                      Jawaban Benar! Segel {questionIdx + 1} Terbuka
                    </div>
                    <p className="text-sm text-emerald-100/90 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#0B101B] border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-sm font-medium hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            {allCluesFound ? 'Kembali ke Ruangan' : 'Lanjut Mencari Item'}
          </button>

          {feedbackState === 'correct' && !unlockedNow && (
            <button
              type="button"
              onClick={handleNextSealOrFinish}
              className="px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              {questionIdx + 1 < level.questions.length
                ? 'Lanjut ke Segel Berikutnya'
                : 'Buka Pintu Sekarang'}
            </button>
          )}

          {unlockedNow && (
            <button
              type="button"
              onClick={onProceedNext}
              className="px-5 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-sm font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              {level.levelNumber < 5
                ? `Masuk ke Level ${level.levelNumber + 1}`
                : 'Ungkap Misteri Akhir'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
