import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TableHead } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const OPTION_DISPLAY_NAMES: Record<string, string> = {
  amount:     "Amount",
  date:       "Date",
  payee:      "Payee",
  notes:      "Notes",
  categoryId: "Category",
  projectId:  "Project",
}

type Props = {
  index: number,
  requiredOptions: string[],
  optionalOptions: string[],
  onChange: (columnIndex: number, value: string) => void,
  selectedColumns: { [key: string]: string | null }
}

export function TableHeadSelect({ index, requiredOptions, optionalOptions, onChange, selectedColumns }: Props) {

  const currentSelection = selectedColumns[`column_${index}`]

  return (
    <TableHead>
      <Select value={currentSelection || ""} onValueChange={(value) => onChange(index, value)}>
        <SelectTrigger
          className={cn(
            "focus:ring-offset-0 focus:ring-transparent outline-none border-none bg-transparent",
            currentSelection && "text-blue-500"
          )} >
          <SelectValue placeholder="Skip" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Required</SelectLabel>
            <SelectItem value="skip">Skip</SelectItem>
            {requiredOptions.map((option) => {
              const disabled = currentSelection !== option && Object.values(selectedColumns).includes(option)
              return (
                <SelectItem key={option} value={option} disabled={disabled}>
                  {OPTION_DISPLAY_NAMES[option] ?? option}
                </SelectItem>
              )
            })}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Optional</SelectLabel>
            {optionalOptions.map((option) => {
              const disabled = currentSelection !== option && Object.values(selectedColumns).includes(option)
              return (
                <SelectItem key={option} value={option} disabled={disabled}>
                  {OPTION_DISPLAY_NAMES[option] ?? option}
                </SelectItem>
              )
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
    </TableHead>
  )
}
