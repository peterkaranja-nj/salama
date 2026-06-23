export type IncidentStatus = 'pending' | 'progress' | 'resolved' | 'rejected'
export type IncidentCategory = 'road' | 'lighting' | 'crime' | 'waste' | 'flood' | 'other'
export type SeverityLevel = 'low' | 'medium' | 'high'

export interface Incident {
  id: string
  title: string
  category: IncidentCategory
  status: IncidentStatus
  severity: SeverityLevel
  ward: string
  area: string
  description: string
  image?: string
  upvotes: number
  reportedAt: string
  updatedAt: string
  govResponse?: string
  coordinates: { lat: number; lng: number }
  timeAgo: string
}

export const CATEGORY_CONFIG: Record<IncidentCategory, {
  label: string; color: string; bg: string; mapColor: string; emoji: string
}> = {
  road:     { label: 'Road Damage',    color: '#DC2626', bg: '#FEE2E2', mapColor: '#DC2626', emoji: '🛣️' },
  lighting: { label: 'Street Lighting',color: '#F59E0B', bg: '#FEF3C7', mapColor: '#F59E0B', emoji: '💡' },
  crime:    { label: 'Crime / Safety', color: '#7C3AED', bg: '#EDE9FE', mapColor: '#7C3AED', emoji: '🚨' },
  waste:    { label: 'Illegal Waste',  color: '#059669', bg: '#D1FAE5', mapColor: '#059669', emoji: '🗑️' },
  flood:    { label: 'Flooding',       color: '#2563EB', bg: '#DBEAFE', mapColor: '#2563EB', emoji: '🌊' },
  other:    { label: 'Other',          color: '#6B7280', bg: '#F3F4F6', mapColor: '#6B7280', emoji: '📍' },
}

export const PLACEHOLDER_INCIDENTS: Incident[] = [
  {
    id: 'r1', title: 'Street light malfunction on Kimani Road',
    category: 'lighting', status: 'resolved', severity: 'medium',
    ward: 'Kilimani', area: 'Kilimani, Ward 4',
    description: 'Three consecutive street lights have been out for 2 weeks creating a safety hazard for pedestrians at night.',
    image: '/images/streetlight.jpg',
    upvotes: 47, reportedAt: '2024-06-01', updatedAt: '2024-06-03',
    govResponse: 'Nairobi City County electrical team dispatched. Repairs completed 3 June.',
    coordinates: { lat: -1.2864, lng: 36.7869 }, timeAgo: '3h ago',
  },
  {
    id: 'r2', title: 'Illegal waste dumping at Embassy Road junction',
    category: 'waste', status: 'progress', severity: 'high',
    ward: 'Embassava East', area: 'Embassava East, Ward 2',
    description: 'Large pile of construction debris and household waste blocking the pavement. Smell attracting pests.',
    image: '/images/waste.jpg',
    upvotes: 31, reportedAt: '2024-06-02', updatedAt: '2024-06-02',
    govResponse: 'Acknowledged. Waste management team scheduled for 4 June pickup.',
    coordinates: { lat: -1.2921, lng: 36.8219 }, timeAgo: '45m ago',
  },
  {
    id: 'r3', title: 'Broken sewage main flooding footpath',
    category: 'flood', status: 'pending', severity: 'high',
    ward: 'Westlands', area: 'Westlands, Ward 1',
    description: 'Sewage pipe burst 4 days ago. Raw sewage running across the pavement outside Westgate Mall exit.',
    image: '/images/flood.jpg',
    upvotes: 89, reportedAt: '2024-06-03', updatedAt: '2024-06-03',
    coordinates: { lat: -1.2676, lng: 36.8029 }, timeAgo: '12m ago',
  },
  {
    id: 'r4', title: 'Pothole causing accidents on Ngong Road',
    category: 'road', status: 'progress', severity: 'high',
    ward: 'Dagoretti North', area: 'Dagoretti North, Ward 7',
    description: 'Large pothole approximately 60cm across near the Shell petrol station. Two motorbikes have crashed this week.',
    image: '/images/pothole.jpg',
    upvotes: 112, reportedAt: '2024-05-30', updatedAt: '2024-06-01',
    govResponse: 'Kenya National Highways Authority notified. Temporary fill planned for 5 June.',
    coordinates: { lat: -1.3003, lng: 36.7731 }, timeAgo: '2d ago',
  },
  {
    id: 'r5', title: 'Suspicious activity near Karen Shopping Centre',
    category: 'crime', status: 'resolved', severity: 'medium',
    ward: 'Karen', area: 'Karen, Ward 12',
    description: 'Group of individuals loitering and following shoppers to their cars in the parking lot after 8pm.',
    image: '/images/cameras.jpg',
    upvotes: 28, reportedAt: '2024-05-28', updatedAt: '2024-05-29',
    govResponse: 'Karen Police Post increased patrol frequency. Situation resolved.',
    coordinates: { lat: -1.3269, lng: 36.7121 }, timeAgo: '5d ago',
  },
  {
    id: 'r6', title: 'Collapsed footbridge on Mathare River',
    category: 'road', status: 'pending', severity: 'high',
    ward: 'Mathare', area: 'Mathare, Ward 9',
    description: 'Footbridge connecting Mathare North and Mabatini has partially collapsed. Children use this route to school daily.',
    image: '/images/bridge.jpg',
    upvotes: 203, reportedAt: '2024-06-03', updatedAt: '2024-06-03',
    coordinates: { lat: -1.2512, lng: 36.8583 }, timeAgo: '1h ago',
  },
]

export const WARD_STATS = [
  { ward: 'Westlands',      reports: 47, resolved: 38, rate: 80.9, responseHrs: 18 },
  { ward: 'Kilimani',       reports: 62, resolved: 54, rate: 87.1, responseHrs: 14 },
  { ward: 'Karen',          reports: 31, resolved: 28, rate: 90.3, responseHrs: 12 },
  { ward: 'Mathare',        reports: 89, resolved: 41, rate: 46.1, responseHrs: 72 },
  { ward: 'Dagoretti North',reports: 55, resolved: 29, rate: 52.7, responseHrs: 54 },
  { ward: 'Embassava East', reports: 38, resolved: 19, rate: 50.0, responseHrs: 60 },
]

export const PLATFORM_STATS = [
  { value: '142', label: 'Reports this week', delta: '+12 vs last week' },
  { value: '98.4%', label: 'Ward officer response', delta: 'All 85 wards active' },
  { value: '42min', label: 'Avg response time', delta: '↓ 18min vs last month' },
  { value: '67%', label: 'Resolution rate', delta: '↑ 4% vs last month' },
]

export const NAIROBI_WARDS = [
  'Westlands', 'Parklands', 'Kilimani', 'Langata', 'Karen', 'Dagoretti North',
  'Dagoretti South', 'Embakasi East', 'Embakasi West', 'Mathare', 'Kasarani',
  'Ruaraka', 'Roysambu', 'Githurai', 'Njiru', 'Starehe', 'Kamukunji',
]

export const REPORT_CATEGORIES: { id: IncidentCategory; label: string; desc: string; image: string }[] = [
  {
    id: 'road', label: 'Road & Infrastructure',
    desc: 'Potholes, collapsed bridges, damaged pavements',
    image: '/images/pothole.jpg',
  },
  {
    id: 'lighting', label: 'Street Lighting',
    desc: 'Broken or missing lights creating safety risks',
    image: '/images/streetlight.jpg',
  },
  {
    id: 'crime', label: 'Crime & Safety',
    desc: 'Suspicious activity, unsafe areas, security concerns',
    image: '/images/cameras.jpg',
  },
  {
    id: 'waste', label: 'Illegal Waste',
    desc: 'Dumping, uncollected garbage, environmental hazards',
    image: '/images/waste.jpg',
  },
  {
    id: 'flood', label: 'Flooding & Drainage',
    desc: 'Blocked drains, burst pipes, waterlogging',
    image: '/images/flood.jpg',
  },
  {
    id: 'other', label: 'Other Hazard',
    desc: 'Anything that threatens community safety',
    image: '/images/nairobi-mkt.jpg',
  },
]
