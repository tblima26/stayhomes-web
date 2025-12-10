import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { formatDate } from "@/components/utils/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"


interface DatePickerProps {
  value?: Date
  onChange?: (date?: Date) => void
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [month, setMonth] = React.useState<Date | undefined>(value || new Date())

  React.useEffect(() => {
    setMonth(value) 
  }, [value])

  function handleSelect(date?: Date) {
    onChange?.(date) 
    setOpen(false)
  }

  return (
    <div className="relative flex gap-2">
      <Input
        id="date"
        value={formatDate(value)}
        readOnly
        className="bg-background pr-10"
        onClick={() => setOpen(true)}
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date-picker"
            variant="ghost"
            className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
          >
            <CalendarIcon className="size-3.5" />
            <span className="sr-only">Select date</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto overflow-hidden p-0"
          align="end"
          alignOffset={-8}
          sideOffset={10}
        >
          <Calendar
            mode="single"
            selected={value}
            month={month}
            captionLayout="dropdown"
            onMonthChange={setMonth}
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}