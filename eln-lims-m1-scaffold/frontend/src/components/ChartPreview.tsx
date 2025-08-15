export default function ChartPreview({ series }:{ series?: { labels: string[], values: number[] } }) {
  if (!series) return null
  return (
    <div style={{ border: '1px solid #ddd', padding: 8, marginTop: 8 }}>
      <strong>Quick Chart</strong>
      <div style={{ fontFamily: 'monospace', whiteSpace: 'pre' }}>
        {series.labels.map((l: string, i: number) => {
          const v = series.values[i]
          const bars = '#'.repeat(Math.max(0, Math.round(v)))
          return `${l}: ${bars} (${v})\n`
        })}
      </div>
    </div>
  )
}
