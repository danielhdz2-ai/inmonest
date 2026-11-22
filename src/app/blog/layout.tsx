import Navbar from '@/components/NavbarServer'

/** 30 días — ver src/lib/vercel-isr-config.ts */
export const revalidate = 2_592_000

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}
