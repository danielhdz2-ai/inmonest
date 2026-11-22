import { MobileDockSpacer } from '@/components/ui/MobileDockSpacer'

/** 30 días — ver src/lib/vercel-isr-config.ts */
export const revalidate = 2_592_000

export default function GestoriaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gestoria-mobile-shell min-h-screen">
      {children}
    </div>
  )
}
