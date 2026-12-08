import data from './brands.json';

export const SITE = {
  url: 'https://fanqiangruanjian.homes',
  name: '翻墙软件之家',
  short: 'FQRJ',
  slogan: '从一台设备开始，选好软件，用好订阅。',
  description:
    '翻墙软件之家提供电脑和手机翻墙软件推荐、代理客户端下载指南、机场推荐、套餐价格对比、Clash与Shadowrocket使用教程，以及订阅导入、节点超时和网络连接等常见问题解决方案。',
  lang: 'zh-CN',
  indexable: import.meta.env.PUBLIC_INDEXABLE === 'true',
  updated: '2026-12-08',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const NAV: NavItem[] = [
  {
    label: '选软件',
    href: '/clients/',
    children: [
      { label: '全部客户端', href: '/clients/' },
      { label: 'Windows 软件', href: '/clients/#windows' },
      { label: 'macOS 软件', href: '/clients/#macos' },
      { label: 'Android 软件', href: '/clients/#android' },
      { label: 'iPhone 软件', href: '/clients/#ios' },
      { label: 'Linux 软件', href: '/clients/#linux' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
      { label: 'Shadowrocket', href: '/clients/shadowrocket/' },
    ],
  },
  {
    label: '机场推荐',
    href: '/ranking/',
    children: [
      { label: '机场排行榜', href: '/ranking/' },
      { label: '全部机场品牌', href: '/brands/' },
      { label: '机场套餐价格', href: '/pricing/' },
      { label: '月付机场', href: '/pricing/#monthly' },
      { label: '年付机场', href: '/pricing/#yearly' },
      { label: '不限时机场', href: '/pricing/#onetime' },
    ],
  },
  {
    label: '机场转达',
    href: '/go/',
    children: [
      { label: '快狸', href: '/go/kuaili/' },
      { label: '极连云', href: '/go/jilianyun/' },
      { label: '光年梯', href: '/go/guangnianti/' },
      { label: '大佬云', href: '/go/dalaoyun/' },
      { label: '光速云', href: '/go/guangsuyun/' },
      { label: '暮光加速', href: '/go/muguang/' },
      { label: '查看全部机场', href: '/go/' },
    ],
  },
  {
    label: '使用教程',
    href: '/guides/',
    children: [
      { label: '全部教程', href: '/guides/' },
      { label: '订阅怎么使用', href: '/guides/jichang-dingyue-shiyong/' },
      { label: 'Windows Clash 教程', href: '/guides/windows-clash-verge-rev/' },
      { label: 'iPhone 小火箭教程', href: '/guides/iphone-shadowrocket/' },
      { label: 'Android v2rayNG 教程', href: '/guides/android-v2rayng/' },
      { label: 'Mac 客户端指南', href: '/guides/macos-client-guide/' },
    ],
  },
  {
    label: '故障排查',
    href: '/troubleshooting/',
    children: [
      { label: '排查中心', href: '/troubleshooting/' },
      { label: '订阅更新返回 403', href: '/troubleshooting/subscription-403/' },
      { label: '导入成功无节点', href: '/troubleshooting/empty-nodes/' },
      { label: '节点全部超时', href: '/troubleshooting/nodes-timeout/' },
      { label: '已连接打不开网页', href: '/troubleshooting/connected-no-internet/' },
      { label: '晚高峰速度慢', href: '/troubleshooting/peak-hour-slow/' },
    ],
  },
  {
    label: '网络知识',
    href: '/knowledge/',
    children: [
      { label: '知识库首页', href: '/knowledge/' },
      { label: '软件与机场区别', href: '/knowledge/vpn-proxy-airport-diff/' },
      { label: '系统代理与 TUN', href: '/knowledge/system-proxy-vs-tun/' },
      { label: 'IEPL 与 IPLC 线路', href: '/knowledge/iepl-iplc-transit-lines/' },
      { label: 'AI 服务网络条件', href: '/knowledge/ai-tools-network/' },
      { label: '可信度与透明度中心', href: '/trust/' },
    ],
  },
];

export type Plan = {
  name: string;
  period: 'monthly' | 'yearly' | 'onetime';
  price: number | null;
  monthlyEq?: number;
  traffic: string | null;
  note?: string;
};

export type Brand = {
  id: string;
  rank: number;
  name: string;
  url: string;
  coupon: string | null;
  couponAlt?: string;
  couponNote?: string;
  linkNote?: string;
  founded?: string;
  tagline?: string;
  features?: string[];
  regions?: string;
  plans: Plan[];
};

export const BRANDS = (data.brands as Brand[]).slice().sort((a, b) => a.rank - b.rank);
export const PERIOD_LABEL = { monthly: '月付', yearly: '年付', onetime: '一次性' } as const;
export const PERIOD_ORDER = { monthly: 0, yearly: 1, onetime: 2 } as const;
export const sortPlans = (p: Plan[]) => p.slice().sort((a, b) => PERIOD_ORDER[a.period] - PERIOD_ORDER[b.period]);
export const priceText = (p: Plan) =>
  p.price != null
    ? `¥${p.price}${p.period === 'monthly' ? '/月' : p.period === 'yearly' ? '/年' : ' 一次性'}`
    : p.monthlyEq != null
      ? `年付月均 ¥${p.monthlyEq}`
      : '以官网套餐页为准';

export const LOGO_IDS = new Set(['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun', 'guangsuyun', 'muguang']);
export const logoOf = (id: string) => (LOGO_IDS.has(id) ? `/brand-logos/${id}.svg` : null);
