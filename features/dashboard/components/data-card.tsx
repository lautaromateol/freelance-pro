import Countup from "react-countup"
import { cva, VariantProps } from "class-variance-authority"
import { IconType } from "react-icons"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn, convertToCurrency, formatPercentage } from "@/lib/utils"

const boxVariant = cva(
  "flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary/10 text-primary",
        success: "bg-emerald-500/10 text-emerald-600",
        danger: "bg-rose-500/10 text-rose-600"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

const iconVariant = cva(
  "size-5",
  {
    variants: {
      variant: {
        default: "text-primary",
        success: "text-emerald-600",
        danger: "text-rose-600"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

type BoxVariant = VariantProps<typeof boxVariant>
type IconVariant = VariantProps<typeof iconVariant>

interface DataProps extends BoxVariant, IconVariant {
  title: string,
  amount?: number,
  percentageChange?: number,
  dateRange: string,
  icon: IconType
}

export function DataCard({ title, amount, percentageChange, dateRange, icon: Icon, variant }: DataProps) {
  return (
    <Card className="transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5">
      <CardHeader className="flex flex-row items-start justify-between gap-x-4">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold text-muted-foreground">{title}</CardTitle>
          <CardDescription className="text-xs">{dateRange}</CardDescription>
        </div>
        <div className={cn(boxVariant({ variant }))}>
          <Icon className={cn(iconVariant({ variant }))} />
        </div>
      </CardHeader>
      <CardContent className="space-y-1.5">
        <p className="font-display font-bold text-2xl tracking-tight">
          <Countup
            preserveValue
            decimals={2}
            decimalPlaces={2}
            start={0}
            end={amount ?? 0}
            formattingFn={convertToCurrency}
          />
        </p>
        {percentageChange ? (
          <p className={cn(
            "text-xs font-medium",
            percentageChange > 0 ? "text-emerald-600" :
              percentageChange < 0 ? "text-rose-600" :
                "text-muted-foreground"
          )}>
            {formatPercentage(percentageChange, { addPrefix: percentageChange > 0 })} from last period
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
