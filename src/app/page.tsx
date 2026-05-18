import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-8 bg-zinc-50 dark:bg-black">
      <h1 className="text-4xl font-bold text-center">Hola Mundo desde Next.js</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 text-center max-w-xl">
        Laboratorio Semana 9 — Diseño de Aplicaciones Web Avanzado
      </p>

      <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
        <li className="mb-2 tracking-[-.01em]">
          Get started by editing{" "}
          <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-[family-name:var(--font-geist-mono)] font-semibold">
            src/app/page.tsx
          </code>
          .
        </li>
        <li className="tracking-[-.01em]">Save and see your changes instantly.</li>
        <li className="tracking-[-.01em]">Hello world!.</li>
      </ol>

      <nav className="flex flex-wrap gap-4 justify-center mt-4">
        <Link
          href="/csr"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Ejercicio 2 · CSR
        </Link>
        <Link
          href="/ssr"
          className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition"
        >
          Ejercicio 3 · SSR
        </Link>
        <Link
          href="/tarea"
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
        >
          TAREA · Productos
        </Link>
      </nav>
    </main>
  );
}
