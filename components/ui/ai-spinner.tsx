export function AISpinner() {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary ai-loading"
            style={{
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground font-medium">
        Analyzing your resume...
      </span>
    </div>
  )
}
