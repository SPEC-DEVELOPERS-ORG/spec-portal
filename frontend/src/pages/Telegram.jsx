import { SendIcon } from '../components/ui/Icons'

export default function Telegram() {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center sm:p-10">
      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-tint text-spec">
        <SendIcon className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold text-ink sm:text-3xl">Telegram</h1>
      <p className="mt-2 text-sm text-mute sm:text-base">
        Telegram features are coming soon.
      </p>
    </section>
  )
}
