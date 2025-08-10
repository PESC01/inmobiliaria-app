import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="mx-auto w-full max-w-md rounded-xl border bg-white p-6 text-center shadow-sm">
        <h1 className="text-2xl font-semibold">Página no encontrada</h1>
        <p className="mt-2 text-muted-foreground">La ruta que intentas abrir no existe o fue movida.</p>
        <div className="mt-4">
          <Link href="/" className="text-primary underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
