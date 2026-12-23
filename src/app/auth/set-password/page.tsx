import { DistrictBrand } from '@/components/district-brand'
import { SetPasswordForm } from './set-password-form'

export const metadata = { title: 'Choose a password' }

export default async function SetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  const params = await searchParams
  const next = params.next?.startsWith('/') ? params.next : '/'

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-7 text-center">
          <h1><DistrictBrand /></h1>
          <p className="mt-1.5 text-sm text-slate-500">One step and you are in</p>
        </div>

        <SetPasswordForm next={next} />
      </div>
    </main>
  )
}
