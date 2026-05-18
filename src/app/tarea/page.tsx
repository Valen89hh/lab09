'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Producto = {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
};

const PRODUCTOS: Producto[] = [
  { id: 1, nombre: 'Laptop Lenovo IdeaPad', categoria: 'Electrónica', precio: 2899 },
  { id: 2, nombre: 'Mouse Logitech M170', categoria: 'Electrónica', precio: 59 },
  { id: 3, nombre: 'Teclado Mecánico Redragon', categoria: 'Electrónica', precio: 249 },
  { id: 4, nombre: 'Polo Algodón Pima', categoria: 'Ropa', precio: 79 },
  { id: 5, nombre: 'Jean Slim Fit', categoria: 'Ropa', precio: 149 },
  { id: 6, nombre: 'Casaca Impermeable', categoria: 'Ropa', precio: 229 },
  { id: 7, nombre: 'Cien años de soledad', categoria: 'Libros', precio: 65 },
  { id: 8, nombre: 'Clean Code', categoria: 'Libros', precio: 120 },
  { id: 9, nombre: 'El principito', categoria: 'Libros', precio: 39 },
  { id: 10, nombre: 'Café Tunki 250g', categoria: 'Alimentos', precio: 45 },
  { id: 11, nombre: 'Chocolate Orgánico 70%', categoria: 'Alimentos', precio: 18 },
];

export default function TareaPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categoriaActiva, setCategoriaActiva] = useState<string>('Todos');
  const [cargando, setCargando] = useState<boolean>(true);

  // useEffect: simula la carga de productos desde una API al montar el componente
  useEffect(() => {
    const timer = setTimeout(() => {
      setProductos(PRODUCTOS);
      setCargando(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const categorias = ['Todos', ...Array.from(new Set(PRODUCTOS.map((p) => p.categoria)))];

  const productosFiltrados =
    categoriaActiva === 'Todos'
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto">
      <header className="mb-6">
        <Link href="/" className="text-sm text-zinc-500 underline">
          ← Volver al inicio
        </Link>
        <h1 className="text-3xl font-bold mt-2">Lista de Productos (CSR)</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Filtra los productos por categoría usando los botones.
        </p>
      </header>

      <section className="flex flex-wrap gap-2 mb-6">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoriaActiva(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
              categoriaActiva === cat
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-zinc-700 border-zinc-300 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {cargando ? (
        <p className="text-zinc-500">Cargando productos…</p>
      ) : (
        <>
          <p className="text-sm text-zinc-500 mb-4">
            Mostrando {productosFiltrados.length} de {productos.length} productos
          </p>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productosFiltrados.map((p) => (
              <li
                key={p.id}
                className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 bg-white dark:bg-zinc-900 shadow-sm"
              >
                <h3 className="font-semibold text-lg">{p.nombre}</h3>
                <p className="text-sm text-zinc-500">{p.categoria}</p>
                <p className="mt-2 text-purple-600 dark:text-purple-400 font-bold">
                  S/ {p.precio.toFixed(2)}
                </p>
              </li>
            ))}
          </ul>

          {productosFiltrados.length === 0 && (
            <p className="text-zinc-500 mt-6">
              No hay productos en la categoría &quot;{categoriaActiva}&quot;.
            </p>
          )}
        </>
      )}
    </main>
  );
}
