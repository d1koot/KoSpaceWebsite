import Header from '@/components/Header'
import Starfield from '@/components/flintry/Starfield'
import { T } from '@/components/i18n'

export const metadata = {
  title: 'Flintry & KoSpace',
  description: 'New.. more is.. Coming soon.',
  robots: { index: false, follow: false },
}

// Teaser page: black sky with twinkling stars, "Soon" + the name. noindex, Disallow in robots.txt.
export default function Flintry() {
  return (
    <>
      <Header />
      <main className="fl">
        <Starfield className="fl-stars" />
        <div className="fl-wrap">
          <p className="fl-kicker kh-rise" style={{ ['--d' as string]: '0.2s' }}><T k="f.soon" /></p>
          <h1 className="fl-title kh-rise" style={{ ['--d' as string]: '0.35s' }}>Flintry</h1>
        </div>
      </main>
    </>
  )
}
