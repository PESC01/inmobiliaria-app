import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Inmobiliaria',
  description: 'Inmobiliaria App',
  generator: 'PESC',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          // Solo activa dark si se guardó explícitamente "dark"
          dangerouslySetInnerHTML={{
            __html: `
(function(){
  try{
    var t = localStorage.getItem('theme');
    if(t==='dark'){document.documentElement.classList.add('dark');}
    else {document.documentElement.classList.remove('dark');}
  }catch(e){}
})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
