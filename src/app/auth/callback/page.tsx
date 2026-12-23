import { DistrictBrand } from '@/components/district-brand'
import { CallbackHandler } from './callback-handler'

export const metadata = { title: 'Signing in' }

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  const params = await searchParams
  // Only ever a path inside this app: an open redirect here would be a way to
  // bounce somebody straight from a trusted sign-in link to anywhere at all.
  const next = params.next?.startsWith('/') ? params.next : '/'

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-7 text-center">
          <h1><DistrictBrand /></h1>
        </div>

        <CallbackHandler next={next} />
      </div>
    </main>
  )
}
