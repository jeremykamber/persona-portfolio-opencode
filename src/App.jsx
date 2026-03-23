export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-extrabold">Jeremy Kamber</h1>
        <p className="mt-3 text-lg text-gray-700">Informatics sophomore at UW Seattle • Founder @ Bringforth Studio • Building DeepBound, Echo, Koda</p>
      </header>

      <main className="max-w-4xl mx-auto px-6">
        <section className="mb-12">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-2 text-gray-700">Half‑Swiss. Languages: Swiss German, High German (B2‑C1), French (B1). Based in Seattle for school; home base NJ. Loves tennis, poker, gym, and jazz piano.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <ul className="mt-4 space-y-3">
            <li className="p-4 bg-white rounded shadow-sm">
              <strong>DeepBound</strong> — Primary focus: AI product lab work.
            </li>
            <li className="p-4 bg-white rounded shadow-sm">
              <strong>Echo</strong> — AI journaling project under Bringforth Studio.
            </li>
            <li className="p-4 bg-white rounded shadow-sm">
              <strong>Koda</strong> — Voice‑to‑agent workflow; founding team.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-gray-700">Email: jeremynkamber@gmail.com</p>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto py-8 px-6 text-sm text-gray-500">
        <p>Theme hint: neon green accents — favorite color.</p>
      </footer>
    </div>
  )
}
