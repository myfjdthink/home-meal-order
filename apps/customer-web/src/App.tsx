import { orderStatusLabels, sampleOrders } from '@home-meal-order/shared';
import {
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Home,
  MapPin,
  Plus,
  ReceiptText,
  Search,
  ShoppingCart,
  UserRound,
} from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';

type Cart = Record<string, number>;
type Screen = 'menu' | 'orders' | 'profile' | 'checkout' | 'success';
type MainTab = Extract<Screen, 'menu' | 'orders' | 'profile'>;
type MealPeriod = 'lunch' | 'dinner';
type DishGroup = 'meat' | 'vegetable' | 'soup' | 'staple';

interface FoodImage {
  name: string;
  imageUrl: string;
}

interface MealSet {
  id: string;
  period: MealPeriod;
  title: string;
  priceCents: number;
  dishes: FoodImage[];
}

interface MenuDish {
  id: string;
  group: DishGroup;
  categoryId: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  tags: Array<{
    label: string;
    tone: 'green' | 'blue' | 'orange';
  }>;
}

interface DishCategory {
  id: string;
  name: string;
}

const customerAddress = '绿洲小区 6 栋 1801';
const deliveryWindows = ['今天 18:00-18:30', '今天 18:30-19:00'];

const imageUrls = {
  chicken:
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=240&q=80',
  greens:
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=240&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=240&q=80',
  rice: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=240&q=80',
  pork: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=240&q=80',
  fish: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=240&q=80',
  shrimp:
    'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=240&q=80',
  noodles:
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=240&q=80',
};

const mealSets: MealSet[] = [
  {
    dishes: [
      { imageUrl: imageUrls.chicken, name: '香菇滑鸡' },
      { imageUrl: imageUrls.greens, name: '蒜蓉西兰花' },
      { imageUrl: imageUrls.soup, name: '番茄蛋汤' },
      { imageUrl: imageUrls.rice, name: '白米饭' },
    ],
    id: 'lunch-a',
    period: 'lunch',
    priceCents: 5200,
    title: '今日午餐套餐A',
  },
  {
    dishes: [
      { imageUrl: imageUrls.pork, name: '红烧肉' },
      { imageUrl: imageUrls.noodles, name: '麻婆豆腐' },
      { imageUrl: imageUrls.soup, name: '番茄蛋汤' },
      { imageUrl: imageUrls.rice, name: '白米饭' },
    ],
    id: 'lunch-b',
    period: 'lunch',
    priceCents: 5800,
    title: '今日午餐套餐B',
  },
  {
    dishes: [
      { imageUrl: imageUrls.fish, name: '清蒸鲈鱼' },
      { imageUrl: imageUrls.greens, name: '蒜蓉青菜' },
      { imageUrl: imageUrls.soup, name: '紫菜蛋汤' },
      { imageUrl: imageUrls.rice, name: '杂粮饭' },
    ],
    id: 'dinner-a',
    period: 'dinner',
    priceCents: 6200,
    title: '今日晚餐套餐A',
  },
  {
    dishes: [
      { imageUrl: imageUrls.shrimp, name: '油焖大虾' },
      { imageUrl: imageUrls.chicken, name: '香菇滑鸡' },
      { imageUrl: imageUrls.greens, name: '清炒时蔬' },
      { imageUrl: imageUrls.soup, name: '菌菇汤' },
    ],
    id: 'dinner-b',
    period: 'dinner',
    priceCents: 6800,
    title: '今日晚餐套餐B',
  },
];

const dishGroups: Array<{ id: DishGroup; name: string }> = [
  { id: 'meat', name: '荤菜' },
  { id: 'vegetable', name: '素菜' },
  { id: 'soup', name: '例汤' },
  { id: 'staple', name: '主食' },
];

const dishCategories: Record<DishGroup, DishCategory[]> = {
  meat: [
    { id: 'chicken', name: '鸡肉' },
    { id: 'fish', name: '鱼类' },
    { id: 'seafood', name: '海鲜' },
    { id: 'pork', name: '猪肉' },
  ],
  soup: [
    { id: 'daily-soup', name: '今日汤' },
    { id: 'slow-soup', name: '慢炖汤' },
  ],
  staple: [
    { id: 'rice', name: '米饭' },
    { id: 'noodle', name: '面点' },
  ],
  vegetable: [
    { id: 'leafy', name: '叶菜' },
    { id: 'root', name: '根茎' },
  ],
};

const menuDishes: MenuDish[] = [
  {
    categoryId: 'chicken',
    description: '嫩滑鸡腿肉，香菇鲜香，适合午晚餐。',
    group: 'meat',
    id: 'dish-mushroom-chicken',
    imageUrl: imageUrls.chicken,
    name: '香菇滑鸡',
    priceCents: 1800,
    tags: [
      { label: '招牌', tone: 'green' },
      { label: '清淡', tone: 'green' },
      { label: '多规格', tone: 'orange' },
    ],
  },
  {
    categoryId: 'fish',
    description: '整条鲜鱼清蒸，葱姜去腥，口味清爽。',
    group: 'meat',
    id: 'dish-steamed-fish',
    imageUrl: imageUrls.fish,
    name: '清蒸鲈鱼',
    priceCents: 3600,
    tags: [
      { label: '鲜嫩', tone: 'green' },
      { label: '少油', tone: 'blue' },
    ],
  },
  {
    categoryId: 'seafood',
    description: '虾仁弹牙，咸香下饭，晚餐热卖。',
    group: 'meat',
    id: 'dish-shrimp',
    imageUrl: imageUrls.shrimp,
    name: '油焖大虾',
    priceCents: 4200,
    tags: [
      { label: '热卖', tone: 'orange' },
      { label: '微辣', tone: 'blue' },
    ],
  },
  {
    categoryId: 'pork',
    description: '肥瘦相间，入口软糯，适合两人分享。',
    group: 'meat',
    id: 'dish-braised-pork',
    imageUrl: imageUrls.pork,
    name: '红烧肉',
    priceCents: 3800,
    tags: [
      { label: '招牌', tone: 'green' },
      { label: '微甜', tone: 'orange' },
    ],
  },
  {
    categoryId: 'leafy',
    description: '蒜香足，锅气清爽，搭配荤菜刚好。',
    group: 'vegetable',
    id: 'dish-greens',
    imageUrl: imageUrls.greens,
    name: '蒜蓉青菜',
    priceCents: 1600,
    tags: [
      { label: '清爽', tone: 'green' },
      { label: '素菜', tone: 'blue' },
    ],
  },
  {
    categoryId: 'daily-soup',
    description: '番茄酸甜，蛋花软嫩，孩子也爱喝。',
    group: 'soup',
    id: 'dish-tomato-soup',
    imageUrl: imageUrls.soup,
    name: '番茄蛋汤',
    priceCents: 1500,
    tags: [
      { label: '热汤', tone: 'green' },
      { label: '清淡', tone: 'blue' },
    ],
  },
  {
    categoryId: 'rice',
    description: '东北大米现煮，适合搭配单点菜品。',
    group: 'staple',
    id: 'dish-rice',
    imageUrl: imageUrls.rice,
    name: '白米饭',
    priceCents: 300,
    tags: [{ label: '主食', tone: 'green' }],
  },
];

function formatShortMoney(cents: number) {
  return `¥${Math.round(cents / 100)}`;
}

function getQuantity(cart: Cart, itemId: string): number {
  return cart[itemId] ?? 0;
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-medium text-[#1f2933]">
      <span className="h-4 w-1 rounded-full bg-[#66c56c]" />
      {children}
    </h2>
  );
}

function AppFrame({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#eef0f3]">
      <div className="mx-auto min-h-screen max-w-[430px] bg-[#f5f6f8] shadow-[0_0_0_1px_rgba(20,30,45,0.06)]">
        {children}
      </div>
    </main>
  );
}

function FoodImageThumb({
  className = '',
  imageUrl,
  name,
}: {
  className?: string;
  imageUrl: string;
  name: string;
}) {
  return (
    <img
      alt={name}
      className={`bg-[#eef0f3] object-cover ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      src={imageUrl}
    />
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      aria-label={`添加 ${label}`}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff9800] text-white shadow-[0_8px_16px_rgba(255,152,0,0.25)] transition hover:bg-[#f28c00]"
      onClick={onClick}
      type="button"
    >
      <Plus size={16} strokeWidth={2.5} />
    </button>
  );
}

function MealSetCard({
  mealSet,
  onAdd,
}: {
  mealSet: MealSet;
  onAdd: () => void;
}) {
  return (
    <article className="w-[234px] shrink-0 rounded-lg bg-white p-3 shadow-[0_8px_18px_rgba(20,30,45,0.08)]">
      <h3 className="truncate text-base font-medium text-[#1f2933]">
        {mealSet.title}
      </h3>
      <div className="mt-3 flex gap-2">
        {mealSet.dishes.map((dish) => (
          <div className="w-[44px] min-w-0" key={dish.name}>
            <FoodImageThumb
              className="h-11 w-11 rounded-full"
              imageUrl={dish.imageUrl}
              name={dish.name}
            />
            <p className="mt-1 truncate text-center text-[11px] text-[#7c858f]">
              {dish.name}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <strong className="text-base font-medium text-[#ff9800]">
          {formatShortMoney(mealSet.priceCents)}
        </strong>
        <AddButton label={mealSet.title} onClick={onAdd} />
      </div>
    </article>
  );
}

function TagChip({ label, tone }: MenuDish['tags'][number]) {
  const styles = {
    blue: 'border-[#6bb5ff] bg-[#f2f8ff] text-[#3287d4]',
    green: 'border-[#68ca6d] bg-[#f3fff3] text-[#41b248]',
    orange: 'border-[#ffb445] bg-[#fff8eb] text-[#ff9800]',
  };

  return (
    <span
      className={`rounded border px-1.5 py-0.5 text-[11px] leading-none ${styles[tone]}`}
    >
      {label}
    </span>
  );
}

function DishCard({ dish, onAdd }: { dish: MenuDish; onAdd: () => void }) {
  return (
    <article className="flex min-h-[92px] items-center gap-3 rounded-xl bg-white p-2 shadow-[0_6px_16px_rgba(20,30,45,0.06)]">
      <FoodImageThumb
        className="h-[72px] w-[90px] rounded-lg"
        imageUrl={dish.imageUrl}
        name={dish.name}
      />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-medium text-[#1f2933]">
          {dish.name}
        </h3>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {dish.tags.map((tag) => (
            <TagChip key={tag.label} {...tag} />
          ))}
        </div>
        <p className="mt-2 text-sm font-medium text-[#ff9800]">
          {formatShortMoney(dish.priceCents)}
          <span className="text-xs">起</span>
        </p>
      </div>
      <AddButton label={dish.name} onClick={onAdd} />
    </article>
  );
}

function MenuScreen({
  activeDishCategoryId,
  activeDishGroup,
  activeMealPeriod,
  cart,
  onAdd,
  onCheckout,
  onDishCategoryChange,
  onDishGroupChange,
  onMealPeriodChange,
  searchTerm,
  setSearchTerm,
}: {
  activeDishCategoryId: string;
  activeDishGroup: DishGroup;
  activeMealPeriod: MealPeriod;
  cart: Cart;
  onAdd: (itemId: string) => void;
  onCheckout: () => void;
  onDishCategoryChange: (categoryId: string) => void;
  onDishGroupChange: (group: DishGroup) => void;
  onMealPeriodChange: (period: MealPeriod) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}) {
  const activeMealSets = mealSets.filter(
    (mealSet) => mealSet.period === activeMealPeriod,
  );
  const activeCategories = dishCategories[activeDishGroup];
  const visibleDishes = useMemo(() => {
    const keyword = searchTerm.trim();
    return menuDishes.filter((dish) => {
      const matchesGroup = dish.group === activeDishGroup;
      const matchesCategory = dish.categoryId === activeDishCategoryId;
      const matchesSearch =
        keyword.length === 0 ||
        dish.name.includes(keyword) ||
        dish.description.includes(keyword);
      return matchesGroup && matchesCategory && matchesSearch;
    });
  }, [activeDishCategoryId, activeDishGroup, searchTerm]);
  const cartSummary = getCartSummary(cart);

  return (
    <section className="min-h-screen bg-[#f5f6f8] px-5 pt-[18px] pb-40">
      <label className="flex h-10 items-center gap-2 rounded-full bg-white px-3 text-[#98a0aa]">
        <Search size={18} />
        <input
          aria-label="搜索菜品"
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#1f2933] outline-none placeholder:text-[#98a0aa]"
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="搜索菜品"
          value={searchTerm}
        />
      </label>

      <section className="mt-3">
        <SectionTitle>今日套餐</SectionTitle>
        <div className="mt-3 flex gap-2">
          {[
            ['lunch', '午餐'],
            ['dinner', '晚餐'],
          ].map(([value, label]) => (
            <button
              className={[
                'h-7 min-w-[58px] rounded px-3 text-sm font-semibold transition',
                activeMealPeriod === value
                  ? 'bg-[#66c56c] text-white'
                  : 'bg-white text-[#4b5563]',
              ].join(' ')}
              key={value}
              onClick={() => onMealPeriodChange(value as MealPeriod)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="hide-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {activeMealSets.map((mealSet) => (
            <MealSetCard
              key={mealSet.id}
              mealSet={mealSet}
              onAdd={() => onAdd(mealSet.id)}
            />
          ))}
        </div>
      </section>

      <section className="mt-5">
        <SectionTitle>单点菜单</SectionTitle>
        <div className="hide-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {dishGroups.map((group) => (
            <button
              className={[
                'h-8 shrink-0 rounded-full px-4 text-sm font-semibold transition',
                activeDishGroup === group.id
                  ? 'bg-[#e3f9e4] text-[#41b248]'
                  : 'bg-white text-[#4b5563]',
              ].join(' ')}
              key={group.id}
              onClick={() => onDishGroupChange(group.id)}
              type="button"
            >
              {group.name}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[62px_1fr] gap-2">
          <nav aria-label="单点分类" className="flex flex-col">
            {activeCategories.map((category) => {
              const isActive = activeDishCategoryId === category.id;
              return (
                <button
                  className={[
                    'relative h-[44px] bg-white text-sm transition first:rounded-t-md last:rounded-b-md',
                    isActive
                      ? 'font-semibold text-[#1f2933]'
                      : 'text-[#4b5563]',
                  ].join(' ')}
                  key={category.id}
                  onClick={() => onDishCategoryChange(category.id)}
                  type="button"
                >
                  {isActive ? (
                    <span className="absolute top-2 left-0 h-6 w-1 rounded-r-full bg-[#66c56c]" />
                  ) : null}
                  {category.name}
                </button>
              );
            })}
          </nav>

          <div className="space-y-3">
            {visibleDishes.length > 0 ? (
              visibleDishes.map((dish) => (
                <DishCard
                  dish={dish}
                  key={dish.id}
                  onAdd={() => onAdd(dish.id)}
                />
              ))
            ) : (
              <div className="rounded-xl bg-white px-4 py-8 text-center text-sm text-[#7c858f]">
                暂无匹配菜品
              </div>
            )}
          </div>
        </div>
      </section>

      {cartSummary.count > 0 ? (
        <CartBar
          count={cartSummary.count}
          onCheckout={onCheckout}
          totalCents={cartSummary.totalCents}
        />
      ) : null}
    </section>
  );
}

function OrdersScreen({ onBack }: { onBack: () => void }) {
  return (
    <section className="min-h-screen bg-[#f5f6f8] px-5 pt-5 pb-28">
      <HeaderBackButton onBack={onBack} />
      <SectionTitle>我的订单</SectionTitle>
      <div className="mt-4 space-y-3">
        {sampleOrders.map((order) => (
          <article
            className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)]"
            key={order.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#98a0aa]">{order.id}</p>
                <h2 className="mt-1 font-medium text-[#1f2933]">
                  {order.itemSummary}
                </h2>
              </div>
              <span className="rounded-full bg-[#e3f9e4] px-3 py-1 text-xs font-medium text-[#41b248]">
                {orderStatusLabels[order.status]}
              </span>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-[#4b5563]">
              <p className="flex items-center gap-2">
                <Clock3 size={15} />
                {order.deliveryDate}{' '}
                {order.mealPeriod === 'lunch' ? '午餐' : '晚餐'}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={15} />
                {order.address}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProfileScreen({ onBack }: { onBack: () => void }) {
  return (
    <section className="min-h-screen bg-[#f5f6f8] px-5 pt-5 pb-28">
      <HeaderBackButton onBack={onBack} />
      <SectionTitle>我的</SectionTitle>
      <article className="mt-4 rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)]">
        <h1 className="text-xl font-medium text-[#1f2933]">美华住家饭会员</h1>
        <p className="mt-3 rounded-lg bg-[#f5f6f8] p-3 text-sm text-[#4b5563]">
          默认地址：{customerAddress}
        </p>
      </article>
    </section>
  );
}

function CheckoutScreen({
  cart,
  onBack,
  onSubmit,
}: {
  cart: Cart;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const cartItems = getCartItems(cart);
  const cartSummary = getCartSummary(cart);

  return (
    <section className="min-h-screen bg-[#f5f6f8] px-5 pt-5 pb-10">
      <HeaderBackButton onBack={onBack} />
      <SectionTitle>确认订单</SectionTitle>

      <article className="mt-4 rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)]">
        <h2 className="font-medium text-[#1f2933]">配送信息</h2>
        <div className="mt-3 space-y-3 text-sm text-[#4b5563]">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 shrink-0" size={16} />
            {customerAddress}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {deliveryWindows.map((window, index) => (
              <button
                className={[
                  'rounded-lg px-3 py-2 text-left text-xs font-medium',
                  index === 0
                    ? 'bg-[#e3f9e4] text-[#41b248]'
                    : 'bg-[#f5f6f8] text-[#4b5563]',
                ].join(' ')}
                key={window}
                type="button"
              >
                {window}
              </button>
            ))}
          </div>
        </div>
      </article>

      <article className="mt-3 rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)]">
        <h2 className="font-medium text-[#1f2933]">餐品明细</h2>
        <div className="mt-3 space-y-3">
          {cartItems.map((item) => (
            <div
              className="flex items-center justify-between gap-3 text-sm"
              key={item.id}
            >
              <span className="text-[#4b5563]">
                {item.name} x{item.quantity}
              </span>
              <strong>
                {formatShortMoney(item.priceCents * item.quantity)}
              </strong>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#edf0f3] pt-4">
          <span className="text-sm text-[#4b5563]">合计</span>
          <strong className="text-xl text-[#ff9800]">
            {formatShortMoney(cartSummary.totalCents)}
          </strong>
        </div>
      </article>

      <button
        className="mt-5 h-11 w-full rounded-lg bg-[#66c56c] text-sm font-semibold text-white"
        disabled={cartSummary.count === 0}
        onClick={onSubmit}
        type="button"
      >
        提交订单
      </button>
    </section>
  );
}

function SuccessScreen({ onBackToMenu }: { onBackToMenu: () => void }) {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-[#f5f6f8] px-6 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e3f9e4] text-[#41b248]">
        <CheckCircle2 size={42} />
      </span>
      <h1 className="mt-6 text-2xl font-medium text-[#1f2933]">下单成功</h1>
      <p className="mt-3 text-sm leading-6 text-[#4b5563]">
        店主会尽快确认餐品和配送时间，确认后可在订单里查看进度。
      </p>
      <button
        className="mt-8 h-11 w-full rounded-lg bg-[#66c56c] text-sm font-semibold text-white"
        onClick={onBackToMenu}
        type="button"
      >
        继续点餐
      </button>
    </section>
  );
}

function HeaderBackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4b5563]"
      onClick={onBack}
      type="button"
    >
      <ChevronLeft size={20} />
    </button>
  );
}

function CartBar({
  count,
  onCheckout,
  totalCents,
}: {
  count: number;
  onCheckout: () => void;
  totalCents: number;
}) {
  return (
    <footer className="fixed inset-x-0 bottom-[84px] z-20 px-5">
      <div className="mx-auto flex max-w-[390px] items-center justify-between gap-4 rounded-full bg-white p-2.5 shadow-[0_8px_26px_rgba(20,30,45,0.14)]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff9800] text-white">
            <ShoppingCart size={19} />
          </span>
          <div>
            <p className="text-xs text-[#7c858f]">{count} 件</p>
            <strong className="text-base text-[#1f2933]">
              {formatShortMoney(totalCents)}
            </strong>
          </div>
        </div>
        <button
          className="h-9 rounded-full bg-[#66c56c] px-5 text-sm font-semibold text-white"
          onClick={onCheckout}
          type="button"
        >
          去结算
        </button>
      </div>
    </footer>
  );
}

function BottomTabBar({
  activeTab,
  onChange,
}: {
  activeTab: MainTab;
  onChange: (tab: MainTab) => void;
}) {
  const tabs = [
    { icon: Home, label: '点餐', value: 'menu' },
    { icon: ReceiptText, label: '订单', value: 'orders' },
    { icon: UserRound, label: '我的', value: 'profile' },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30">
      <div className="mx-auto grid max-w-[430px] grid-cols-3 border-t border-[#edf0f3] bg-white/96 px-8 pt-2 pb-4 shadow-[0_-8px_22px_rgba(20,30,45,0.06)] backdrop-blur">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.value;
          return (
            <button
              className={[
                'flex flex-col items-center gap-1 rounded-xl py-1 text-xs font-medium transition',
                isActive ? 'text-[#41b248]' : 'text-[#7c858f]',
              ].join(' ')}
              key={tab.value}
              onClick={() => onChange(tab.value)}
              type="button"
            >
              <Icon size={20} strokeWidth={2.1} />
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function getMenuItem(itemId: string) {
  const dish = menuDishes.find((item) => item.id === itemId);
  if (dish) {
    return {
      id: dish.id,
      name: dish.name,
      priceCents: dish.priceCents,
    };
  }
  const mealSet = mealSets.find((item) => item.id === itemId);
  if (mealSet) {
    return {
      id: mealSet.id,
      name: mealSet.title,
      priceCents: mealSet.priceCents,
    };
  }
  return null;
}

function getCartItems(cart: Cart) {
  return Object.entries(cart)
    .map(([itemId, quantity]) => {
      const item = getMenuItem(itemId);
      return item ? { ...item, quantity } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}

function getCartSummary(cart: Cart) {
  return getCartItems(cart).reduce(
    (summary, item) => ({
      count: summary.count + item.quantity,
      totalCents: summary.totalCents + item.quantity * item.priceCents,
    }),
    { count: 0, totalCents: 0 },
  );
}

export function App() {
  const [activeMealPeriod, setActiveMealPeriod] = useState<MealPeriod>('lunch');
  const [activeDishGroup, setActiveDishGroup] = useState<DishGroup>('meat');
  const [activeDishCategoryId, setActiveDishCategoryId] =
    useState<string>('chicken');
  const [cart, setCart] = useState<Cart>({});
  const [screen, setScreen] = useState<Screen>('menu');
  const [searchTerm, setSearchTerm] = useState('');

  function addItem(itemId: string) {
    setCart((current) => ({
      ...current,
      [itemId]: getQuantity(current, itemId) + 1,
    }));
  }

  function changeDishGroup(group: DishGroup) {
    setActiveDishGroup(group);
    setActiveDishCategoryId(dishCategories[group][0]?.id ?? '');
  }

  function changeDishCategory(categoryId: string) {
    setActiveDishCategoryId(categoryId);
  }

  function changeMainTab(tab: MainTab) {
    setScreen(tab);
  }

  if (screen === 'orders') {
    return (
      <AppFrame>
        <OrdersScreen onBack={() => setScreen('menu')} />
        <BottomTabBar activeTab="orders" onChange={changeMainTab} />
      </AppFrame>
    );
  }

  if (screen === 'profile') {
    return (
      <AppFrame>
        <ProfileScreen onBack={() => setScreen('menu')} />
        <BottomTabBar activeTab="profile" onChange={changeMainTab} />
      </AppFrame>
    );
  }

  if (screen === 'checkout') {
    return (
      <AppFrame>
        <CheckoutScreen
          cart={cart}
          onBack={() => setScreen('menu')}
          onSubmit={() => {
            setCart({});
            setScreen('success');
          }}
        />
      </AppFrame>
    );
  }

  if (screen === 'success') {
    return (
      <AppFrame>
        <SuccessScreen onBackToMenu={() => setScreen('menu')} />
      </AppFrame>
    );
  }

  return (
    <AppFrame>
      <MenuScreen
        activeDishCategoryId={activeDishCategoryId}
        activeDishGroup={activeDishGroup}
        activeMealPeriod={activeMealPeriod}
        cart={cart}
        onAdd={addItem}
        onCheckout={() => setScreen('checkout')}
        onDishCategoryChange={changeDishCategory}
        onDishGroupChange={changeDishGroup}
        onMealPeriodChange={setActiveMealPeriod}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <BottomTabBar activeTab="menu" onChange={changeMainTab} />
    </AppFrame>
  );
}
