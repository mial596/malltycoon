
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useGameEngine } from './hooks/useGameEngine';
import type { ManagementTab, RandomEvent } from './types';
import Header from './components/Header';
import GameView from './components/GameView';
import ManagementTabs from './ManagementTabs'; 
import LeasingPanel from './components/panels/LeasingPanel';
import MarketingPanel from './components/panels/MarketingPanel';
import DecorationPanel from './components/panels/DecorationPanel';
import StatsPanel from './components/panels/StatsPanel';
import EndOfDayModal from './components/modals/EndOfDayModal';
import WelcomeModal from './components/modals/WelcomeModal';
import SaveModal from './components/modals/SaveModal';
import LiveMonitorHUD from './components/LiveMonitorHUD';
import MainMenu from './components/MainMenu';

export default function App() {
  const { 
    gameState, stats, spaces, tenants, candidates, campaigns, decorations, dailySummary, adSpots, history,
    gameSpeed, visitorVisuals, autoPassDay,
    actions
  } = useGameEngine();
  
  const [activeTab, setActiveTab] = useState<ManagementTab>('leasing');
  const [showWelcome, setShowWelcome] = useState(false); 
  const [showSettings, setShowSettings] = useState(false);
  const [pipWindow, setPipWindow] = useState<Window | null>(null);
  
  // Show welcome modal only when entering WELCOME state from New Game
  useEffect(() => {
    if (gameState === 'WELCOME') setShowWelcome(true);
  }, [gameState]);

  // Hardcoded theme for now to keep it simple
  const activeTheme = { id: 'default', name: 'Mall Tycoon', cost: 0, purchased: true, primary: 'bg-indigo-600', hover: 'hover:bg-indigo-500', text: 'text-indigo-400', shadow: 'shadow-indigo-900/50' };

  // PiP Logic
  const togglePiP = async () => {
    // Check if API is available
    if (!('documentPictureInPicture' in window)) {
        alert("Tu navegador no soporta el modo Ventana Flotante (Document PiP). Prueba con Chrome, Edge o Arc actualizado.");
        return;
    }

    if (pipWindow) {
        pipWindow.close();
        setPipWindow(null);
        return;
    }

    try {
        // @ts-ignore - Types might not be up to date in all environments
        const dpip = await window.documentPictureInPicture.requestWindow({
            width: 300,
            height: 450,
        });

        // Copy styles to the new window so Tailwind works
        [...document.styleSheets].forEach((styleSheet) => {
            try {
                const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join('');
                const style = document.createElement('style');
                style.textContent = cssRules;
                dpip.document.head.appendChild(style);
            } catch (e) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.type = styleSheet.type;
                link.media = styleSheet.media.toString();
                link.href = styleSheet.href || '';
                dpip.document.head.appendChild(link);
            }
        });

        // Add Google Fonts
        const fontLink = document.createElement('link');
        fontLink.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&family=Chakra+Petch:wght@700&display=swap";
        fontLink.rel = "stylesheet";
        dpip.document.head.appendChild(fontLink);

        // Body Style
        dpip.document.body.style.backgroundColor = '#0f172a'; // slate-900
        dpip.document.body.style.margin = '0';
        dpip.document.body.style.display = 'flex';
        dpip.document.body.style.justifyContent = 'center';
        dpip.document.body.style.alignItems = 'center';
        dpip.document.body.style.height = '100vh';

        // Listen for close event
        dpip.addEventListener('pagehide', () => {
            setPipWindow(null);
        });

        setPipWindow(dpip);
    } catch (err) {
        console.error("Failed to open PiP window:", err);
    }
  };

  const renderActivePanel = () => {
    switch (activeTab) {
      case 'leasing': return (
        <LeasingPanel 
            spaces={spaces} 
            tenants={tenants} 
            candidates={candidates} 
            money={stats.money} 
            onUnlockSpace={actions.unlockSpace} 
            onSignLease={actions.signLease} 
            onEvict={actions.evictTenant} 
            onUpdateRent={actions.updateRent}
            onRunPromo={actions.runStorePromo}
            onToggleLoyalty={actions.toggleLoyalty}
        />
      );
      case 'marketing': return (
        <MarketingPanel 
            campaigns={campaigns} 
            adSpots={adSpots} 
            money={stats.money} 
            onStartCampaign={actions.startCampaign} 
            onUnlockAdSpot={actions.unlockAdSpot}
        />
      );
      case 'decoration': return <DecorationPanel decorations={decorations} money={stats.money} onActivate={actions.activateDecoration} />;
      case 'stats': return <StatsPanel history={history} stats={stats} />;
      default: return null;
    }
  };

  // MAIN RENDER
  if (gameState === 'MENU') {
      return (
          <>
            <MainMenu 
                onNewGame={actions.startNewGame} 
                onContinue={actions.continueGame}
                onImport={() => setShowSettings(true)}
                canContinue={actions.checkSaveExists()}
            />
            <SaveModal isOpen={showSettings} onClose={() => setShowSettings(false)} onExport={actions.exportGame} onImport={actions.importGame} />
          </>
      );
  }

  return (
    <div className="flex flex-col h-screen w-full bg-slate-950 text-slate-100 overflow-hidden font-sans select-none" style={{ height: 'var(--app-height)' }}>
      <Header 
        stats={stats} 
        gameState={gameState} 
        onStartDay={actions.startDay} 
        onSetGameSpeed={actions.setGameSpeed} 
        gameSpeed={gameSpeed} 
        storeName="Mega Mall Center" 
        activeTheme={activeTheme} 
        isPiPActive={!!pipWindow} 
        onTogglePiP={togglePiP} 
        onToggleStoreOpen={actions.toggleMallOpen} 
        onOpenSettings={() => setShowSettings(true)} 
      />
      <main className="flex-1 flex flex-col lg:flex-row gap-2 sm:gap-4 p-2 sm:p-4 min-h-0 overflow-hidden">
        <div className="flex-[1.5] min-h-[40vh] lg:min-h-0 flex flex-col">
          <GameView gameState={gameState} isMallOpen={stats.isMallOpen} spaces={spaces} tenants={tenants} visitorVisuals={visitorVisuals} onToggleMall={actions.toggleMallOpen} />
        </div>
        <div className="flex-1 bg-slate-900/40 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/5 flex flex-col overflow-hidden shadow-2xl min-h-0">
          <ManagementTabs activeTab={activeTab} setActiveTab={setActiveTab} activeTheme={activeTheme} />
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 custom-scrollbar">{renderActivePanel()}</div>
        </div>
      </main>
      
      {/* PiP Portal Rendering */}
      {pipWindow && createPortal(
        <div className="h-full w-full p-4 flex items-center justify-center bg-slate-950">
            <LiveMonitorHUD 
                money={stats.money}
                customersToday={stats.visitorsToday}
                dayProgress={stats.dayProgress}
                isStoreOpen={stats.isMallOpen}
                isVisible={true}
                isStandalone={true}
            />
        </div>,
        pipWindow.document.body
      )}

      <WelcomeModal isOpen={showWelcome} onStart={() => { setShowWelcome(false); actions.skipWelcome(); }} />
      <SaveModal isOpen={showSettings} onClose={() => setShowSettings(false)} onExport={actions.exportGame} onImport={actions.importGame} />
      <EndOfDayModal summary={dailySummary} isOpen={gameState === 'END_OF_DAY'} onNextDay={actions.startDay} autoPassEnabled={autoPassDay} onToggleAutoPass={actions.toggleAutoPassDay} activeTheme={activeTheme} />
    </div>
  );
}
