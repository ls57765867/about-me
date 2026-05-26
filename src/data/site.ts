export type Tone = 'blue' | 'purple' | 'cyan' | 'green' | 'red' | 'gold'

export interface NavItem {
  id: 'home' | 'solutions' | 'products' | 'contact'
  label: string
  path: string
  hash?: string
}

export interface CardItem {
  id: string
  index?: string
  icon: string
  title: string
  description: string
  eyebrow?: string
  tone?: Tone
}

export interface MetricItem {
  value: string
  label: string
  note?: string
  tone?: Tone
}

export interface ProgressItem {
  label: string
  value: number
}

export interface ChipItem {
  title: string
  value: string
  tone?: Tone
}

export const navItems: NavItem[] = [
  { id: 'home', label: '首页', path: '/' },
  { id: 'solutions', label: '核心解决方案', path: '/', hash: '#solutions' },
  { id: 'products', label: '产品中心', path: '/', hash: '#products' }
]

export const contactNavItem: NavItem = {
  id: 'contact',
  label: '联系我们',
  path: '/',
  hash: '#contact'
}

export const heroChips: ChipItem[] = [
  { title: '健康指标检测', value: '状态平稳 98%', tone: 'green' },
  { title: '异常行为预警', value: '0.02s 极速响应', tone: 'red' },
  { title: '数据流', value: '12.4K/s', tone: 'cyan' },
  { title: '在线机构', value: '342 家', tone: 'purple' }
]

export const heroStats: MetricItem[] = [
  { value: '99.9%', label: '服务可用性' },
  { value: '50ms', label: '响应速度' },
  { value: '10万+', label: '服务老人' },
  { value: '500+', label: '合作客户' }
]

export const aiCapabilities: CardItem[] = [
  {
    id: 'health',
    index: '01',
    icon: 'AI',
    title: 'AI健康监测',
    description: '实时采集老人健康数据，辅助进行身体指标分析与异常趋势识别。',
    tone: 'blue'
  },
  {
    id: 'warning',
    index: '02',
    icon: 'AL',
    title: '智能预警系统',
    description: '针对跌倒、久坐、异常活动、突发风险等场景提供实时告警能力。',
    tone: 'red'
  },
  {
    id: 'behavior',
    index: '03',
    icon: 'VI',
    title: '行为识别分析',
    description: '通过视觉识别与行为分析技术，识别老人日常活动状态与潜在风险。',
    tone: 'purple'
  },
  {
    id: 'care',
    index: '04',
    icon: 'RC',
    title: '远程关怀服务',
    description: '连接家属、护理人员与服务机构，实现远程查看、关怀与协同响应。',
    tone: 'green'
  },
  {
    id: 'archive',
    index: '05',
    icon: 'DB',
    title: '智慧养老档案',
    description: '为老人建立统一数字档案，整合健康、服务、护理与随访数据。',
    tone: 'cyan'
  },
  {
    id: 'decision',
    index: '06',
    icon: 'DA',
    title: '数据分析决策',
    description: '通过数据可视化与分析模型，为养老机构和政府提供科学决策支持。',
    tone: 'blue'
  }
]

export const coreSolutions: CardItem[] = [
  {
    id: 'government',
    icon: 'G',
    eyebrow: 'GOVERNMENT',
    title: '面向政府',
    description: '助力养老监管数字化升级，提升养老数据整合、服务监督与资源统筹能力。',
    tone: 'blue'
  },
  {
    id: 'institution',
    icon: 'I',
    eyebrow: 'INSTITUTION',
    title: '面向养老机构',
    description: '通过AI能力与数字化平台，提升机构运营效率、护理质量与老人服务体验。',
    tone: 'purple'
  },
  {
    id: 'community',
    icon: 'C',
    eyebrow: 'COMMUNITY',
    title: '面向社区',
    description: '构建社区智慧养老服务网络，满足居家老人日常照护、巡访关怀与应急响应需求。',
    tone: 'cyan'
  },
  {
    id: 'family',
    icon: 'F',
    eyebrow: 'FAMILY',
    title: '面向家庭',
    description: '以智能设备、健康监测与远程关怀能力，让家庭养老更安心、更高效。',
    tone: 'green'
  }
]

export const products: CardItem[] = [
  {
    id: 'p01',
    index: 'P01',
    icon: 'OP',
    title: '智慧运营管理系统',
    description: '面向养老机构的综合运营平台，提升人员、服务、床位、护理与管理效率。',
    tone: 'blue'
  },
  {
    id: 'p02',
    index: 'P02',
    icon: 'HM',
    title: 'AI健康监测平台',
    description: '围绕老人健康状态进行智能监测、风险识别与趋势分析。',
    tone: 'green'
  },
  {
    id: 'p03',
    index: 'P03',
    icon: 'SG',
    title: '智能安全守护系统',
    description: '聚焦跌倒预警、异常行为识别、紧急呼叫等安全守护场景。',
    tone: 'red'
  },
  {
    id: 'p04',
    index: 'P04',
    icon: 'HC',
    title: '居家养老服务平台',
    description: '支持社区与家庭养老服务联动，提升上门服务、巡访与协同效率。',
    tone: 'purple'
  },
  {
    id: 'p05',
    index: 'P05',
    icon: 'BI',
    title: '大数据决策驾驶舱',
    description: '通过可视化大屏与数据分析能力，为运营与监管提供决策支撑。',
    tone: 'cyan'
  }
]

export const whyFeatures = [
  'AI算法赋能养老场景',
  '多角色协同服务体系',
  '实时监测与智能预警',
  '数据驱动精细化管理',
  '支持政府、机构、社区、家庭多端协同',
  '兼顾科技感与人文关怀体验'
]

export const whyStats: MetricItem[] = [
  { value: '50ms', label: '响应', tone: 'blue' },
  { value: '99.9%', label: '可用性', tone: 'purple' },
  { value: '98.6%', label: '准确率', tone: 'cyan' }
]

export const platformCoverage: ProgressItem[] = [
  { label: '政府监管', value: 92 },
  { label: '养老机构', value: 87 },
  { label: '社区服务', value: 78 },
  { label: '家庭关怀', value: 95 }
]
