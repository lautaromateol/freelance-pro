import { useOpenAccount } from "@/features/accounts/hooks/use-open-account"

type Props = {
  id: string
  name: string
}

export function AccountCell({ id, name }: Props) {

  const { onOpen } = useOpenAccount()

  return (
    <div role="button" onClick={() => onOpen(id)} className="flex items-center cursor-pointer">
      <p className="text-sm font-medium text-primary hover:underline underline-offset-4 transition-colors">{name}</p>
    </div>
  )
}
