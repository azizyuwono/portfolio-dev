interface MetadataItem {
  label: string
  value: string
}

interface MetadataGridProps {
  items: MetadataItem[]
}

export function MetadataGrid({ items }: MetadataGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 md:py-16 border-t border-b border-border-light">
      {items.map((item) => (
        <div key={item.label}>
          <p className="font-sans text-xs md:text-sm text-text-muted uppercase tracking-wider mb-2">
            {item.label}
          </p>
          <p className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  )
}
