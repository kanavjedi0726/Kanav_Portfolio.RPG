import React, { useState, useMemo, useCallback } from 'react';
import { generateWorldMap } from './game/mapData';
import { useGameLoop } from './game/useGameLoop';
import { IdealId, ModalType } from './types';
import { IDEALS_DATA } from './game/ideals';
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
import { IdealModal } from './components/modals/IdealModal';

export const App: React.FC = () => {
  // App views
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [isRecruiterMode, setIsRecruiterMode] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [selectedIdealId, setSelectedIdealId] = useState<IdealId>('hope');
  
  // Track discovered portfolio landmarks
  const [discoveredZones, setDiscoveredZones] = useState<Set<string>>(new Set());

  const discoveredIdealsCount = useMemo(
    () => IDEALS_DATA.filter(i => discoveredZones.has(`ideal-${i.id}`)).length,
    [discoveredZones]
  );

  // Generate world map data once
  const tileMap = useMemo(() => generateWorldMap(), []);

  // Callback when player steps near or interacts with landmark
  const handleDiscoverZone = useCallback((zoneId: string) => {
    setDiscoveredZones(prev => {
      if (prev.has(zoneId)) return prev;
      const next = new Set(prev);
      next.add(zoneId);
      return next;
    });
  }, []);

  // Open a modal and mark it discovered if it's a core landmark
  const handleOpenModal = useCallback((modal: ModalType) => {
    if (['about', 'projects', 'skills', 'achievements', 'certificates', 'contact', 'pond', 'signpost', 'jukebox'].includes(modal)) {
      handleDiscoverZone(modal);
    }
    setActiveModal(modal);
  }, [handleDiscoverZone]);

  // Open an Ideal inscription inside the hidden Hall of Ideals
  const handleOpenIdeal = useCallback((idealId: IdealId) => {
    setSelectedIdealId(idealId);
    handleDiscoverZone(`ideal-${idealId}`);
    setActiveModal('ideal');
  }, [handleDiscoverZone]);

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
    onOpenIdeal: handleOpenIdeal,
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
    <div className={isRecruiterMode
      ? 'relative w-full min-h-[100dvh] bg-[#14131d]'
      : 'relative w-screen h-[100dvh] overflow-hidden bg-[#121118]'
    }>
      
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
            onOpenModal={handleOpenModal}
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
              discoveredZones={discoveredZones}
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
          onOpenProjects={() => handleOpenModal('projects')}
          onOpenContact={() => handleOpenModal('contact')}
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

      {(activeModal === 'pond' || activeModal === 'signpost' || activeModal === 'waterfall' || activeModal === 'shrine') && (
        <SecretModal
          type={activeModal}
          discoveredIdealsCount={discoveredIdealsCount}
          onClose={() => setActiveModal('none')}
          onNavigate={handleOpenModal}
        />
      )}

      {activeModal === 'ideal' && (
        <IdealModal
          idealId={selectedIdealId}
          discoveredIdealsCount={discoveredIdealsCount}
          onClose={() => setActiveModal('none')}
        />
      )}

    </div>
  );
};

export default App;
