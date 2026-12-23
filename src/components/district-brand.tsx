import Image from 'next/image'

export const appName = 'COMMS'
export const suiteName = 'DISTRICT'

export function DistrictBrand({ app = appName, sidebar = false }) {
  return (
    <span className={`inline-flex items-center text-left leading-none text-black ${sidebar ? 'gap-2.5' : 'gap-3'}`}>
      <Image src="/icon.svg?v=black" alt="" width={sidebar ? 32 : 48} height={sidebar ? 32 : 48}
        unoptimized className="shrink-0" />
      <span className={sidebar ? 'sidebar-label hidden lg:block' : 'block'}>
        <span className={`block font-bold tracking-[.06em] text-[#666] ${sidebar ? 'text-[9px]' : 'text-xs'} leading-none`}>
          {suiteName}
        </span>
        <strong className={`mt-0.5 block font-extrabold ${sidebar ? 'text-[17px]' : 'text-3xl'} leading-none`}>
          {app}
        </strong>
      </span>
    </span>
  )
}
