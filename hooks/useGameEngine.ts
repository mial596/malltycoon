
import { useState, useEffect, useCallback, useRef } from 'react';
import type { GameState, GameStats, MallSpace, ActiveTenant, TenantCandidate, MarketingCampaign, Decoration, DailySummary, VisitorVisual, LeaseType, AdSpot } from '../types';
import { INITIAL_MONEY, DAY_DURATION_MS, MALL_SPACES, TENANT_CANDIDATES, CAMPAIGNS, DECORATIONS, AD_SPOTS } from '../constants';
import { audioManager } from '../utils/audio';

const STORAGE_KEY = 'mall_tycoon_save_v1';

export function useGameEngine() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [stats, setStats] = useState<GameStats>({
    money: INITIAL_MONEY,
    day: 1,
    dayProgress: 0,
    visitorsToday: 0,
    reputation: 50,
    mallLevel: 1,
    isMallOpen: false,
    dailyRevenue: 0,
  });

  const [spaces, setSpaces] = useState<MallSpace[]>(JSON.parse(JSON.stringify(MALL_SPACES)));
  const [tenants, setTenants] = useState<ActiveTenant[]>([]);
  const [candidates, setCandidates] = useState<TenantCandidate[]>(TENANT_CANDIDATES);
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>(JSON.parse(JSON.stringify(CAMPAIGNS)));
  const [decorations, setDecorations] = useState<Decoration[]>(JSON.parse(JSON.stringify(DECORATIONS)));
  const [adSpots, setAdSpots] = useState<AdSpot[]>(JSON.parse(JSON.stringify(AD_SPOTS)));
  
  const [dailySummary, setDailySummary] = useState<DailySummary | null>(null);
  const [history, setHistory] = useState<DailySummary[]>([]);
  const [gameSpeed, setGameSpeed] = useState<number>(1);
  const [visitorVisuals, setVisitorVisuals] = useState<VisitorVisual[]>([]);
  const [autoPassDay, setAutoPassDay] = useState(false);

  // Refs for loop access
  const statsRef = useRef(stats);
  const tenantsRef = useRef(tenants);
  const campaignsRef = useRef(campaigns);
  const decorationsRef = useRef(decorations);
  const adSpotsRef = useRef(adSpots);
  const spacesRef = useRef(spaces);
  const speedRef = useRef(gameSpeed);
  const intervalRef = useRef<number | null>(null);
  const dailyExpensesRef = useRef(0);
  const historyRef = useRef(history); // Needed for auto-save

  useEffect(() => { statsRef.current = stats; }, [stats]);
  useEffect(() => { tenantsRef.current = tenants; }, [tenants]);
  useEffect(() => { campaignsRef.current = campaigns; }, [campaigns]);
  useEffect(() => { decorationsRef.current = decorations; }, [decorations]);
  useEffect(() => { adSpotsRef.current = adSpots; }, [adSpots]);
  useEffect(() => { spacesRef.current = spaces; }, [spaces]);
  useEffect(() => { speedRef.current = gameSpeed; }, [gameSpeed]);
  useEffect(() => { historyRef.current = history; }, [history]);

  // Save Helper
  const saveToStorage = () => {
    const data = {
        stats: statsRef.current,
        spaces: spacesRef.current,
        tenants: tenantsRef.current,
        campaigns: campaignsRef.current,
        decorations: decorationsRef.current,
        adSpots: adSpotsRef.current,
        history: historyRef.current
    };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error("Auto-save failed", e);
    }
  };

  const endDay = useCallback(() => {
    if (intervalRef.current) clearTimeout(intervalRef.current);
    
    let totalRevenue = 0;
    let totalRentRevenue = 0;
    let totalAdRevenue = 0;

    // 1. Calculate Rent & Revenue based on Contract Type
    const newTenants = tenantsRef.current.map(t => {
        let dailyIncome = 0;

        switch (t.contractType) {
            case 'fixed':
                dailyIncome = t.rentValue; // Standard fixed rent
                break;
            case 'revenue_share':
                // Base Rent (small) + % of Sales (e.g., rentValue is the percentage like 10 for 10%)
                dailyIncome = 200 + (t.dailySales * (t.rentValue / 100));
                break;
            case 'traffic':
                // Paid per visitor (rentValue is $ per visitor)
                dailyIncome = t.dailyVisitors * t.rentValue;
                break;
            case 'popup':
                dailyIncome = t.rentValue; // High daily rent
                break;
        }

        totalRentRevenue += dailyIncome;

        // Satisfaction & Loyalty Logic
        let satChange = 0;
        const incomeRatio = dailyIncome / (t.dailySales || 1);
        
        if (incomeRatio > 0.4 && t.contractType !== 'popup') satChange = -5;
        if (t.dailySales > t.baseTraffic * 15) satChange += 2; // Great sales
        
        // Loyalty Bonus (Harder to get mad)
        if (t.inLoyaltyProgram) satChange = Math.max(0, satChange);

        let remainingDays = t.daysRemaining;
        if (t.contractType === 'popup' && remainingDays !== undefined) {
            remainingDays -= 1;
        }

        return { 
            ...t, 
            satisfaction: Math.min(100, Math.max(0, t.satisfaction + satChange)), 
            dailySales: 0,
            dailyVisitors: 0, // Reset daily counters
            daysRemaining: remainingDays
        };
    }).filter(t => {
        // Remove Pop-ups that expired or tenants that rage quit
        if (t.contractType === 'popup' && t.daysRemaining !== undefined && t.daysRemaining <= 0) {
            // Free up the space
            setSpaces(prev => prev.map(s => s.id === t.spaceId ? { ...s, tenantId: undefined } : s));
            return false;
        }
        if (t.satisfaction <= 0) {
            setSpaces(prev => prev.map(s => s.id === t.spaceId ? { ...s, tenantId: undefined } : s));
            return false;
        }
        return true;
    });
    setTenants(newTenants);

    // 2. Calculate Ad Revenue
    const activeAdSpots = adSpotsRef.current.filter(a => a.unlocked);
    activeAdSpots.forEach(ad => {
        totalAdRevenue += (statsRef.current.visitorsToday * ad.revenuePerVisitor);
    });

    totalRevenue = totalRentRevenue + totalAdRevenue;

    // 3. Calculate Expenses
    let dailyMaintenance = 0;
    const activeDecor = decorationsRef.current.find(d => d.active);
    if (activeDecor) dailyMaintenance += activeDecor.maintenance;
    
    const facilityCost = spacesRef.current.filter(s => s.unlocked).length * 50;
    dailyMaintenance += facilityCost;

    // 4. Campaign Decay
    const newCampaigns = campaignsRef.current.map(c => {
        if (c.active) {
            return { ...c, daysLeft: Math.max(0, c.daysLeft - 1), active: c.daysLeft - 1 > 0 };
        }
        return c;
    });
    setCampaigns(newCampaigns);

    const profit = totalRevenue - dailyMaintenance;
    
    const summary: DailySummary = {
        day: statsRef.current.day,
        revenue: totalRevenue,
        expenses: dailyMaintenance,
        profit: profit,
        visitors: statsRef.current.visitorsToday,
        adRevenue: totalAdRevenue
    };

    setDailySummary(summary);
    setHistory(prev => [...prev, summary]);

    setStats(prev => ({
        ...prev,
        money: prev.money + profit,
        day: prev.day + 1,
        dayProgress: 0,
        isMallOpen: false,
        dailyRevenue: 0,
        visitorsToday: 0
    }));

    setGameState('END_OF_DAY');
    setVisitorVisuals([]);
    
    // Auto Save at end of day
    setTimeout(() => saveToStorage(), 100);
  }, []);

  const startDay = useCallback((autoOpen: boolean = true) => {
    if (gameState === 'IN_PROGRESS') {
        setStats(prev => ({ ...prev, isMallOpen: autoOpen }));
        return;
    }
    
    audioManager.init();
    audioManager.play('day_start');
    setGameState('IN_PROGRESS');
    setStats(prev => ({ ...prev, isMallOpen: autoOpen, visitorsToday: 0, dailyRevenue: 0, dayProgress: 0 }));
    
    dailyExpensesRef.current = 0;

    const tickMs = 100;
    const totalTicks = DAY_DURATION_MS / tickMs;
    let currentTick = 0;

    const loop = () => {
        currentTick++;
        const prog = (currentTick / totalTicks) * 100;
        
        if (statsRef.current.isMallOpen) {
            let trafficMultiplier = 1.0;
            
            const activeCampaign = campaignsRef.current.find(c => c.active);
            if (activeCampaign) trafficMultiplier *= activeCampaign.impactMultiplier;

            const activeDecor = decorationsRef.current.find(d => d.active);
            if (activeDecor) trafficMultiplier *= activeDecor.attractionBonus;

            // Ad Spots Bonus
            const unlockedAds = adSpotsRef.current.filter(a => a.unlocked);
            unlockedAds.forEach(ad => trafficMultiplier *= ad.trafficBonus);

            const variety = new Set(tenantsRef.current.map(t => t.category)).size;
            trafficMultiplier *= (1 + variety * 0.1);

            const baseProb = 0.3 * (statsRef.current.reputation / 100);
            
            if (Math.random() < (baseProb * trafficMultiplier)) {
                const activeShops = tenantsRef.current;
                if (activeShops.length > 0) {
                    const targetShop = activeShops[Math.floor(Math.random() * activeShops.length)];
                    const spendAmount = 10 + Math.random() * 50;
                    
                    const tIndex = tenantsRef.current.findIndex(t => t.id === targetShop.id);
                    if (tIndex >= 0) {
                        tenantsRef.current[tIndex].dailySales += spendAmount;
                        tenantsRef.current[tIndex].dailyVisitors += 1;
                    }

                    // Instant Revenue (partial view)
                    let instantRev = 0;
                    if (targetShop.contractType === 'revenue_share') {
                        instantRev = spendAmount * (targetShop.rentValue / 100);
                    } else if (targetShop.contractType === 'traffic') {
                        instantRev = targetShop.rentValue;
                    }

                    setStats(prev => ({
                        ...prev,
                        visitorsToday: prev.visitorsToday + 1,
                        dailyRevenue: prev.dailyRevenue + instantRev
                    }));

                    const visualId = Math.random();
                    setVisitorVisuals(prev => [...prev, {
                        id: visualId,
                        emoji: '👤',
                        x: 50,
                        y: 100,
                        targetSpaceId: targetShop.spaceId
                    }]);
                }
            }
        }

        setStats(prev => ({ ...prev, dayProgress: prog }));

        if (currentTick >= totalTicks) endDay();
        else intervalRef.current = window.setTimeout(loop, tickMs / (speedRef.current || 1));
    };
    loop();
  }, [endDay]);

  const actions = {
    startDay,
    setGameSpeed: (s: number) => setGameSpeed(s),
    toggleMallOpen: () => setStats(prev => ({ ...prev, isMallOpen: !prev.isMallOpen })),
    toggleAutoPassDay: () => setAutoPassDay(prev => !prev),
    
    // Menu Actions
    startNewGame: () => {
        setStats({
            money: INITIAL_MONEY,
            day: 1,
            dayProgress: 0,
            visitorsToday: 0,
            reputation: 50,
            mallLevel: 1,
            isMallOpen: false,
            dailyRevenue: 0,
        });
        setSpaces(JSON.parse(JSON.stringify(MALL_SPACES)));
        setTenants([]);
        setCampaigns(JSON.parse(JSON.stringify(CAMPAIGNS)));
        setDecorations(JSON.parse(JSON.stringify(DECORATIONS)));
        setAdSpots(JSON.parse(JSON.stringify(AD_SPOTS)));
        setHistory([]);
        setGameState('WELCOME');
    },

    continueGame: (): boolean => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const data = JSON.parse(saved);
                if (data.stats) setStats(data.stats);
                if (data.spaces) setSpaces(data.spaces);
                if (data.tenants) setTenants(data.tenants);
                if (data.campaigns) setCampaigns(data.campaigns);
                if (data.decorations) setDecorations(data.decorations);
                if (data.adSpots) setAdSpots(data.adSpots);
                if (data.history) setHistory(data.history);
                setGameState('PRE_DAY');
                return true;
            }
        } catch(e) { console.error("Load failed", e); }
        return false;
    },

    checkSaveExists: () => !!localStorage.getItem(STORAGE_KEY),
    
    unlockSpace: (spaceId: string) => {
        const space = spaces.find(s => s.id === spaceId);
        if (space && !space.unlocked && stats.money >= space.cost) {
            setStats(prev => ({ ...prev, money: prev.money - space.cost }));
            setSpaces(prev => prev.map(s => s.id === spaceId ? { ...s, unlocked: true } : s));
            audioManager.play('sale');
        }
    },
    // FIX: Generate unique ID for new tenant to avoid conflicts
    signLease: (spaceId: string, candidateId: string, type: LeaseType, value: number) => {
        const candidate = candidates.find(c => c.id === candidateId);
        const space = spaces.find(s => s.id === spaceId);
        
        if (space && candidate && !space.tenantId) {
            const isPopUp = type === 'popup';
            // Generate unique instance ID
            const instanceId = `${candidate.id}_${Date.now()}`;
            
            const newTenant: ActiveTenant = {
                ...candidate,
                id: instanceId, // Use unique ID
                originalId: candidate.id, // Keep ref to original
                spaceId,
                contractDay: stats.day,
                contractType: type,
                rentValue: value,
                satisfaction: 100,
                dailySales: 0,
                dailyVisitors: 0,
                inLoyaltyProgram: false,
                daysRemaining: isPopUp ? 5 : undefined
            };
            setTenants(prev => [...prev, newTenant]);
            setSpaces(prev => prev.map(s => s.id === spaceId ? { ...s, tenantId: instanceId } : s));
            audioManager.play('click');
        }
    },
    evictTenant: (tenantId: string) => {
        const tenant = tenants.find(t => t.id === tenantId);
        if (tenant) {
            setTenants(prev => prev.filter(t => t.id !== tenantId));
            setSpaces(prev => prev.map(s => s.id === tenant.spaceId ? { ...s, tenantId: undefined } : s));
        }
    },
    updateRent: (tenantId: string, newRent: number) => {
        setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, rentValue: newRent } : t));
    },
    
    runStorePromo: (tenantId: string) => {
        const cost = 500;
        if (stats.money >= cost) {
            setStats(prev => ({ ...prev, money: prev.money - cost }));
            setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, satisfaction: Math.min(100, t.satisfaction + 15), dailySales: t.dailySales + 500 } : t));
            audioManager.play('sale');
        }
    },
    toggleLoyalty: (tenantId: string) => {
        const cost = 1000;
        const tenant = tenants.find(t => t.id === tenantId);
        if (tenant && !tenant.inLoyaltyProgram && stats.money >= cost) {
            setStats(prev => ({ ...prev, money: prev.money - cost }));
            setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, inLoyaltyProgram: true, satisfaction: Math.min(100, t.satisfaction + 10) } : t));
            audioManager.play('click');
        }
    },

    startCampaign: (campaignId: string) => {
        const campaign = campaigns.find(c => c.id === campaignId);
        if (campaign && !campaign.active && stats.money >= campaign.cost) {
            setStats(prev => ({ ...prev, money: prev.money - campaign.cost }));
            setCampaigns(prev => prev.map(c => c.id === campaignId ? { ...c, active: true, daysLeft: c.duration } : c));
            audioManager.play('sale');
        }
    },

    activateDecoration: (decorId: string) => {
        const decor = decorations.find(d => d.id === decorId);
        if (decor && stats.money >= decor.cost) {
            if (!decor.active && decor.cost > 0) {
                 setStats(prev => ({ ...prev, money: prev.money - decor.cost }));
            }
            setDecorations(prev => prev.map(d => ({ ...d, active: d.id === decorId })));
            audioManager.play('click');
        }
    },
    
    unlockAdSpot: (spotId: string) => {
        const spot = adSpots.find(a => a.id === spotId);
        if (spot && !spot.unlocked && stats.money >= spot.cost) {
             setStats(prev => ({ ...prev, money: prev.money - spot.cost }));
             setAdSpots(prev => prev.map(a => a.id === spotId ? { ...a, unlocked: true } : a));
             audioManager.play('click');
        }
    },

    // Save/Load Logic
    exportGame: (): string => {
        const data = {
            stats,
            spaces,
            tenants,
            campaigns,
            decorations,
            adSpots,
            history
        };
        try {
            return btoa(JSON.stringify(data));
        } catch (e) {
            console.error("Failed to export save", e);
            return "";
        }
    },

    importGame: (saveString: string): boolean => {
        try {
            const data = JSON.parse(atob(saveString));
            if (data.stats && data.spaces && data.tenants) {
                setStats(data.stats);
                setSpaces(data.spaces);
                setTenants(data.tenants);
                if (data.campaigns) setCampaigns(data.campaigns);
                if (data.decorations) setDecorations(data.decorations);
                if (data.adSpots) setAdSpots(data.adSpots);
                if (data.history) setHistory(data.history);
                setGameState('PRE_DAY'); 
                return true;
            }
            return false;
        } catch (e) {
            console.error("Failed to import save", e);
            return false;
        }
    },

    restartGame: () => window.location.reload(),
    skipWelcome: () => {},
  };

  return {
    gameState, stats, spaces, tenants, candidates, campaigns, decorations, dailySummary, adSpots, history,
    gameSpeed, visitorVisuals, autoPassDay,
    actions
  };
}
