/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImportTable } from "./import-table"
import { convertAmountToMilliunits } from "@/lib/utils"
import { format, isValid, parse } from "date-fns"
import { toast } from "sonner"

type Props = {
  data: string[][]
  onCancel: () => void
  onSubmit: (data: any) => void
}

const DATE_FORMATS = [
  "yyyy-MM-dd HH:mm:ss",
  "yyyy-MM-dd",
  "MM/dd/yyyy",
  "dd/MM/yyyy",
  "M/d/yyyy",
]

const outputFormat = "yyyy-MM-dd"

const requiredOptions = ["amount", "date", "payee"]
const optionalOptions = ["notes"]

type SelectedColumnsState = {
  [key: string]: string | null
}

function parseDate(dateString: string): Date {
  const clean = dateString.trim()
  for (const fmt of DATE_FORMATS) {
    const parsed = parse(clean, fmt, new Date())
    if (isValid(parsed)) return parsed
  }
  // Fallback: let the JS engine try (covers ISO 8601, RFC 2822, etc.)
  const fallback = new Date(clean)
  if (isValid(fallback)) return fallback
  throw new Error(`Unrecognized date format: "${dateString}"`)
}

export function ImportCard({ onCancel, onSubmit, data }: Props) {

  const headers = data[0]
  const body = data.slice(1)

  const [selectedColumns, setSelectedColumns] = useState<SelectedColumnsState>({})

  const progress = Object.values(selectedColumns).filter(
    (value) => value !== null && requiredOptions.includes(value as string)
  ).length

  function handleSelectColumnsChange(columnIndex: number, value: string) {
    setSelectedColumns((prev) => {

      const newState = { ...prev }

      for (const key in newState) {
        if (newState[key] === value) {
          newState[key] = null
        }
      }
      newState[`column_${columnIndex}`] = value === "skip" ? null : value

      return newState
    })
  }

  function handleContinue() {
    try {
      const mappedData = {
        headers: headers.map((_header, index) => {
          return selectedColumns[`column_${index}`] || null
        }),
        body: body.map((cell) => {
          const formattedRow = cell.map((cell, index) => {
            return selectedColumns[`column_${index}`] ? cell : null
          })

          return formattedRow.every((item) => item === null) ? [] : formattedRow
        }).filter((item) => item.length > 0)
      }

      const arrayOfData = mappedData.body.map((row) => {
        return row.reduce((acc: any, item, index) => {
          const header = mappedData.headers[index]
          if(header) {
            acc[header] = item
          }

          return acc
        }, {})
      })

      const formattedData = arrayOfData
        .filter((item) => item.date?.trim() && item.amount?.trim() && item.payee?.trim())
        .map((item) => ({
          ...item,
          amount: convertAmountToMilliunits(parseFloat(item.amount)),
          date: format(parseDate(item.date), outputFormat)
        }))

      onSubmit(formattedData)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to process CSV data."
      toast.error("Import failed", { description: message })
    }
  }

  return (
    <div className="max-w-screen-2xl mx-auto">
      <Card className="shadow-none">
        <CardHeader>
          <div className="flex flex-col lg:flex-row gap-y-4 lg:gap-y-0 items-center justify-between">
            <CardTitle>Import transactions</CardTitle>
            <div className="flex items-center flex-col lg:flex-row gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={onCancel}
              >
                <p className="text-sm font-medium">
                  Cancel
                </p>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleContinue}
                disabled={progress < requiredOptions.length}
              >
                <p className="text-sm font-medium">
                  Continue ({progress}/{requiredOptions.length})
                </p>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ImportTable
            headers={headers}
            body={body}
            requiredOptions={requiredOptions}
            optionalOptions={optionalOptions}
            onChange={handleSelectColumnsChange}
            selectedColumns={selectedColumns}
          />
        </CardContent>
      </Card>
    </div>
  )
}
