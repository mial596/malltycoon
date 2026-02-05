
export type ShopCategory = 'fashion' | 'food' | 'tech' | 'entertainment' | 'services';

export type LeaseType = 'fixed' | 'revenue_share' | 'traffic' | 'popup';

export interface TenantCandidate {
  id: string;
  name: string;
  category: ShopCategory;
  icon: string;
  minSize: 'small' | 'medium' | 'large';
  baseTraffic: number;
  appeal: number;
  wallet: number; // Max rent willingness
  description: string;
}

export interface ActiveTenant extends TenantCandidate {
  spaceId: string;
  contractDay: number;
  contractType: LeaseType;
  rentValue: number; // Stores the fixed rent OR the % value OR the per-visitor fee
  satisfaction: number;
  dailySales: number;
  dailyVisitors: number; // Track visitors specifically for this store
  inLoyaltyProgram: boolean;
  daysRemaining?: number; // For Pop-ups
  originalId?: string; // Reference to the candidate ID
}

export interface MallSpace {
  id: string;
  name: string;
  size: 'small' | 'medium' | 'large';
  unlocked: boolean;
  cost: number;
  tenantId?: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  cost: number;
  duration: number;
  impactMultiplier: number;
  description: string;
  active: boolean;
  daysLeft: number;
}

export interface AdSpot {
    id: string;
    name: string;
    cost: number;
    revenuePerVisitor: number; // Passive income per global visitor
    trafficBonus: number; // Slight boost to mall appeal
    unlocked: boolean;
    description: string;
}

export interface Decoration {
  id: string;
  name: string;
  cost: number;
  maintenance: number;
  attractionBonus: number;
  season: 'neutral' | 'christmas' | 'halloween' | 'summer';
  active: boolean;
}

export interface GameStats {
  money: number;
  day: number;
  dayProgress: number;
  visitorsToday: number;
  reputation: number;
  mallLevel: number;
  isMallOpen: boolean;
  dailyRevenue: number;
}

export type GameState = 'MENU' | 'PRE_DAY' | 'IN_PROGRESS' | 'END_OF_DAY' | 'GAME_OVER' | 'WELCOME';

export interface DailySummary {
  day: number;
  revenue: number;
  expenses: number;
  profit: number;
  visitors: number;
  adRevenue?: number;
  cogs?: number;
  wages?: number;
  customers?: number; 
}

export type ManagementTab = 'leasing' | 'marketing' | 'decoration' | 'stats';

export interface RandomEvent {
    id: string;
    title: string;
    description: string;
    type: 'positive' | 'negative' | 'neutral';
    effect: any;
}

export interface VisitorVisual {
    id: number;
    emoji: string;
    x: number;
    y: number;
    targetSpaceId?: string;
}

export interface StoreTheme {
    id: string;
    name: string;
    cost: number;
    purchased: boolean;
    primary: string;
    hover: string;
    text: string;
    shadow: string;
}

// Additional Types for legacy/unused components compatibility

export interface Product {
    id: string;
    name: string;
    icon: string;
    purchasePrice: number;
    sellingPrice: number;
    stock: number;
    backroomStock: number;
}

export interface Employee {
    id: string;
    name: string;
    type: 'intern' | 'delivery' | 'manager';
    hired: boolean;
    description: string;
    wage: number;
    efficiency: number;
    assignedZone?: string;
}

export interface Upgrade {
    id: string;
    name: string;
    level: number;
    maxLevel: number;
    cost: (level: number) => number;
    description: string;
    isExpansion: boolean;
}

export interface Delivery {
    id: string;
    arrivalTime: number;
    items: { productId: string }[];
    expediteCost: number;
}

export interface License {
    id: string;
    name: string;
    unlocked: boolean;
    description: string;
    products: string[];
    cost: number;
}

export interface DeliveryZone {
    id: string;
    name: string;
    unlocked: boolean;
    description: string;
    cost: number;
    demandMultiplier: number;
}
