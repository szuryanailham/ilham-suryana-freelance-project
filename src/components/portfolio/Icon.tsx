import type { IconifyIcon } from '@iconify/types'

export default function Icon({ icon }: { icon: IconifyIcon }) {
  const { left = 0, top = 0, width = 16, height = 16, body } = icon

  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox={`${left} ${top} ${width} ${height}`}
      fill="currentColor"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  )
}
