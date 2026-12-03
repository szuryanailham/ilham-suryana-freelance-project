import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="page-width py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link className="mt-5 inline-block font-semibold text-accent hover:underline" href="/">
        Back to Home
      </Link>
    </main>
  )
}
