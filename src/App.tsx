import React, { useState, useMemo, useCallback } from 'react';
import { generateWorldMap } from './game/mapData';
import { useGameLoop } from './game/useGameLoop';
import { ModalType } from './types';
import { GameCanvas } from './components/GameCanvas';
import { GameControls } from './components/GameControls';
import { HUD } from './components/HUD';
import { IntroScreen } from './components/IntroScreen';
import { PortfolioOverview } from './components/PortfolioOverview';

// Modals
import { AboutModal } from './components/modals/AboutModal';
import { ProjectsModal } from './components/modals/ProjectsModal';
import { SkillsModal } from './components/modals/SkillsModal';
import { AchievementsModal } from './components/modals/AchievementsModal';
import { CertificatesModal } from './components/modals/CertificatesModal';
import { ContactModal } from './components/modals/ContactModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { SecretModal } from './components/modals/SecretModal';
import { JukeboxModal } from './components/modals/JukeboxModal';

export const App: React.FC = () => {
  // App views
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [isRecruiterMode, setIsRecruiterMode] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  
  // Track discovered portfolio landmarks
  const [discoveredZones, setDiscoveredZones] = useState<Set<string>>(new Set());

  // Generate world map data once
  const tileMap = useMemo(() => generateWorldMap(), []);

  // Callback when player steps near or interacts with landmark
  const handleDiscoverZone = useCallback((zoneId: string) => {
    setDiscoveredZones(prev => {
      const next = new Set(prev);
      next.add(zoneId);
      return next;
    });
  }, []);

  // Game loop hook
  const {
    playerPos,
    direction,
    isMoving,
    walkFrame,
    nearbyZone,
    triggerInteraction,
    setVirtualInput
  } = useGameLoop({
    tileMap,
    activeModal,
    setActiveModal,
    onDiscoverZone: handleDiscoverZone,
    isGameActive: !showIntro && !isRecruiterMode
  });

  // Switch to recruiter mode
  const handleOpenRecruiterMode = () => {
    setShowIntro(false);
    setActiveModal('none');
    setIsRecruiterMode(true);
  };

  // Switch back to RPG world mode
  const handleBackToGame = () => {
    setIsRecruiterMode(false);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#121118]">
      
      {/* 1. Introduction Screen Modal (First time visit) */}
      {showIntro && (
        <IntroScreen
          onStartExploring={() => setShowIntro(false)}
          onViewPortfolio={handleOpenRecruiterMode}
        />
      )}

      {/* 2. Conventional Recruiter Mode (Full Resume Portfolio) */}
      {isRecruiterMode ? (
        <PortfolioOverview onBackToGame={handleBackToGame} />
      ) : (
        /* 3. Interactive RPG World Mode */
        <div className="relative w-full h-full flex flex-col">
          
          {/* Top Bar HUD */}
          <HUD
            discoveredZones={discoveredZones}
            onOpenModal={setActiveModal}
            onToggleRecruiterMode={handleOpenRecruiterMode}
            isRecruiterMode={false}
          />

          {/* Canvas RPG Viewport */}
          <div className="w-full h-full">
            <GameCanvas
              tileMap={tileMap}
              playerPos={playerPos}
              direction={direction}
              isMoving={isMoving}
              walkFrame={walkFrame}
              nearbyZone={nearbyZone}
              onTriggerInteraction={triggerInteraction}
            />
          </div>

          {/* On-screen Controls (Virtual D-pad for mobile & desktop hints) */}
          <GameControls
            onVirtualMove={setVirtualInput}
            onInteract={triggerInteraction}
            nearbyZone={nearbyZone}
          />
        </div>
      )}

      {/* 4. Interactive Portfolio Modals */}
      {activeModal === 'about' && (
        <AboutModal
          onClose={() => setActiveModal('none')}
          onOpenProjects={() => setActiveModal('projects')}
          onOpenContact={() => setActiveModal('contact')}
        />
      )}

      {activeModal === 'projects' && (
        <ProjectsModal onClose={() => setActiveModal('none')} />
      )}

      {activeModal === 'skills' && (
        <SkillsModal onClose={() => setActiveModal('none')} />
      )}

      {activeModal === 'achievements' && (
        <AchievementsModal onClose={() => setActiveModal('none')} />
      )}

      {activeModal === 'certificates' && (
        <CertificatesModal onClose={() => setActiveModal('none')} />
      )}

      {activeModal === 'contact' && (
        <ContactModal onClose={() => setActiveModal('none')} />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          onClose={() => setActiveModal('none')}
          onReturnToIntro={() => {
            setActiveModal('none');
            setShowIntro(true);
          }}
          onToggleRecruiterMode={handleOpenRecruiterMode}
          isRecruiterMode={isRecruiterMode}
        />
      )}

      {activeModal === 'jukebox' && (
        <JukeboxModal onClose={() => setActiveModal('none')} />
      )}

      {(activeModal === 'pond' || activeModal === 'signpost') && (
        <SecretModal
          type={activeModal}
          onClose={() => setActiveModal('none')}
        />
      )}

    </div>
  );
};

export default App;
