import {
  formatMoney,
  orderStatusLabels,
  sampleCategories,
  sampleDishes,
  sampleInventory,
  sampleOrders,
} from '@home-meal-order/shared';
import { Button } from '@home-meal-order/ui';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  PackageCheck,
  Plus,
  Search,
  ShoppingBasket,
  Snowflake,
  Soup,
  Tags,
  Truck,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

type WorkbenchSection =
  | 'orders'
  | 'menu'
  | 'sets'
  | 'basket'
  | 'delivery'
  | 'fridge'
  | 'billing'
  | 'categories';

interface WorkbenchEntry {
  detail: string;
  icon: LucideIcon;
  id: WorkbenchSection;
  label: string;
}

const workbenchEntries: WorkbenchEntry[] = [
  {
    detail: '2 单待处理',
    icon: ClipboardList,
    id: 'orders',
    label: '订单',
  },
  {
    detail: '4 个菜品',
    icon: Soup,
    id: 'menu',
    label: '菜单管理',
  },
  {
    detail: '2 套在售',
    icon: PackageCheck,
    id: 'sets',
    label: '套餐管理',
  },
  {
    detail: '明日采购',
    icon: ShoppingBasket,
    id: 'basket',
    label: '菜篮采购',
  },
  {
    detail: '2 条路线',
    icon: Truck,
    id: 'delivery',
    label: '配送清单',
  },
  {
    detail: '3 个食材',
    icon: Snowflake,
    id: 'fridge',
    label: '冰箱/库存',
  },
  {
    detail: '今日收款',
    icon: WalletCards,
    id: 'billing',
    label: '账单',
  },
  {
    detail: '排序与显示',
    icon: Tags,
    id: 'categories',
    label: '分类管理',
  },
];

const mealSets = [
  {
    description: '红烧肉、番茄炒蛋、玉米鸡汤，适合两人晚餐。',
    id: 'set-family',
    name: '二人家常套餐',
    priceCents: 6800,
    status: '今日推荐',
  },
  {
    description: '番茄炒蛋、清炒时蔬、米饭两份，适合轻食午餐。',
    id: 'set-light',
    name: '轻食午餐套餐',
    priceCents: 4200,
    status: '午餐可订',
  },
];

const basketItems = [
  {
    amount: '3 kg',
    name: '五花肉',
    note: '补足明日晚餐套餐',
    source: '社区生鲜',
  },
  {
    amount: '40 个',
    name: '鸡蛋',
    note: '番茄炒蛋与儿童餐',
    source: '固定供应商',
  },
  {
    amount: '12 根',
    name: '玉米',
    note: '鸡汤备料',
    source: '菜市场',
  },
];

const billingItems = [
  { label: '订单收入', value: 12400 },
  { label: '配送费', value: 600 },
  { label: '平台服务费', value: -800 },
];

async function loadDashboard() {
  return {
    orders: sampleOrders,
    dishes: sampleDishes,
    inventory: sampleInventory,
  };
}

function SectionHeader({
  action,
  detail,
  title,
}: {
  action?: string;
  detail: string;
  title: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-medium text-[#41b248]">{detail}</p>
        <h2 className="mt-1 text-xl font-semibold text-[#1f2933]">{title}</h2>
      </div>
      {action ? (
        <Button className="rounded-lg bg-[#66c56c] px-4 text-white hover:bg-[#55b75c]">
          <Plus size={16} />
          {action}
        </Button>
      ) : null}
    </div>
  );
}

function StatusPill({
  tone,
  children,
}: {
  tone: 'green' | 'orange';
  children: string;
}) {
  const styles =
    tone === 'green'
      ? 'bg-[#e3f9e4] text-[#41b248]'
      : 'bg-[#fff8eb] text-[#ff9800]';

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>
      {children}
    </span>
  );
}

function OrdersPanel() {
  return (
    <section>
      <SectionHeader detail="今日订单" title="待处理订单" />
      <div className="space-y-3">
        {sampleOrders.map((order) => (
          <article
            className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
            key={order.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#98a0aa]">{order.id}</p>
                <h3 className="mt-1 font-semibold text-[#1f2933]">
                  {order.customerName}
                </h3>
              </div>
              <StatusPill tone="green">
                {orderStatusLabels[order.status]}
              </StatusPill>
            </div>
            <p className="mt-3 text-sm text-[#4b5563]">{order.itemSummary}</p>
            <div className="mt-4 grid gap-2 rounded-lg bg-[#f5f6f8] p-3 text-sm text-[#4b5563]">
              <p>{order.address}</p>
              <p>
                {order.deliveryDate} /{' '}
                {order.mealPeriod === 'lunch' ? '午餐' : '晚餐'}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <strong className="text-lg text-[#ff9800]">
                {formatMoney(order.totalCents)}
              </strong>
              <Button className="rounded-lg bg-[#66c56c] px-4 text-white hover:bg-[#55b75c]">
                处理
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MenuPanel() {
  return (
    <section>
      <SectionHeader action="新增" detail="菜单管理" title="今日上架菜品" />
      <div className="space-y-3">
        {sampleDishes.map((dish) => (
          <article
            className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
            key={dish.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#1f2933]">{dish.name}</h3>
                <p className="mt-1 text-sm leading-5 text-[#4b5563]">
                  {dish.description}
                </p>
              </div>
              <strong className="text-[#ff9800]">
                {formatMoney(dish.priceCents)}
              </strong>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {dish.tags.map((tag) => (
                  <span
                    className="rounded-full bg-[#fff8eb] px-2.5 py-1 text-xs text-[#ff9800]"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <StatusPill tone="green">已上架</StatusPill>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SetsPanel() {
  return (
    <section>
      <SectionHeader action="新套餐" detail="套餐管理" title="套餐组合" />
      <div className="space-y-3">
        {mealSets.map((set) => (
          <article
            className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
            key={set.id}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#1f2933]">{set.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                  {set.description}
                </p>
              </div>
              <StatusPill tone="orange">{set.status}</StatusPill>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#edf0f3] pt-3">
              <strong className="text-lg text-[#ff9800]">
                {formatMoney(set.priceCents)}
              </strong>
              <button
                className="flex items-center gap-1 text-sm font-semibold text-[#41b248]"
                type="button"
              >
                编辑
                <ChevronRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BasketPanel() {
  return (
    <section>
      <SectionHeader action="添加" detail="食材采购" title="明日菜篮" />
      <div className="space-y-3">
        {basketItems.map((item) => (
          <article
            className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
            key={item.name}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#1f2933]">{item.name}</h3>
                <p className="mt-1 text-sm text-[#4b5563]">{item.note}</p>
              </div>
              <strong className="text-[#41b248]">{item.amount}</strong>
            </div>
            <p className="mt-3 rounded-lg bg-[#f5f6f8] px-3 py-2 text-xs text-[#7c858f]">
              采购渠道：{item.source}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function DeliveryPanel() {
  return (
    <section>
      <SectionHeader detail="配送清单" title="晚餐配送路线" />
      <div className="space-y-3">
        {sampleOrders.map((order, index) => (
          <article
            className="grid grid-cols-[38px_1fr_auto] items-start gap-3 rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
            key={order.id}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e3f9e4] text-sm font-semibold text-[#41b248]">
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-[#1f2933]">
                {order.customerName}
              </h3>
              <p className="mt-1 text-sm leading-5 text-[#4b5563]">
                {order.address}
              </p>
              <p className="mt-2 text-xs text-[#7c858f]">{order.itemSummary}</p>
            </div>
            <StatusPill tone={index === 0 ? 'orange' : 'green'}>
              {index === 0 ? '待出发' : '备餐中'}
            </StatusPill>
          </article>
        ))}
      </div>
    </section>
  );
}

function FridgePanel() {
  return (
    <section>
      <SectionHeader action="入库" detail="冰箱/库存" title="食材库存" />
      <div className="space-y-3">
        {sampleInventory.map((item) => {
          const isLow = item.quantity <= item.lowStockThreshold;
          return (
            <article
              className="rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
              key={item.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#1f2933]">{item.name}</h3>
                  <p className="mt-1 text-sm text-[#4b5563]">
                    安全库存 {item.lowStockThreshold}
                    {item.unit}
                  </p>
                </div>
                {isLow ? (
                  <StatusPill tone="orange">低库存</StatusPill>
                ) : (
                  <StatusPill tone="green">充足</StatusPill>
                )}
              </div>
              <div className="mt-4 flex items-end justify-between">
                <strong className="text-3xl text-[#41b248]">
                  {item.quantity}
                  <span className="ml-1 text-sm font-medium text-[#4b5563]">
                    {item.unit}
                  </span>
                </strong>
                {isLow ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#ff9800]">
                    <AlertTriangle size={15} />
                    需采购
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#41b248]">
                    <CircleCheck size={15} />
                    已盘点
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function BillingPanel() {
  const netRevenue = billingItems.reduce((sum, item) => sum + item.value, 0);

  return (
    <section>
      <SectionHeader detail="账单" title="今日收款" />
      <article className="rounded-xl bg-white p-5 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]">
        <p className="text-sm text-[#41b248]">预计到账</p>
        <strong className="mt-2 block text-3xl text-[#1f2933]">
          {formatMoney(netRevenue)}
        </strong>
        <p className="mt-2 text-sm text-[#4b5563]">订单完成后自动汇总。</p>
      </article>
      <div className="mt-3 space-y-2 rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]">
        {billingItems.map((item) => (
          <div
            className="flex items-center justify-between text-sm"
            key={item.label}
          >
            <span className="text-[#4b5563]">{item.label}</span>
            <strong
              className={item.value > 0 ? 'text-[#1f2933]' : 'text-[#ff9800]'}
            >
              {formatMoney(item.value)}
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoriesPanel() {
  return (
    <section>
      <SectionHeader action="新增" detail="分类管理" title="菜单分类" />
      <div className="space-y-3">
        {sampleCategories.map((category) => {
          const count = sampleDishes.filter(
            (dish) => dish.categoryId === category.id,
          ).length;
          return (
            <article
              className="flex items-center justify-between rounded-xl bg-white p-4 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]"
              key={category.id}
            >
              <div>
                <h3 className="font-semibold text-[#1f2933]">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-[#4b5563]">
                  {count} 个菜品，排序 {category.sortOrder}
                </p>
              </div>
              <button
                className="flex items-center gap-1 text-sm font-semibold text-[#41b248]"
                type="button"
              >
                编辑
                <ChevronRight size={16} />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ActivePanel({ section }: { section: WorkbenchSection }) {
  if (section === 'orders') {
    return <OrdersPanel />;
  }
  if (section === 'menu') {
    return <MenuPanel />;
  }
  if (section === 'sets') {
    return <SetsPanel />;
  }
  if (section === 'basket') {
    return <BasketPanel />;
  }
  if (section === 'delivery') {
    return <DeliveryPanel />;
  }
  if (section === 'fridge') {
    return <FridgePanel />;
  }
  if (section === 'billing') {
    return <BillingPanel />;
  }
  return <CategoriesPanel />;
}

export function App() {
  const [activeSection, setActiveSection] =
    useState<WorkbenchSection>('orders');
  const { data } = useQuery({
    queryKey: ['merchant-dashboard'],
    queryFn: loadDashboard,
  });

  const orders = data?.orders ?? [];
  const inventory = data?.inventory ?? [];
  const todayRevenue = orders.reduce((sum, order) => sum + order.totalCents, 0);
  const lowStockCount = inventory.filter(
    (item) => item.quantity <= item.lowStockThreshold,
  ).length;

  return (
    <main className="min-h-screen bg-[#eef0f3] text-[#1f2933]">
      <div className="mx-auto min-h-screen max-w-[430px] bg-[#f5f6f8] pb-10 shadow-[0_0_0_1px_rgba(20,30,45,0.06)]">
        <header className="px-4 pt-5 pb-4">
          <section className="overflow-hidden rounded-xl bg-white p-5 shadow-[0_6px_16px_rgba(20,30,45,0.06)] ring-1 ring-[#edf0f3]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-xs font-medium text-[#41b248]">
                  <span className="h-4 w-1 rounded-full bg-[#66c56c]" />
                  美华住家饭
                </p>
                <h1 className="mt-2 text-2xl font-semibold text-[#1f2933]">
                  店主工作台
                </h1>
                <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                  今日晚餐备餐中，先处理订单与配送清单。
                </p>
              </div>
              <Button className="h-11 min-h-11 w-11 rounded-lg bg-[#e3f9e4] p-0 text-[#41b248] hover:bg-[#d8f4da]">
                <Search size={20} />
              </Button>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg bg-[#f5f6f8] p-2">
              {[
                ['订单', `${orders.length}`],
                ['销售额', formatMoney(todayRevenue)],
                ['低库存', `${lowStockCount}`],
              ].map(([label, value]) => (
                <div className="text-center" key={label}>
                  <strong className="block text-base text-[#1f2933]">
                    {value}
                  </strong>
                  <span className="mt-0.5 block text-[11px] text-[#7c858f]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </header>

        <section className="px-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-[#41b248]">功能入口</p>
              <h2 className="mt-1 text-xl font-semibold text-[#1f2933]">
                经营管理
              </h2>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#7c858f] ring-1 ring-[#edf0f3]">
              2026-06-09
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {workbenchEntries.map((entry) => {
              const Icon = entry.icon;
              const isActive = activeSection === entry.id;
              return (
                <button
                  className={[
                    'min-h-[94px] rounded-[22px] p-2 text-left ring-1 transition',
                    isActive
                      ? 'bg-[#66c56c] text-white shadow-[0_10px_20px_rgba(102,197,108,0.2)] ring-[#66c56c]'
                      : 'bg-white text-[#4b5563] ring-[#edf0f3]',
                  ].join(' ')}
                  key={entry.id}
                  onClick={() => setActiveSection(entry.id)}
                  type="button"
                >
                  <span
                    className={[
                      'mb-2 flex h-9 w-9 items-center justify-center rounded-2xl',
                      isActive ? 'bg-white/18' : 'bg-[#fff8eb] text-[#ff9800]',
                    ].join(' ')}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="block text-[13px] leading-4 font-semibold">
                    {entry.label}
                  </span>
                  <span
                    className={[
                      'mt-1 block text-[11px] leading-4',
                      isActive ? 'text-white/86' : 'text-[#7c858f]',
                    ].join(' ')}
                  >
                    {entry.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-5 px-4">
          <ActivePanel section={activeSection} />
        </section>
      </div>
    </main>
  );
}
