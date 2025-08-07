"use client"

import { useState } from "react"
import { Wrench, Plus, Calendar, Clock, CheckCircle, AlertTriangle, User, Car } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FadeIn from "@/components/animations/fade-in"
import StaggerContainer from "@/components/animations/stagger-container"
import { formatPrice } from "@/lib/utils"

const mockMaintenanceData = {
  totalScheduled: 8,
  inProgress: 3,
  completed: 45,
  monthlyRevenue: 18500,
  maintenanceRecords: [
    {
      id: "1",
      vehicleId: "1",
      vehicle: "Toyota Corolla 2022",
      plate: "ABC-1234",
      customer: "Maria Santos",
      customerPhone: "(11) 99999-9999",
      service: "Revisão de 30.000km",
      description: "Troca de óleo, filtros, velas e verificação geral",
      mechanic: "Auto Center Silva",
      scheduledDate: "2024-02-20",
      estimatedCost: 600,
      actualCost: 580,
      status: "scheduled",
      warranty: true,
      priority: "medium"
    },
    {
      id: "2",
      vehicleId: "2",
      vehicle: "Honda Civic 2021",
      plate: "DEF-5678",
      customer: "Pedro Lima",
      customerPhone: "(11) 88888-8888",
      service: "Troca de pastilhas de freio",
      description: "Substituição das pastilhas dianteiras e traseiras",
      mechanic: "Oficina Premium",
      scheduledDate: "2024-02-18",
      estimatedCost: 320,
      actualCost: 320,
      status: "in_progress",
      warranty: false,
      priority: "high"
    },
    {
      id: "3",
      vehicleId: "3",
      vehicle: "VW Jetta 2020",
      plate: "GHI-9012",
      customer: "Ana Costa",
      customerPhone: "(11) 77777-7777",
      service: "Alinhamento e balanceamento",
      description: "Alinhamento das rodas e balanceamento completo",
      mechanic: "Auto Center Silva",
      scheduledDate: "2024-02-15",
      estimatedCost: 180,
      actualCost: 180,
      status: "completed",
      warranty: false,
      priority: "low"
    }
  ]
}

export default function MaintenancePage() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isNewMaintenanceOpen, setIsNewMaintenanceOpen] = useState(false)
  const [newMaintenance, setNewMaintenance] = useState({
    vehicle: "",
    customer: "",
    service: "",
    description: "",
    scheduledDate: "",
    estimatedCost: "",
    priority: "medium",
    warranty: false
  })

  const handleCreateMaintenance = () => {
    // Aqui você salvaria a nova manutenção
    console.log("Nova manutenção:", newMaintenance)
    setIsNewMaintenanceOpen(false)
    setNewMaintenance({
      vehicle: "",
      customer: "",
      service: "",
      description: "",
      scheduledDate: "",
      estimatedCost: "",
      priority: "medium",
      warranty: false
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-blue-100 text-blue-700"
      case "in_progress": return "bg-yellow-100 text-yellow-700"
      case "completed": return "bg-green-100 text-green-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "scheduled": return "Agendado"
      case "in_progress": return "Em Andamento"
      case "completed": return "Concluído"
      default: return "Desconhecido"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700"
      case "medium": return "bg-yellow-100 text-yellow-700"
      case "low": return "bg-green-100 text-green-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "high": return "Alta"
      case "medium": return "Média"
      case "low": return "Baixa"
      default: return "Normal"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Sistema de Manutenção</h1>
                <p className="text-gray-600">Gerencie todas as manutenções e serviços</p>
              </div>
            </div>
            <Dialog open={isNewMaintenanceOpen} onOpenChange={setIsNewMaintenanceOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Manutenção
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Agendar Nova Manutenção</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vehicle">Veículo</Label>
                      <Select value={newMaintenance.vehicle} onValueChange={(value) => setNewMaintenance({...newMaintenance, vehicle: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o veículo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corolla">Toyota Corolla 2022 - ABC-1234</SelectItem>
                          <SelectItem value="civic">Honda Civic 2021 - DEF-5678</SelectItem>
                          <SelectItem value="jetta">VW Jetta 2020 - GHI-9012</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="customer">Cliente</Label>
                      <Input
                        id="customer"
                        placeholder="Nome do cliente"
                        value={newMaintenance.customer}
                        onChange={(e) => setNewMaintenance({...newMaintenance, customer: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="service">Tipo de Serviço</Label>
                    <Input
                      id="service"
                      placeholder="Ex: Revisão de 20.000km"
                      value={newMaintenance.service}
                      onChange={(e) => setNewMaintenance({...newMaintenance, service: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva os serviços a serem realizados..."
                      value={newMaintenance.description}
                      onChange={(e) => setNewMaintenance({...newMaintenance, description: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="scheduledDate">Data Agendada</Label>
                      <Input
                        id="scheduledDate"
                        type="date"
                        value={newMaintenance.scheduledDate}
                        onChange={(e) => setNewMaintenance({...newMaintenance, scheduledDate: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="estimatedCost">Custo Estimado</Label>
                      <Input
                        id="estimatedCost"
                        type="number"
                        placeholder="0"
                        value={newMaintenance.estimatedCost}
                        onChange={(e) => setNewMaintenance({...newMaintenance, estimatedCost: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="priority">Prioridade</Label>
                      <Select value={newMaintenance.priority} onValueChange={(value) => setNewMaintenance({...newMaintenance, priority: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Baixa</SelectItem>
                          <SelectItem value="medium">Média</SelectItem>
                          <SelectItem value="high">Alta</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsNewMaintenanceOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleCreateMaintenance}>
                      Agendar Manutenção
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Agendadas",
              value: mockMaintenanceData.totalScheduled,
              icon: Calendar,
              color: "from-blue-500 to-blue-600",
              bgColor: "from-blue-500/10 to-blue-600/10"
            },
            {
              title: "Em Andamento",
              value: mockMaintenanceData.inProgress,
              icon: Clock,
              color: "from-yellow-500 to-yellow-600",
              bgColor: "from-yellow-500/10 to-yellow-600/10"
            },
            {
              title: "Concluídas",
              value: mockMaintenanceData.completed,
              icon: CheckCircle,
              color: "from-green-500 to-green-600",
              bgColor: "from-green-500/10 to-green-600/10"
            },
            {
              title: "Receita Mensal",
              value: formatPrice(mockMaintenanceData.monthlyRevenue),
              icon: Wrench,
              color: "from-purple-500 to-purple-600",
              bgColor: "from-purple-500/10 to-purple-600/10"
            }
          ].map((stat, index) => (
            <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </StaggerContainer>

        {/* Maintenance Records */}
        <FadeIn delay={0.4}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-blue-500" />
                Registros de Manutenção
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Veículo</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Cliente</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Serviço</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Data</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Valor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Prioridade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockMaintenanceData.maintenanceRecords.map((record) => (
                      <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Car className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="font-medium text-gray-900">{record.vehicle}</p>
                              <p className="text-sm text-gray-500">{record.plate}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-gray-700">{record.customer}</p>
                              <p className="text-sm text-gray-500">{record.customerPhone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">{record.service}</p>
                          <p className="text-sm text-gray-500">{record.mechanic}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-700">{record.scheduledDate}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-green-600">
                            {formatPrice(record.actualCost || record.estimatedCost)}
                          </p>
                          {record.warranty && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                              Garantia
                            </Badge>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(record.status)}>
                            {getStatusText(record.status)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getPriorityColor(record.priority)}>
                            {getPriorityText(record.priority)}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  )
}
