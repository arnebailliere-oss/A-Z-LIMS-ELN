type Props = { file: File | null, onDataUrl: (dataUrl: string) => void }
export default function FilePreview({ file, onDataUrl }: Props) {
  if (!file) return null
  const url = URL.createObjectURL(file)
  const isImage = file.type.startsWith('image/')
  const reader = new FileReader()
  reader.onload = () => onDataUrl(String(reader.result).split(',')[1] || '')
  reader.readAsDataURL(file)
  return (
    <div style={{ marginTop: 8 }}>
      {isImage ? <img src={url} style={{ maxWidth: 320 }} /> : <p>{file.name}</p>}
    </div>
  )
}
