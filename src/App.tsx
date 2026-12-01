/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_LEVELS } from './data/levels';
import { ClueItem, InteractableTarget, RoomLevel } from './types/game';
import { MobileMoveInput, ThreeViewport } from './components/ThreeViewport';
import { ControlDock } from './components/ControlDock';
import { StudyClueModal } from './components/StudyClueModal';
import { DoorQuizModal } from './components/DoorQuizModal';
import { NotebookModal } from './components/NotebookModal';
import { TitleOverlay } from './components/TitleOverlay';
import { VictoryModal } from './components/VictoryModal';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [showTitle, setShowTitle] = useState(true);
  const [levelIdx, setLevelIdx] = useState(0);
  const [collectedClueIds, setCollectedClueIds] = useState<string[]>([]);
  const [unlockedLevelIds, setUnlockedLevelIds] = useState<string[]>([]);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [showVictory, setShowVictory] = useState(false);

  const [flashlightOn, setFlashlightOn] = useState(true);
  const [muted, setMuted] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [hoverTarget, setHoverTarget] = useState<InteractableTarget | null>(null);

  const [activeClueModal, setActiveClueModal] = useState<{
    clue: ClueItem;
    level: RoomLevel;
    isNew: boolean;
  } | null>(null);
  const [showDoorModal, setShowDoorModal] = useState(false);
  const [showNotebookModal, setShowNotebookModal] = useState(false);

  const mobileInputRef = useRef<MobileMoveInput>({ forward: 0, turn: 0 });

  const currentLevel = GAME_LEVELS[levelIdx];
  const isCurrentDoorUnlocked = unlockedLevelIds.includes(currentLevel.id);
  const isAnyModalOpen =
    Boolean(activeClueModal) || showDoorModal || showNotebookModal || showVictory;

  // Global keyboard shortcuts (F = flashlight, R = reset position, B = notebook, H = toggle HUD)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showTitle || isAnyModalOpen) return;
      if (e.code === 'KeyF') {
        soundEngine.playFlashlightClick();
        setFlashlightOn((v) => !v);
      } else if (e.code === 'KeyR') {
        setResetTrigger((n) => n + 1);
      } else if (e.code === 'KeyB') {
        setShowNotebookModal(true);
      } else if (e.code === 'KeyH') {
        setDockCollapsed((c) => !c);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showTitle, isAnyModalOpen]);

  const handleStartGame = () => {
    soundEngine.startAmbient();
    setShowTitle(false);
  };

  const handleSelectClueIn3D = useCallback(
    (clueId: string) => {
      const found = currentLevel.clues.find((c) => c.id === clueId);
      if (!found) return;
      const isNew = !collectedClueIds.includes(clueId);
      if (isNew) {
        soundEngine.playClueFound();
        setCollectedClueIds((prev) => [...prev, clueId]);
      }
      setActiveClueModal({ clue: found, level: currentLevel, isNew });
    },
    [currentLevel, collectedClueIds]
  );

  const handleSelectDoorIn3D = useCallback(() => {
    const allFound = currentLevel.clues.every((c) => collectedClueIds.includes(c.id));
    if (!allFound) {
      soundEngine.playDoorLocked();
    }
    setShowDoorModal(true);
  }, [currentLevel, collectedClueIds]);

  const handleUnlockSuccess = (mistakesInLevel: number) => {
    setTotalMistakes((m) => m + mistakesInLevel);
    setUnlockedLevelIds((prev) =>
      prev.includes(currentLevel.id) ? prev : [...prev, currentLevel.id]
    );
  };

  const handleProceedNext = () => {
    setShowDoorModal(false);
    if (levelIdx + 1 < GAME_LEVELS.length) {
      setLevelIdx((idx) => idx + 1);
      setHoverTarget(null);
    } else {
      setShowVictory(true);
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const handleToggleFlashlight = () => {
    soundEngine.playFlashlightClick();
    setFlashlightOn((v) => !v);
  };

  const handleRestartGame = () => {
    setLevelIdx(0);
    setCollectedClueIds([]);
    setUnlockedLevelIds([]);
    setTotalMistakes(0);
    setShowVictory(false);
    setShowDoorModal(false);
    setActiveClueModal(null);
    setShowNotebookModal(false);
    setResetTrigger((n) => n + 1);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0B101B]">
      {/* Live 3D WebGL Scene */}
      <ThreeViewport
        level={currentLevel}
        collectedClueIds={collectedClueIds}
        isDoorUnlocked={isCurrentDoorUnlocked}
        flashlightOn={flashlightOn}
        isModalOpen={isAnyModalOpen}
        isTitleOpen={showTitle}
        resetTrigger={resetTrigger}
        mobileInputRef={mobileInputRef}
        onHoverTarget={setHoverTarget}
        onSelectClue={handleSelectClueIn3D}
        onSelectDoor={handleSelectDoorIn3D}
      />

      {/* Active HUD & Collapsible Bottom Dock */}
      {!showTitle && !showVictory && (
        <ControlDock
          level={currentLevel}
          collectedClueIds={collectedClueIds}
          isDoorUnlocked={isCurrentDoorUnlocked}
          flashlightOn={flashlightOn}
          muted={muted}
          dockCollapsed={dockCollapsed}
          hoverTarget={hoverTarget}
          mobileInputRef={mobileInputRef}
          onToggleDock={() => setDockCollapsed((c) => !c)}
          onToggleFlashlight={handleToggleFlashlight}
          onToggleMute={handleToggleMute}
          onResetPosition={() => setResetTrigger((n) => n + 1)}
          onOpenClue={(clue) =>
            setActiveClueModal({ clue, level: currentLevel, isNew: false })
          }
          onOpenDoorQuiz={handleSelectDoorIn3D}
          onOpenNotebook={() => setShowNotebookModal(true)}
        />
      )}

      {/* Title Screen */}
      {showTitle && <TitleOverlay onStart={handleStartGame} />}

      {/* Study Clue Modal */}
      {activeClueModal && (
        <StudyClueModal
          clue={activeClueModal.clue}
          level={activeClueModal.level}
          isNewDiscovery={activeClueModal.isNew}
          onClose={() => setActiveClueModal(null)}
        />
      )}

      {/* Locked Door Quiz Modal */}
      {showDoorModal && (
        <DoorQuizModal
          level={currentLevel}
          collectedClueIds={collectedClueIds}
          isAlreadyUnlocked={isCurrentDoorUnlocked}
          onOpenClue={(clue) => {
            setActiveClueModal({ clue, level: currentLevel, isNew: false });
          }}
          onUnlockSuccess={handleUnlockSuccess}
          onProceedNext={handleProceedNext}
          onClose={() => setShowDoorModal(false)}
        />
      )}

      {/* Notebook Modal */}
      {showNotebookModal && (
        <NotebookModal
          collectedClueIds={collectedClueIds}
          currentLevelIndex={showVictory ? GAME_LEVELS.length - 1 : levelIdx}
          onSelectClue={(clue, lvl) => {
            setShowNotebookModal(false);
            setActiveClueModal({ clue, level: lvl, isNew: false });
          }}
          onClose={() => setShowNotebookModal(false)}
        />
      )}

      {/* Final Mystery Victory Modal */}
      {showVictory && (
        <VictoryModal
          totalMistakes={totalMistakes}
          collectedCount={collectedClueIds.length}
          onOpenNotebook={() => setShowNotebookModal(true)}
          onRestart={handleRestartGame}
        />
      )}
    </main>
  );
}
