import { Bell, ChevronRight, LogOut, Settings, UserCircle2 } from "lucide-react"
import { NavLink } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { navItems } from "@/lib/navigation"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"

interface SidebarProps {
  criticalStockCount: number
}

export function Sidebar({ criticalStockCount }: SidebarProps) {
  return (
    <aside className="sticky top-0 flex h-screen flex-col border-r bg-background/95 px-3 py-4 backdrop-blur">
      <div className="flex h-14 items-center justify-center rounded-2xl border bg-muted/50">
        <div className="flex flex-col items-center">
          <span className="text-lg font-bold tracking-tight">AG</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            AutoGest
          </span>
        </div>
      </div>

      <Separator className="my-4" />

      <nav className="flex flex-1 flex-col items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const badge =
            item.href === "/inventario" && criticalStockCount > 0
              ? criticalStockCount
              : null

          return (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <NavLink
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    cn(
                      "relative flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                      isActive &&
                        "border-border bg-accent text-accent-foreground shadow-sm",
                    )
                  }
                >
                  <Icon className="h-5 w-5" />
                  {badge ? (
                    <Badge className="absolute -right-2 -top-2 min-w-6 justify-center rounded-full px-1.5">
                      {badge}
                    </Badge>
                  ) : null}
                </NavLink>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.title}</p>
              </TooltipContent>
            </Tooltip>
          )
        })}
      </nav>

      <Separator className="my-4" />

      <div className="flex items-center justify-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-auto w-full justify-between rounded-2xl border px-2 py-2"
            >
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-slate-900 text-slate-50">
                  FM
                </AvatarFallback>
              </Avatar>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="end" className="w-48">
            <DropdownMenuItem onClick={() => toast({ title: "Perfil disponible pronto" })}>
              <UserCircle2 className="mr-2 h-4 w-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => toast({ title: "Configuración disponible pronto" })}
            >
              <Settings className="mr-2 h-4 w-4" />
              Configuración
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => toast({ title: "Sesión cerrada en demo", description: "Sin impacto real en los datos mock." })}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <Bell className="h-4 w-4 text-muted-foreground" />
      </div>
    </aside>
  )
}
