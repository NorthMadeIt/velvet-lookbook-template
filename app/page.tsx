import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-4">Velvet Lookbook Template</h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Interactive fashion lookbook with hotspots and sliding product cards.
      </p>
      <Link
        href="/lookbook"
        className="bg-black text-white px-6 py-3 rounded-full font-medium"
      >
        View Lookbook
      </Link>
    </main>
  )
}
