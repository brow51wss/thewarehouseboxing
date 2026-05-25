type Corner = 'tl' | 'tr' | 'bl' | 'br'

interface Props {
  label: string
  corners?: Corner[]
}

export default function PhotoPlaceholder({ label, corners = [] }: Props) {
  return (
    <div className="ph">
      {corners.map((c) => (
        <div key={c} className={`corner ${c}`} />
      ))}
      <div className="lbl">{label}</div>
    </div>
  )
}
