import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"

interface HeaderProps {
  title: string
  onOpenCommand: () => void
}

export function Header({ title, onOpenCommand }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b bg-background/95 px-6 backdrop-blur">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">
          Gestión operativa del taller en tiempo real.
        </p>
      </div>

      <Button
        variant="outline"
        className="h-11 w-[320px] justify-between rounded-2xl text-muted-foreground"
        onClick={onOpenCommand}
      >
        <span className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          Buscar clientes, vehículos u órdenes...
        </span>
        <span className="rounded-md border px-2 py-0.5 text-xs">Ctrl+K</span>
      </Button>
    </header>
  )
}
