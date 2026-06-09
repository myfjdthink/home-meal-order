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
        <p className="text-xs font-medium text-[#6f8f4d]">{detail}</p>
        <h2 className="mt-1 text-xl font-semibold text-[#2f241b]">{title}</h2>
      </div>
      {action ? (
        <Button className="rounded-full bg-[#2f7a4f] px-4 text-white hover:bg-[#246540]">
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
      ? 'bg-[#e8f4df] text-[#416f3a]'
      : 'bg-[#fff4e2] text-[#9a5b20]';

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
            className="rounded-[24px] bg-white p-4 shadow-[0_12px_30px_rgba(80,56,32,0.08)] ring-1 ring-[#eadfce]"
            key={order.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#9b826b]">{order.id}</p>
                <h3 className="mt-1 font-semibold text-[#2f241b]">
                  {order.customerName}
                </h3>
              </div>
              <StatusPill tone="green">
                {orderStatusLabels[order.status]}
              </StatusPill>
            </div>
            <p className="mt-3 text-sm text-[#5f432d]">{order.itemSummary}</p>
            <div className="mt-4 grid gap-2 rounded-2xl bg-[#fffaf2] p-3 text-sm text-[#806b5b]">
              <p>{order.address}</p>
              <p>
                {order.deliveryDate} /{' '}
                {order.mealPeriod === 'lunch' ? '午餐' : '晚餐'}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <strong className="text-lg text-[#c65b2e]">
                {formatMoney(order.totalCents)}
              </strong>
              <Button className="rounded-full bg-[#2f7a4f] px-4 text-white hover:bg-[#246540]">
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
            className="rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
            key={dish.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#2f241b]">{dish.name}</h3>
                <p className="mt-1 text-sm leading-5 text-[#806b5b]">
                  {dish.description}
                </p>
              </div>
              <strong className="text-[#c65b2e]">
                {formatMoney(dish.priceCents)}
              </strong>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {dish.tags.map((tag) => (
                  <span
                    className="rounded-full bg-[#fff4e2] px-2.5 py-1 text-xs text-[#9a5b20]"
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
            className="rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
            key={set.id}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#2f241b]">{set.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#806b5b]">
                  {set.description}
                </p>
              </div>
              <StatusPill tone="orange">{set.status}</StatusPill>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#eadfce] pt-3">
              <strong className="text-lg text-[#c65b2e]">
                {formatMoney(set.priceCents)}
              </strong>
              <button
                className="flex items-center gap-1 text-sm font-semibold text-[#2f7a4f]"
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
            className="rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
            key={item.name}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#2f241b]">{item.name}</h3>
                <p className="mt-1 text-sm text-[#806b5b]">{item.note}</p>
              </div>
              <strong className="text-[#2f7a4f]">{item.amount}</strong>
            </div>
            <p className="mt-3 rounded-2xl bg-[#fffaf2] px-3 py-2 text-xs text-[#9b826b]">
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
            className="grid grid-cols-[38px_1fr_auto] items-start gap-3 rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
            key={order.id}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#e8f4df] text-sm font-semibold text-[#416f3a]">
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-[#2f241b]">
                {order.customerName}
              </h3>
              <p className="mt-1 text-sm leading-5 text-[#806b5b]">
                {order.address}
              </p>
              <p className="mt-2 text-xs text-[#9b826b]">{order.itemSummary}</p>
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
              className="rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
              key={item.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#2f241b]">{item.name}</h3>
                  <p className="mt-1 text-sm text-[#806b5b]">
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
                <strong className="text-3xl text-[#2f7a4f]">
                  {item.quantity}
                  <span className="ml-1 text-sm font-medium text-[#806b5b]">
                    {item.unit}
                  </span>
                </strong>
                {isLow ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#9a5b20]">
                    <AlertTriangle size={15} />
                    需采购
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#416f3a]">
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
      <article className="rounded-[28px] bg-[#2f7a4f] p-5 text-white shadow-[0_20px_42px_rgba(47,122,79,0.22)]">
        <p className="text-sm text-[#d8efcc]">预计到账</p>
        <strong className="mt-2 block text-3xl">
          {formatMoney(netRevenue)}
        </strong>
        <p className="mt-2 text-sm text-[#eef8e8]">订单完成后自动汇总。</p>
      </article>
      <div className="mt-3 space-y-2 rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]">
        {billingItems.map((item) => (
          <div
            className="flex items-center justify-between text-sm"
            key={item.label}
          >
            <span className="text-[#806b5b]">{item.label}</span>
            <strong
              className={item.value > 0 ? 'text-[#2f241b]' : 'text-[#c65b2e]'}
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
              className="flex items-center justify-between rounded-[24px] bg-white p-4 ring-1 ring-[#eadfce]"
              key={category.id}
            >
              <div>
                <h3 className="font-semibold text-[#2f241b]">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-[#806b5b]">
                  {count} 个菜品，排序 {category.sortOrder}
                </p>
              </div>
              <button
                className="flex items-center gap-1 text-sm font-semibold text-[#2f7a4f]"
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
    <main className="min-h-screen bg-[#f8f0e3] text-[#2f241b]">
      <div className="mx-auto min-h-screen max-w-[430px] bg-[#f8f0e3] pb-10 shadow-[0_0_0_1px_rgba(100,73,48,0.06)]">
        <header className="px-4 pt-5 pb-4">
          <section className="overflow-hidden rounded-[28px] bg-[#7f5539] p-5 text-white shadow-[0_20px_45px_rgba(127,85,57,0.24)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#f7dfc7]">安心家厨</p>
                <h1 className="mt-2 text-2xl font-semibold">店主工作台</h1>
                <p className="mt-2 text-sm leading-6 text-[#fff7ed]">
                  今日晚餐备餐中，先处理订单与配送清单。
                </p>
              </div>
              <Button className="h-11 min-h-11 w-11 rounded-2xl bg-white/16 p-0 text-white hover:bg-white/24">
                <Search size={20} />
              </Button>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white/12 p-2">
              {[
                ['订单', `${orders.length}`],
                ['销售额', formatMoney(todayRevenue)],
                ['低库存', `${lowStockCount}`],
              ].map(([label, value]) => (
                <div className="text-center" key={label}>
                  <strong className="block text-base">{value}</strong>
                  <span className="mt-0.5 block text-[11px] text-[#f7dfc7]">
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
              <p className="text-xs font-medium text-[#6f8f4d]">功能入口</p>
              <h2 className="mt-1 text-xl font-semibold">经营管理</h2>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#806b5b] ring-1 ring-[#eadfce]">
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
                      ? 'bg-[#2f7a4f] text-white shadow-[0_12px_26px_rgba(47,122,79,0.2)] ring-[#2f7a4f]'
                      : 'bg-white text-[#5f432d] ring-[#eadfce]',
                  ].join(' ')}
                  key={entry.id}
                  onClick={() => setActiveSection(entry.id)}
                  type="button"
                >
                  <span
                    className={[
                      'mb-2 flex h-9 w-9 items-center justify-center rounded-2xl',
                      isActive ? 'bg-white/16' : 'bg-[#fff4e2]',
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
                      isActive ? 'text-[#d8efcc]' : 'text-[#9b826b]',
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
