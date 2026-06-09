export const userRoles = ['admin', 'merchant', 'customer'] as const;

export type UserRole = (typeof userRoles)[number];

export const orderStatuses = [
  'pending_confirmation',
  'confirmed',
  'preparing',
  'ready_for_delivery',
  'delivering',
  'completed',
  'cancelled',
] as const;

export type OrderStatus = (typeof orderStatuses)[number];

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending_confirmation: '待确认',
  confirmed: '已确认',
  preparing: '备餐中',
  ready_for_delivery: '待配送',
  delivering: '配送中',
  completed: '已完成',
  cancelled: '已取消',
};

const orderStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  pending_confirmation: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['ready_for_delivery'],
  ready_for_delivery: ['delivering'],
  delivering: ['completed'],
  completed: [],
  cancelled: [],
};

export function canTransitionOrderStatus(
  from: OrderStatus,
  to: OrderStatus,
): boolean {
  return orderStatusTransitions[from].includes(to);
}

export interface DishCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface Dish {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceCents: number;
  unit: string;
  tags: string[];
  imageUrl?: string;
  isAvailable: boolean;
  isSoldOut: boolean;
}

export interface OrderSummary {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  mealPeriod: 'lunch' | 'dinner';
  deliveryDate: string;
  status: OrderStatus;
  totalCents: number;
  itemSummary: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  lowStockThreshold: number;
}

export function formatMoney(cents: number): string {
  return `¥${(cents / 100).toFixed(2)}`;
}

export const sampleCategories: DishCategory[] = [
  { id: 'home-style', name: '家常小炒', sortOrder: 10 },
  { id: 'soup', name: '汤品', sortOrder: 20 },
  { id: 'set', name: '套餐', sortOrder: 30 },
];

export const sampleDishes: Dish[] = [
  {
    id: 'dish-braised-pork',
    categoryId: 'home-style',
    name: '红烧肉',
    description: '肥瘦相间，入口软糯，适合两人分享。',
    priceCents: 3800,
    unit: '份',
    tags: ['招牌', '微甜'],
    isAvailable: true,
    isSoldOut: false,
  },
  {
    id: 'dish-tomato-egg',
    categoryId: 'home-style',
    name: '番茄炒蛋',
    description: '酸甜开胃，孩子也爱吃。',
    priceCents: 1800,
    unit: '份',
    tags: ['下饭'],
    isAvailable: true,
    isSoldOut: false,
  },
  {
    id: 'dish-chicken-soup',
    categoryId: 'soup',
    name: '玉米鸡汤',
    description: '慢炖鸡汤，清甜不腻。',
    priceCents: 2600,
    unit: '盅',
    tags: ['热汤'],
    isAvailable: true,
    isSoldOut: false,
  },
  {
    id: 'set-family',
    categoryId: 'set',
    name: '二人家常套餐',
    description: '两菜一汤，适合工作日晚餐。',
    priceCents: 6800,
    unit: '套',
    tags: ['套餐', '晚餐'],
    isAvailable: true,
    isSoldOut: false,
  },
];

export const sampleOrders: OrderSummary[] = [
  {
    id: 'HMO-20260609-001',
    customerName: '李女士',
    phone: '13800000001',
    address: '幸福花园 3 栋 1202',
    mealPeriod: 'dinner',
    deliveryDate: '2026-06-09',
    status: 'pending_confirmation',
    totalCents: 6800,
    itemSummary: '二人家常套餐 x1',
  },
  {
    id: 'HMO-20260609-002',
    customerName: '王先生',
    phone: '13800000002',
    address: '湖畔公寓 8 栋 502',
    mealPeriod: 'lunch',
    deliveryDate: '2026-06-09',
    status: 'preparing',
    totalCents: 5600,
    itemSummary: '红烧肉 x1，玉米鸡汤 x1',
  },
];

export const sampleInventory: InventoryItem[] = [
  {
    id: 'ingredient-pork',
    name: '五花肉',
    unit: 'kg',
    quantity: 4.2,
    lowStockThreshold: 3,
  },
  {
    id: 'ingredient-egg',
    name: '鸡蛋',
    unit: '个',
    quantity: 38,
    lowStockThreshold: 24,
  },
  {
    id: 'ingredient-corn',
    name: '玉米',
    unit: '根',
    quantity: 12,
    lowStockThreshold: 10,
  },
];
