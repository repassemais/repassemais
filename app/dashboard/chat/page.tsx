"use client"

import { useState, useEffect, useRef } from "react"
import { Send, Search, Phone, Video, MoreVertical, Paperclip, Smile, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import FadeIn from "@/components/animations/fade-in"
import { formatPrice } from "@/lib/utils"

interface ChatUser {
  id: string
  name: string
  avatar?: string
  company: string
  online: boolean
  lastSeen?: string
}

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: Date
  type: "text" | "image" | "vehicle"
  vehicleData?: {
    id: string
    name: string
    price: number
    image: string
  }
}

const mockUsers: ChatUser[] = [
  {
    id: "1",
    name: "Carlos Santos",
    company: "Premium Motors",
    online: true,
    avatar: "/placeholder.svg?height=40&width=40&text=CS"
  },
  {
    id: "2",
    name: "Ana Silva",
    company: "Elite Veículos",
    online: false,
    lastSeen: "2h atrás",
    avatar: "/placeholder.svg?height=40&width=40&text=AS"
  },
  {
    id: "3",
    name: "Pedro Lima",
    company: "Luxury Cars",
    online: true,
    avatar: "/placeholder.svg?height=40&width=40&text=PL"
  }
]

const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "1",
    content: "Olá! Vi que você tem interesse no BMW X3. Posso fazer uma oferta especial.",
    timestamp: new Date(Date.now() - 3600000),
    type: "text"
  },
  {
    id: "2",
    senderId: "current",
    content: "Oi Carlos! Sim, estou interessado. Qual seria sua oferta?",
    timestamp: new Date(Date.now() - 3500000),
    type: "text"
  },
  {
    id: "3",
    senderId: "1",
    content: "Posso fazer por R$ 175.000 à vista. O que acha?",
    timestamp: new Date(Date.now() - 3400000),
    type: "text"
  },
  {
    id: "4",
    senderId: "1",
    content: "",
    timestamp: new Date(Date.now() - 3300000),
    type: "vehicle",
    vehicleData: {
      id: "1",
      name: "BMW X3 2023",
      price: 175000,
      image: "/placeholder.svg?height=100&width=150&text=BMW+X3"
    }
  }
]

export default function ChatPage() {
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(mockUsers[0])
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedUser) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: "current",
      content: newMessage,
      timestamp: new Date(),
      type: "text"
    }

    setMessages([...messages, message])
    setNewMessage("")

    // Simular resposta automática
    setTimeout(() => {
      const autoReply: Message = {
        id: (Date.now() + 1).toString(),
        senderId: selectedUser.id,
        content: "Obrigado pela mensagem! Vou analisar e te respondo em breve.",
        timestamp: new Date(),
        type: "text"
      }
      setMessages(prev => [...prev, autoReply])
    }, 2000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  }

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Sidebar - Lista de Conversas */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900 mb-4">Chat</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar conversas..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedUser?.id === user.id
                    ? "bg-orange-50 border border-orange-200"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                      {user.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  {user.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-sm text-gray-500 truncate">{user.company}</p>
                  {!user.online && user.lastSeen && (
                    <p className="text-xs text-gray-400">{user.lastSeen}</p>
                  )}
                </div>
                {user.online && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                    Online
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Área de Chat */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            {/* Header do Chat */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedUser.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                      {selectedUser.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">{selectedUser.name}</p>
                    <p className="text-sm text-gray-500">{selectedUser.company}</p>
                  </div>
                  {selectedUser.online && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Online
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Mensagens */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderId === "current" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.senderId === "current"
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {message.type === "text" && (
                        <p className="text-sm">{message.content}</p>
                      )}
                      
                      {message.type === "vehicle" && message.vehicleData && (
                        <div className="bg-white rounded-lg p-3 text-gray-900">
                          <div className="flex gap-3">
                            <img
                              src={message.vehicleData.image || "/placeholder.svg"}
                              alt={message.vehicleData.name}
                              className="w-16 h-12 object-cover rounded"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-sm">{message.vehicleData.name}</p>
                              <p className="text-orange-600 font-bold text-sm">
                                {formatPrice(message.vehicleData.price)}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <p className={`text-xs mt-1 ${
                        message.senderId === "current" ? "text-orange-100" : "text-gray-500"
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input de Mensagem */}
            <div className="bg-white border-t border-gray-200 p-4">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <Button type="button" variant="ghost" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Digite sua mensagem..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="pr-10"
                  />
                  <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0">
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
                <Button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Selecione uma conversa</h3>
              <p className="text-gray-600">Escolha um contato para começar a conversar</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
