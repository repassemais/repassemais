"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Car, BarChart3, Plus, Gavel, MessageSquare, Users, Settings, LogOut, ChevronLeft, ChevronRight, Home, Wrench, Shield, FileText } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { User } from "@/lib/dashboard-types"

interface SidebarProps {
  user: User
}

const menuItems = {
  admin: [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: Car, label: "Veículos", href: "/dashboard/vehicles" },
    { icon: Users, label: "Usuários", href: "/dashboard/users" },
    { icon: Wrench, label: "Mecânicos", href: "/dashboard/mechanics" },
    { icon: BarChart3, label: "Relatórios", href: "/dashboard/reports" },
    { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
  ],
  dealer: [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: Car, label: "Meus Veículos", href: "/dashboard/vehicles" },
    { icon: Plus, label: "Cadastrar Veículo", href: "/dashboard/vehicles/new" },
    { icon: Gavel, label: "Leilões", href: "/dashboard/auctions" },
    { icon: MessageSquare, label: "Chat", href: "/dashboard/chat" },
    { icon: BarChart3, label: "Vendas", href: "/dashboard/sales" },
    { icon: Wrench, label: "Mecânicos", href: "/dashboard/mechanics" },
    { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
  ],
  mechanic: [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: Users, label: "Lojistas Parceiros", href: "/dashboard/partners" },
    { icon: Car, label: "Histórico de Carros", href: "/dashboard/history" },
    { icon: FileText, label: "Manutenções", href: "/dashboard/maintenance" },
    { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
  ],
  customer: [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: Car, label: "Meus Carros", href: "/dashboard/my-cars" },
    { icon: Shield, label: "Garantias", href: "/dashboard/warranties" },
    { icon: Wrench, label: "Manutenções", href: "/dashboard/maintenance" },
    { icon: MessageSquare, label: "Contato", href: "/dashboard/contact" },
    { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
  ]
}

export default function Sidebar({ user }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()
  const items = menuItems[user.role] || []

  return (
    <div className={cn(
      "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-screen",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
              <Car className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Dashboard</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hover:bg-gray-100"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg" 
                  : "text-gray-700 hover:bg-gray-100 hover:text-orange-600"
              )}>
                <item.icon className={cn(
                  "h-5 w-5 transition-transform duration-200",
                  isActive ? "text-white" : "text-gray-500 group-hover:text-orange-600",
                  "group-hover:scale-110"
                )} />
                {!isCollapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-gray-700 hover:text-red-600 hover:bg-red-50",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5" />
          {!isCollapsed && <span className="ml-3">Sair</span>}
        </Button>
      </div>
    </div>
  )
}
