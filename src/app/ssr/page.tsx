import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function SSRPage() {
  const hora = new Date().toLocaleTimeString();

  return (
    <main className="p-8 min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold mb-4">Renderizado en el Servidor (SSR)</h1>
      <p>Hora actual (server): {hora}</p>
      <p className="text-sm text-zinc-500 max-w-md text-center">
        Esta hora se generó en el servidor en cada petición. Recarga la página
        para verla actualizarse — no hay JavaScript de cliente involucrado.
      </p>
      <Link href="/" className="mt-6 text-sm text-zinc-500 underline">
        ← Volver al inicio
      </Link>
    </main>
  );
}
