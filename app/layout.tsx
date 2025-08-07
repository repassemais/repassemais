import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Repasse Mais - Encontre o carro perfeito para você",
  description:
    "Veja nossa variedade de veículos com os melhores preços. Carros verificados, melhores preços e suporte completo.",
  keywords: "carros, carros usados, repasse, comprar carro, vender carro, melhores preços",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H9V3H7V1H5V3H3V5H1V11H3V13H1V15H3V17H1V19H3V21H5V19H7V21H9V19H11V21H13V19H15V21H17V19H19V21H21V19H23V17H21V15H23V13H21V11H23V9H21Z" />
                    </svg>
                  </div>
                  <span className="text-xl font-semibold">repasse</span>
                </div>
                <p className="text-gray-400 text-sm">
                  A melhor plataforma para encontrar o carro perfeito com os melhores preços do mercado.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Comprar</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="/comprar" className="hover:text-white transition-colors">
                      Todos os Carros
                    </a>
                  </li>
                  <li>
                    <a href="/comprar?type=repasse" className="hover:text-white transition-colors">
                      Repasse
                    </a>
                  </li>
                  <li>
                    <a href="/comprar?type=usado" className="hover:text-white transition-colors">
                      Usados
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Serviços</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="/planos" className="hover:text-white transition-colors">
                      Planos
                    </a>
                  </li>
                  <li>
                    <a href="/fipe" className="hover:text-white transition-colors">
                      Tabela FIPE
                    </a>
                  </li>
                  <li>
                    <a href="/financiamento" className="hover:text-white transition-colors">
                      Financiamento
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Suporte</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="/contato" className="hover:text-white transition-colors">
                      Contato
                    </a>
                  </li>
                  <li>
                    <a href="/ajuda" className="hover:text-white transition-colors">
                      Central de Ajuda
                    </a>
                  </li>
                  <li>
                    <a href="/sobre" className="hover:text-white transition-colors">
                      Sobre Nós
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2024 Repasse Mais. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
