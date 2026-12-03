const formatDate = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function PostMetadata({ date, category }: { date: string; category: string }) {
  return (
    <p className="text-sm text-muted">
      <time dateTime={date}>{formatDate.format(new Date(date))}</time> · {category}
    </p>
  )
}
