import { useEffect, useMemo, useState } from 'react'
import './App.css'

// ---- Edit your content here ------------------------------------------
const FRIEND = 'Moutuli'
const FRIEND_BN = 'মৌতুলি'
const FROM = 'Your best friend, always'

const HERO_NOTE = [
  'Some friendships are loud and easy. Ours is the kind that is quietly woven into every day.',
  'I let a silence grow between us, and I hate every minute of it. So I built you this little place, to say what I have been too proud to say.',
]

const HERO_PEEKS = [
  { icon: 'chat', title: 'My apology', text: 'Twenty honest things I need you to hear.' },
  { icon: 'mail', title: 'A letter', text: 'What you really mean to me.' },
  { icon: 'hug', title: 'A hug', text: 'The one I can\u2019t give in person.' },
]

const SORRY_TITLE = "I'm really sorry for everything."
const SORRY_SUB = 'Twenty things I should have said sooner.'

const SORRY = [
  "I never wanted to hurt you.",
  "Maybe I made mistakes without realizing how much they would affect you.",
  "I know saying sorry won't instantly make everything okay.",
  "But I genuinely regret hurting you.",
  "Your friendship means more to me than my ego.",
  "I miss our silly conversations.",
  "I miss our laughter and stupid jokes.",
  "I miss the way we used to share everything.",
  "I don't want a small misunderstanding to ruin something so beautiful.",
  "I know I can't change what has already happened.",
  "But I promise I'll try to be better.",
  "Please don't think that you don't matter to me.",
  "You are one of the most special people in my life.",
  "I never want to lose the bond we share.",
  "I might not be a perfect best friend, but my care for you is genuine.",
  "Please give me one chance to make things right.",
  "I don't expect you to forget everything immediately.",
  "I just hope you can forgive me someday.",
  "No matter what, I'll always cherish our friendship.",
  "I'm truly sorry, bestie. I miss you, and I don't want to lose you. ❤️🥺",
]

const LETTER = [
  'You are my best friend, and somehow also the person my heart keeps choosing on every ordinary day.',
  'With you, silly jokes turn into inside jokes, bad days get lighter, and good days get loud. You make me feel understood without me having to explain a thing.',
  'Thank you for staying, for laughing at my worst puns, and for being home in a person. I love you, more than I ever say out loud.',
]

const REASONS = [
  { icon: 'laugh', text: 'You laugh at the exact same things I do.' },
  { icon: 'eye', text: 'You always know when I am pretending to be fine.' },
  { icon: 'sparkle', text: 'You make every plan better just by showing up.' },
]

const PROMISES = [
  { icon: 'ear', text: 'I will listen before I defend myself.' },
  { icon: 'flag', text: 'I will always love you next time.' },
  { icon: 'shield', text: 'I will always show up for you.' },
]
// ----------------------------------------------------------------------

const FORGIVE_TITLE = 'Am I forgiven?'
const FORGIVE_TEXT = 'Tap the button to fill the meter. Next opens only at 100%.'
const FORGIVE_STEPS = [
  'Okay, a tiny little bit.',
  'Hmm, I am listening.',
  'Maybe you are softening.',
  'You are getting there.',
  'Halfway there, not bad!',
  'Okay okay, I think you are smiling.',
  'My apology is working.',
  'Almost, keep going!',
  'One last tap... please Moutuli',
  'Fully forgiven! Come here, bestie.',
]

const PAGE_NAMES = ['Welcome', 'Apology', 'Letter', 'Forgive', 'Hug']
const FORGIVE_PAGE = 3
const TOTAL_PAGES = PAGE_NAMES.length
let heartId = 0

/* Inline SVG icons (no extra packages) */
const PATHS = {
  rose: (
    <>
      <path d="M12 3c3.2 0 5.5 2.2 5.5 5 0 3-2.4 5-5.5 5s-5.5-2-5.5-5c0-2.8 2.3-5 5.5-5Z" />
      <path d="M9.2 7.4c1-1 3.4-1.2 4.4.2 1 1.5-.2 3.3-1.9 3.3-1.4 0-2-1-1.6-1.9" />
      <path d="M12 13v8M12 17c-2.5 0-4-1.2-4.5-3 2.2-.2 4 .6 4.5 3ZM12 18.5c2-.2 3.4-1.2 4-2.8-2 0-3.5.9-4 2.8Z" />
    </>
  ),
  heart: <path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.9a4.3 4.3 0 0 1 7.5 2.6c0 5.4-7.5 10-7.5 10Z" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </>
  ),
  hug: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17.5h-8l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5Z" />
      <path d="M7.5 10h9M7.5 13h5" />
    </>
  ),
  laugh: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M7.5 12.5h9a4.5 4.5 0 0 1-9 0ZM9 9.2h.01M15 9.2h.01" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  sparkle: <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />,
  ear: (
    <>
      <path d="M7 9a5 5 0 0 1 10 0c0 3.5-3 4-3 7a2.5 2.5 0 0 1-5 0" />
      <path d="M10.5 9.5a1.5 1.5 0 0 1 3 0c0 1.2-1.2 1.5-1.5 2.5" />
    </>
  ),
  flag: <path d="M5 21V4M5 4.5h12l-2.5 4 2.5 4H5" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  left: <path d="m14 6-6 6 6 6" />,
  right: <path d="m10 6 6 6-6 6" />,
  redo: <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5" />,
}

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="icon"
    >
      {PATHS[name]}
    </svg>
  )
}

function Ornament() {
  return (
    <div className="orn" aria-hidden="true">
      <span className="orn__line" />
      <Icon name="heart" />
      <span className="orn__line" />
    </div>
  )
}

/* ---------- Falling petals (shown on every page) ---------- */
function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 12,
        dur: 11 + Math.random() * 9,
        delay: -Math.random() * 18,
      })),
    []
  )

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petals__petal"
          style={{
            left: `${p.left}%`,
            '--size': `${p.size}px`,
            '--dur': `${p.dur}s`,
            '--delay': `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ---------- Page 1: Landing ---------- */
function HeroPage({ onNext }) {
  return (
    <header className="hero">
      <p className="hero__kicker">
        <Icon name="rose" />
        For my best friend
        <Icon name="rose" />
      </p>

      <h1 className="hero__name" aria-label={FRIEND}>
        {FRIEND.split('').map((ch, i) => (
          <span
            key={i}
            className="hero__letter"
            style={{ animationDelay: `${i * 90}ms` }}
            aria-hidden="true"
          >
            {ch}
          </span>
        ))}
      </h1>

      <p className="hero__bn" lang="bn">{FRIEND_BN}</p>

      <Ornament />

      <p className="hero__tag">A little corner of the internet, made only for you.</p>

      <div className="hero__note">
        {HERO_NOTE.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>

      <ul className="hero__peeks">
        {HERO_PEEKS.map((p) => (
          <li key={p.title} className="hero__peek">
            <span className="badge"><Icon name={p.icon} /></span>
            <strong>{p.title}</strong>
            <span>{p.text}</span>
          </li>
        ))}
      </ul>

      <button type="button" className="btn btn--gold" onClick={onNext}>
        <Icon name="mail" />
        Read my message
      </button>
      <p className="hero__hint">It takes about two minutes. Please read it all.</p>
    </header>
  )
}

/* ---------- Page 2: Apology (chat) ---------- */
function SorryPage() {
  return (
    <section className="sorry">
      <div className="chat">
        <div className="chat__bar">
          <span className="badge badge--lg"><Icon name="heart" /></span>
          <div>
            <p className="chat__who">{FRIEND}</p>
            <p className="chat__status">Please read till the end</p>
          </div>
        </div>

        <h2 className="sorry__title">{SORRY_TITLE}</h2>
        <p className="sorry__sub">{SORRY_SUB}</p>

        <ol className="sorry__list">
          {SORRY.map((line, i) => {
            const isFinal = i === SORRY.length - 1
            const side = i % 2 === 0 ? 'left' : 'right'
            return (
              <li
                key={i}
                style={{ '--i': i }}
                className={`sorry__item ${isFinal ? 'sorry__item--final' : `sorry__item--${side}`}`}
              >
                {isFinal ? (
                  <Icon name="heart" />
                ) : (
                  <span className="sorry__num">{i + 1}</span>
                )}
                <p className="sorry__text">{line}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Page 3: Letter + reasons ---------- */
function LetterPage() {
  return (
    <div className="letterpage">
      <section className="letter-wrap">
        <article className="letter">
          <span className="letter__seal"><Icon name="rose" /></span>
          <h2 className="letter__title">Dear {FRIEND},</h2>
          {LETTER.map((p, i) => (
            <p key={i} className="letter__text">{p}</p>
          ))}
          <p className="letter__sign">
            With all my love,
            <br />
            <strong>{FROM}</strong>
          </p>
        </article>
      </section>

      <section className="reasons">
        <h2 className="section-title">Why you are my favourite person</h2>
        <ul className="reasons__list">
          {REASONS.map((r, i) => (
            <li key={r.text} style={{ '--i': i }} className="reasons__item">
              <span className="badge"><Icon name={r.icon} /></span>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/* ---------- Page 4: Forgive meter ---------- */
function ForgivePage({ pct, onTap }) {
  const done = pct >= 100
  const step = pct / 10

  // A burst of hearts that rises when the meter reaches 100%
  const burst = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: 5 + Math.random() * 90,
        size: 20 + Math.random() * 30,
        duration: 2.6 + Math.random() * 1.8,
        delay: Math.random() * 0.7,
      })),
    []
  )

  return (
    <section className="forgive">
      <span className="badge badge--xl"><Icon name="heart" /></span>
      <h2 className="section-title">{FORGIVE_TITLE}</h2>
      <p className="forgive__text">{FORGIVE_TEXT}</p>

      {/* key={pct} restarts the bounce animation on every tap */}
      <p key={pct} className="forgive__pct" aria-live="polite">
        {pct}<span>%</span>
      </p>

      <div
        className="meter"
        role="progressbar"
        aria-label="Forgiveness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="meter__fill" style={{ width: `${pct}%` }} />
        <div className="meter__ticks" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <span key={i} />)}
        </div>
      </div>

      <p key={`msg-${step}`} className="forgive__msg" aria-live="polite">
        {step === 0 ? 'Waiting for you...' : FORGIVE_STEPS[step - 1]}
      </p>

      <button
        type="button"
        className="btn btn--gold btn--big"
        onClick={onTap}
        disabled={done}
      >
        <Icon name="heart" />
        {done ? 'Fully forgiven' : step === 0 ? 'Forgive me' : 'Forgive me more (+10%)'}
      </button>

      {done && (
        <div className="hearts" aria-hidden="true">
          {burst.map((h) => (
            <span
              key={h.id}
              className="hearts__heart"
              style={{
                left: `${h.left}%`,
                fontSize: `${h.size}px`,
                animationDuration: `${h.duration}s`,
                '--delay': `${h.delay}s`,
              }}
            >
              ❤
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

/* ---------- Page 5: Hug ---------- */
function HugPage() {
  const [hearts, setHearts] = useState([])
  const [hugs, setHugs] = useState(0)

  function sendHug() {
    const batch = Array.from({ length: 7 }, () => ({
      id: ++heartId,
      left: 8 + Math.random() * 84,
      size: 22 + Math.random() * 28,
      duration: 2.4 + Math.random() * 1.6,
    }))
    setHugs((n) => n + 1)
    setHearts((h) => [...h, ...batch])
    setTimeout(() => {
      const gone = new Set(batch.map((b) => b.id))
      setHearts((h) => h.filter((x) => !gone.has(x.id)))
    }, 4200)
  }

  return (
    <>
      <section className="hug">
        <span className="badge badge--xl"><Icon name="hug" /></span>
        <h2 className="section-title">One more thing</h2>
        <p className="hug__text">
          I can't hug you through the screen, so this will have to do.
        </p>
        <button type="button" className="btn btn--gold btn--big" onClick={sendHug}>
          <Icon name="heart" />
          Send me a hug
        </button>
        <p key={hugs} className="hug__count" aria-live="polite">
          {hugs === 0
            ? 'Tap the button.'
            : `${hugs} ${hugs === 1 ? 'return hug' : 'return hugs'} delivered, ${FRIEND}!`}
        </p>

        <div className="promises">
          <h3 className="promises__title">My promises to you</h3>
          <ul className="promises__list">
            {PROMISES.map((p, i) => (
              <li key={p.text} style={{ '--i': i }} className="promises__item">
                <Icon name={p.icon} />
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="hearts" aria-hidden="true">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="hearts__heart"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
            }}
          >
            ❤
          </span>
        ))}
      </div>
    </>
  )
}

/* ---------- Back / Next and page dots ---------- */
function PageNav({ page, maxPage, onBack, onNext, onRestart, onGo }) {
  const isLast = page === TOTAL_PAGES - 1
  const blocked = page >= maxPage && !isLast
  return (
    <nav className="pagenav" aria-label="Page navigation">
      <div className="pagenav__dots">
        {PAGE_NAMES.map((name, i) => (
          <button
            key={name}
            type="button"
            className={`pagenav__dot ${i === page ? 'pagenav__dot--on' : ''}`}
            aria-label={`Go to ${name}`}
            aria-current={i === page ? 'step' : undefined}
            onClick={() => onGo(i)}
            disabled={i > maxPage}
          />
        ))}
      </div>
      <div className="pagenav__btns">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          <Icon name="left" />
          Back
        </button>
        {isLast ? (
          <button type="button" className="btn btn--gold" onClick={onRestart}>
            <Icon name="redo" />
            Start over
          </button>
        ) : (
          <button
            type="button"
            className="btn btn--gold"
            onClick={onNext}
            disabled={blocked}
          >
            {blocked && <Icon name="lock" />}
            Next
            {!blocked && <Icon name="right" />}
          </button>
        )}
      </div>
      {blocked && <p className="pagenav__lock">Reach 100% forgiveness to continue.</p>}
    </nav>
  )
}

export default function App() {
  const [page, setPage] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  const [forgive, setForgive] = useState(0)
  const maxPage = forgive >= 100 ? TOTAL_PAGES - 1 : FORGIVE_PAGE

  const go = (n) => setPage(Math.max(0, Math.min(n, maxPage)))
  const tap = () => setForgive((p) => Math.min(p + 10, 100))
  const restart = () => {
    setForgive(0)
    setPage(0)
  }
  const next = () => go(page + 1)
  const back = () => go(page - 1)

  if (page === 0) {
    return (
      <>
        <Petals />
        <HeroPage onNext={next} />
      </>
    )
  }

  return (
    <div className="page" key={page}>
      <Petals />
      <main className="page__body">
        {page === 1 && <SorryPage />}
        {page === 2 && <LetterPage />}
        {page === 3 && <ForgivePage pct={forgive} onTap={tap} />}
        {page === 4 && <HugPage />}
      </main>
      <PageNav
        page={page}
        maxPage={maxPage}
        onBack={back}
        onNext={next}
        onRestart={restart}
        onGo={go}
      />
      {page === 4 && (
        <footer className="footer">
          <p>Made with love, just for {FRIEND}.</p>
        </footer>
      )}
    </div>
  )
}