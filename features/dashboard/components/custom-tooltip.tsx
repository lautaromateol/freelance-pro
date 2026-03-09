/* eslint-disable @typescript-eslint/no-explicit-any */
import { convertToCurrency } from "@/lib/utils"
import { format } from "date-fns"

export function CustomTooltip({ active, payload }: any) {

  if(!active) return null

  const date = payload[0].payload.date
  const income = payload[0].value
  const expenses = payload[1].value

  return (
    <div className="rounded-xl bg-zinc-900 shadow-lg border border-zinc-800 overflow-hidden min-w-[160px]">
      <div className="px-3 py-2 bg-zinc-800/80 border-b border-zinc-700">
        <p className="text-xs font-semibold text-zinc-400">
          {format(date, "MMM dd, yyyy")}
        </p>
      </div>
      <div className="px-3 py-2.5 space-y-2">
        <div className="flex items-center justify-between gap-x-6">
          <div className="flex items-center gap-x-2">
            <div className="size-2 rounded-full bg-violet-400" />
            <p className="text-xs text-zinc-400">Income</p>
          </div>
          <p className="text-xs font-semibold text-zinc-100">
            {convertToCurrency(income)}
          </p>
        </div>
        <div className="flex items-center justify-between gap-x-6">
          <div className="flex items-center gap-x-2">
            <div className="size-2 rounded-full bg-amber-400" />
            <p className="text-xs text-zinc-400">Expenses</p>
          </div>
          <p className="text-xs font-semibold text-zinc-100">
            {convertToCurrency(expenses * -1)}
          </p>
        </div>
      </div>
    </div>
  )
}
