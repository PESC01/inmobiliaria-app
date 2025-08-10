import Link from "next/link"

export default function Forbidden() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="mx-auto w-full max-w-md rounded-xl border bg-white p-6 text-center shadow-sm">
        <h2 className="text-2xl font-semibold">Acceso denegado</h2>
        <p className="mt-2 text-muted-foreground">No estás autorizado para ver este contenido.</p>
        <div className="mt-4">
          <Link href="/" className="text-primary underline">
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
