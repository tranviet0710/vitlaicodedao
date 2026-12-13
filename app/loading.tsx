export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4" role="status">
        <div className="h-5 w-5 animate-spin rounded-full border border-foreground/15 border-t-foreground motion-reduce:animate-[spin_1.5s_linear_infinite]" />
        <p className="eyebrow">Loading</p>
      </div>
    </div>
  )
}
