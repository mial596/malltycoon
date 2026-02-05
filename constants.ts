
import type { TenantCandidate, MallSpace, MarketingCampaign, Decoration, AdSpot } from './types';

export const INITIAL_MONEY = 50000; 
export const DAY_DURATION_MS = 60000; 

export const MALL_SPACES: MallSpace[] = [
    { id: 's1', name: 'Local A1', size: 'small', unlocked: true, cost: 0 },
    { id: 's2', name: 'Local A2', size: 'small', unlocked: true, cost: 0 },
    { id: 's3', name: 'Local A3', size: 'medium', unlocked: true, cost: 0 },
    { id: 's4', name: 'Local B1', size: 'medium', unlocked: false, cost: 15000 },
    { id: 's5', name: 'Local B2', size: 'large', unlocked: false, cost: 25000 },
    { id: 's6', name: 'Food Court 1', size: 'small', unlocked: false, cost: 8000 },
    { id: 's7', name: 'Cinema Hall', size: 'large', unlocked: false, cost: 50000 },
    { id: 's8', name: 'Tech Corner', size: 'medium', unlocked: false, cost: 20000 },
];

export const TENANT_CANDIDATES: TenantCandidate[] = [
    // Fashion
    { id: 'zara_clone', name: 'Zaragossa', category: 'fashion', icon: '👗', minSize: 'medium', baseTraffic: 50, appeal: 80, wallet: 500, description: 'Moda rápida muy popular.' },
    { id: 'hm_clone', name: 'H&N', category: 'fashion', icon: '👕', minSize: 'medium', baseTraffic: 45, appeal: 75, wallet: 450, description: 'Ropa básica para todos.' },
    { id: 'gucci_clone', name: 'Gucciara', category: 'fashion', icon: '👜', minSize: 'small', baseTraffic: 15, appeal: 95, wallet: 1200, description: 'Lujo exclusivo.' },
    { id: 'nike_clone', name: 'JustDoIt Sports', category: 'fashion', icon: '👟', minSize: 'medium', baseTraffic: 60, appeal: 85, wallet: 800, description: 'Ropa deportiva líder.' },
    { id: 'primark_clone', name: 'Primarkdo', category: 'fashion', icon: '👚', minSize: 'large', baseTraffic: 150, appeal: 50, wallet: 800, description: 'Ropa barata, caos asegurado.' },
    { id: 'decathlon_clone', name: 'Decantalon', category: 'fashion', icon: '⛺', minSize: 'large', baseTraffic: 85, appeal: 80, wallet: 900, description: 'Deporte para todos los bolsillos.' },
    
    // Food & Supermarkets
    { id: 'mcd_clone', name: 'McRonalds', category: 'food', icon: '🍔', minSize: 'small', baseTraffic: 80, appeal: 60, wallet: 300, description: 'Comida rápida masiva.' },
    { id: 'bk_clone', name: 'Burkey Kin', category: 'food', icon: '👑', minSize: 'small', baseTraffic: 75, appeal: 60, wallet: 350, description: 'A la parrilla sabe mejor.' },
    { id: 'kfc_clone', name: 'KFCroak', category: 'food', icon: '🍗', minSize: 'small', baseTraffic: 70, appeal: 55, wallet: 320, description: 'Pollo frito crujiente.' },
    { id: 'starbucks_clone', name: 'Starbocks', category: 'food', icon: '☕', minSize: 'small', baseTraffic: 60, appeal: 70, wallet: 400, description: 'Café caro y wifi.' },
    { id: 'sushi_clone', name: 'Sushi Zen', category: 'food', icon: '🍣', minSize: 'medium', baseTraffic: 30, appeal: 85, wallet: 600, description: 'Japonés de calidad.' },
    { id: 'carrefour_clone', name: 'Cañefur', category: 'food', icon: '🛒', minSize: 'large', baseTraffic: 110, appeal: 70, wallet: 1000, description: 'Hipermercado que tiene de todo.' },
    { id: 'superia_clone', name: 'Superia', category: 'food', icon: '🥦', minSize: 'medium', baseTraffic: 50, appeal: 65, wallet: 500, description: 'Supermercado de confianza.' },

    // Tech & Culture
    { id: 'apple_clone', name: 'Pear Store', category: 'tech', icon: '📱', minSize: 'large', baseTraffic: 100, appeal: 100, wallet: 2000, description: 'El gigante tecnológico.' },
    { id: 'fnac_clone', name: 'Efnak', category: 'tech', icon: '💿', minSize: 'large', baseTraffic: 90, appeal: 85, wallet: 1200, description: 'Tecnología y cultura.' },
    { id: 'gamestop_clone', name: 'GameSpot', category: 'tech', icon: '🎮', minSize: 'small', baseTraffic: 40, appeal: 65, wallet: 350, description: 'Videojuegos y merch.' },
    { id: 'mediamarkt_clone', name: 'MegaMako', category: 'tech', icon: '📺', minSize: 'large', baseTraffic: 95, appeal: 70, wallet: 1100, description: '¡Yo no soy tonto!' },

    // Entertainment & Services
    { id: 'casa_libro', name: 'Casa del Cuadernillo', category: 'entertainment', icon: '📚', minSize: 'medium', baseTraffic: 40, appeal: 75, wallet: 600, description: 'Libros y papelería.' },
    { id: 'cinema', name: 'CineMax', category: 'entertainment', icon: '🎬', minSize: 'large', baseTraffic: 120, appeal: 90, wallet: 1500, description: 'Cine multicines.' },
    { id: 'lego_clone', name: 'Blockos', category: 'entertainment', icon: '🧱', minSize: 'small', baseTraffic: 45, appeal: 95, wallet: 700, description: 'Bloques de construcción.' },
    { id: 'gym', name: 'FitLife', category: 'services', icon: '💪', minSize: 'medium', baseTraffic: 35, appeal: 50, wallet: 400, description: 'Gimnasio 24h.' },
    { id: 'salon', name: 'Chic Cuts', category: 'services', icon: '💇‍♀️', minSize: 'small', baseTraffic: 20, appeal: 60, wallet: 300, description: 'Estilismo y belleza.' },
    { id: 'ikea_clone', name: 'Mueblea', category: 'services', icon: '🪑', minSize: 'large', baseTraffic: 100, appeal: 90, wallet: 1100, description: 'Muebles y laberintos.' },
];

export const CAMPAIGNS: MarketingCampaign[] = [
    { id: 'flyers', name: 'Reparto de Flyers', cost: 500, duration: 3, impactMultiplier: 1.2, description: 'Publicidad local barata.', active: false, daysLeft: 0 },
    { id: 'radio', name: 'Cuña de Radio', cost: 2000, duration: 7, impactMultiplier: 1.5, description: 'Llega a los conductores.', active: false, daysLeft: 0 },
    { id: 'influencer', name: 'Influencer Local', cost: 5000, duration: 1, impactMultiplier: 3.0, description: 'Explosión de tráfico de un día.', active: false, daysLeft: 0 },
    { id: 'tv_ad', name: 'Anuncio TV Prime', cost: 15000, duration: 14, impactMultiplier: 2.2, description: 'Prestigio y masa crítica.', active: false, daysLeft: 0 },
];

export const AD_SPOTS: AdSpot[] = [
    { id: 'kiosks', name: 'Mupis Digitales', cost: 2500, revenuePerVisitor: 0.5, trafficBonus: 1.05, unlocked: false, description: 'Pantallas en pasillos.' },
    { id: 'billboard', name: 'Valla Exterior', cost: 8000, revenuePerVisitor: 1.0, trafficBonus: 1.15, unlocked: false, description: 'Visible desde la autovía.' },
    { id: 'atrium', name: 'Pantalla Atrio', cost: 15000, revenuePerVisitor: 2.5, trafficBonus: 1.10, unlocked: false, description: 'Pantalla gigante central.' },
];

export const DECORATIONS: Decoration[] = [
    { id: 'neutral', name: 'Estilo Moderno', cost: 0, maintenance: 50, attractionBonus: 1.0, season: 'neutral', active: true },
    { id: 'plants', name: 'Jardín Interior', cost: 2000, maintenance: 150, attractionBonus: 1.15, season: 'neutral', active: false },
    { id: 'christmas', name: 'Navidad Mágica', cost: 5000, maintenance: 300, attractionBonus: 1.4, season: 'christmas', active: false },
    { id: 'halloween', name: 'Halloween Spooky', cost: 3000, maintenance: 200, attractionBonus: 1.25, season: 'halloween', active: false },
    { id: 'summer', name: 'Festival de Verano', cost: 4000, maintenance: 250, attractionBonus: 1.3, season: 'summer', active: false },
];

export const LOYALTY_LEVELS = [
    { level: 1, points: 0, name: 'Bronze', bonus: 0.05 },
    { level: 2, points: 100, name: 'Silver', bonus: 0.10 },
    { level: 3, points: 500, name: 'Gold', bonus: 0.20 },
    { level: 4, points: 1000, name: 'Platinum', bonus: 0.35 },
    { level: 5, points: 2500, name: 'Diamond', bonus: 0.50 },
];
