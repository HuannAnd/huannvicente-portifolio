import cn from "@/utils/cn"

interface Props {
  className?: string
}

export default function ButtonSpinner({
  className
}: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative z-10",
        "flex items-center justify-center",
        "w-[50cqh] aspect-square",
        "rounded-full border border-[#0360FF]",
        className
      )}
    >
      <span
        className="
          absolute inset-[15%]
          rounded-full
          border border-transparent
          border-l-[#0360FF]
          border-b-[#0360FF]
          animate-spin
          motion-reduce:animate-none
        "
      />
    </span>
  )
}