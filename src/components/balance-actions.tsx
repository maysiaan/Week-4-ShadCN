"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

/**
 * DESIGNER NOTE: Total balance block — spacing matches Wise semantic tokens:
 * between-text (8px), content-to-button (24px), between-chips (8px).
 * Buttons use primary / secondary variants from globals.css (Wise action tokens).
 */
export function BalanceActions() {
  return (
    <section className="flex flex-col">
      <div className="flex flex-col gap-[var(--spacing-between-text)]">
        <p className="text-sm font-normal text-muted-foreground">Total balance</p>
        <p className="text-[40px] font-semibold leading-[0.85] tracking-normal text-foreground">
          1.00 EUR
        </p>
      </div>
      <div className="mt-[var(--spacing-content-to-button)] flex flex-wrap gap-[var(--spacing-between-chips)]">
        <Button>Send</Button>
        <Button>Add money</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" className="gap-1">
              Request
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Request from bank account</DropdownMenuItem>
            <DropdownMenuItem>Request from card</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </section>
  )
}