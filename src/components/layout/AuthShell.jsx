import Photo from '@/components/common/Photo'

/** Full-height photo with one form card, for login and registration. */
export default function AuthShell({ title, text, children }) {
  return (
    <div className="relative flex min-h-svh items-center bg-[#171512]">
      <Photo dark name="obsidian-bedroom" alt="" className="!absolute inset-0 !bg-[#171512]" imgClassName="!opacity-45" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-[#171512]/85 to-transparent" />
      <div className="shell relative pt-28 pb-24">
        <div className="mx-auto max-w-[34rem] rounded-lg bg-ivory p-6 sm:p-10">
          <h1 className="display-lg !text-[clamp(1.9rem,3vw,2.6rem)]">{title}</h1>
          <p className="mt-3 text-ash">{text}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
