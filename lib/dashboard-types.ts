export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "dealer" | "mechanic" | "customer"
  avatar?: string
  phone?: string
  company?: string
  createdAt: Date
}

export interface Vehicle {
  id: string
  plate: string
  brand: string
  model: string
  year: number
  fuel: string
  transmission: string
  mileage: number
  color: string
  price: number
  description: string
  images: string[]
  status: "available" | "sold" | "auction" | "reserved"
  dealerId: string
  createdAt: Date
  updatedAt: Date
  chassisNumber?: string
  engineNumber?: string
  renavam?: string
  features: string[]
}

export interface Auction {
  id: string
  vehicleId: string
  sellerId: string
  startPrice: number
  currentPrice: number
  endDate: Date
  status: "active" | "ended" | "cancelled"
  bids: Bid[]
  createdAt: Date
}

export interface Bid {
  id: string
  auctionId: string
  bidderId: string
  amount: number
  timestamp: Date
}

export interface ChatMessage {
  id: string
  senderId: string
  receiverId: string
  auctionId?: string
  message: string
  timestamp: Date
  read: boolean
}

export interface SalesReport {
  period: string
  totalSales: number
  totalRevenue: number
  averagePrice: number
  topBrands: { brand: string; count: number }[]
  monthlyData: { month: string; sales: number; revenue: number }[]
}

export interface Mechanic {
  id: string
  name: string
  email: string
  phone: string
  specialties: string[]
  partneredDealers: string[]
  rating: number
  location: string
}

export interface MaintenanceRecord {
  id: string
  vehicleId: string
  mechanicId: string
  customerId: string
  description: string
  cost: number
  date: Date
  status: "scheduled" | "in_progress" | "completed"
  warranty: boolean
}

export interface Warranty {
  id: string
  vehicleId: string
  customerId: string
  dealerId: string
  startDate: Date
  endDate: Date
  coverage: string[]
  status: "active" | "expired" | "claimed"
}
