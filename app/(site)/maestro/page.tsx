import {
  BehaviourScript,
  Block,
  Crumbs,
  DemoCta,
  Faq,
  FaqItem,
  InnerLayout,
  Point,
  Points,
  Reviewed,
  SubHero,
  TextLink,
  WorthKnowing,
} from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/maestro")

export default function Page() {
  return (
    <InnerLayout route="/maestro">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Maestro"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">A separately priced add-on</p>
            <h1 className="display page-title pair" id="h-page">
              <span>When the internet</span> <span>drops, keep working.</span>
            </h1>
            <p className="definition">
              Maestro lets a site's team keep using registration and patient records on the site's local network when its internet
              connection drops. It is separately priced add-on software for MYCURE that runs on a desktop server at the site.
            </p>
            <div className="prose">
              <p>
                The front desk has patients waiting when the site's internet goes down. Without a local system, someone starts a paper list
                to type in later. With Maestro, the PCs and tablets on the site's local network keep working with the desktop server, and
                changes sync when the connection returns. If the same entry is changed at the site and elsewhere in your network while the
                site is disconnected, only the later change is kept.
              </p>
            </div>
            <p className="note">
              Maestro covers a site's own internet dropping. The desktop server, local power and the site's network must stay available.
            </p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/maestro-internet-uplink.jpg"
                width={1672}
                height={941}
                loading="eager"
                decoding="async"
                alt="AI illustration: A colleague holds a disconnected internet cable while local network cables and router power remain connected."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>
              The site's internet connection drops. With Maestro, the team keeps registering patients and updating records on the site's
              local network.
            </figcaption>
          </figure>
        </div>
      </SubHero>

      <Block light rule labelledBy="h-team">
        <h2 className="display d-m" id="h-team">
          Front desk and clinical staff keep going.
        </h2>
        <div className="prose">
          <p>
            With Maestro, when the site's internet drops, the staff PCs and tablets on the site's local network keep working from the
            desktop server at the site. They use the same patient records at the site, so registration and records need not be typed in from
            paper later.
          </p>
        </div>
        <Points>
          <Point term="Front desk">Registering patients.</Point>
          <Point term="Clinical staff">Updating patient records.</Point>
          <Point term="When the site's internet returns">
            The site's changes sync with the rest of your network. If the same entry is changed at the site and elsewhere in your network
            while the site is disconnected, only the later change is kept.
          </Point>
        </Points>
        <p className="note">
          This covers registration and patient records, and only the site's own internet dropping. The desktop server, local power and the
          site's network must remain available. Other conditions are listed below.
        </p>
      </Block>

      <Block labelledBy="h-how">
        <p className="kicker">Connected, yet independent.</p>
        <h2 className="display d-m" id="h-how">
          How Maestro works.
        </h2>
        <div className="prose">
          <p>
            The desktop server at the site runs MYCURE for that site. Staff PCs and tablets open MYCURE from it over the local network.
            While the internet is up, the server syncs with the rest of your network. When the internet drops, the site keeps working
            locally, and its changes sync after the connection returns. If the same entry is changed at the site and elsewhere in your
            network while the site is disconnected, only the later change is kept.
          </p>
        </div>
        <p className="note">Head office sees every branch without Maestro. Sites without Maestro need an internet connection.</p>
        <figure className="mdia" data-state="connected">
          <div className="mdia-head">
            <p className="mdia-label" id="mdia-label">
              Maestro, an add-on
            </p>
            <div className="mdia-bar" hidden>
              <div className="mdia-controls" role="group" aria-label="Choose a state to show">
                <button className="mdia-btn" type="button" data-mdia-state="connected" aria-pressed="true">
                  Connected
                </button>
                <button className="mdia-btn" type="button" data-mdia-state="down" aria-pressed="false">
                  Internet down
                </button>
                <button className="mdia-btn" type="button" data-mdia-state="reconnected" aria-pressed="false">
                  Reconnected
                </button>
              </div>
              <button className="mdia-toggle" type="button" hidden>
                Pause animation
              </button>
            </div>
          </div>
          <div className="mdia-canvas">
            <svg
              className="mdia-svg mdia-svg--w"
              viewBox="0 0 980 380"
              role="img"
              aria-labelledby="mdia-label mdia-t-w mdia-d-w"
              focusable="false"
            >
              <title id="mdia-t-w">How Maestro works at one site</title>
              <desc id="mdia-d-w">
                Connected. Staff PCs and tablets open MYCURE from the desktop server over the local network. While the internet is up, the
                server syncs with the rest of your network.
              </desc>
              <rect className="mdia-site" x="440" y="16" width={524} height={348} rx="16" />
              <text className="mdia-t-area" x="464" y="50" fontSize="15">
                The site’s local network
              </text>
              <g className="mdia-node">
                <rect className="mdia-net" x="16" y="125" width={264} height={120} rx="12" />
                <path className="mdia-ico" d="M55 149 L44 169 H66 Z" />
                <circle className="mdia-ico" cx="55" cy="149" r="5" />
                <circle className="mdia-ico" cx="44" cy="169" r="5" />
                <circle className="mdia-ico" cx="66" cy="169" r="5" />
                <text className="mdia-t-name" x="40" y="206" fontSize="18">
                  The rest of your network
                </text>
                <text className="mdia-t-sub" x="40" y="229" fontSize="15">
                  Cloud and other branches
                </text>
              </g>
              <path className="mdia-link mdia-link--net" d="M490 185 H280" />
              <path className="mdia-flow mdia-flow--net" d="M490 185 H280" />
              <g className="mdia-cut">
                <rect x="350" y="175" width={20} height={20} />
                <path d="M347 194 L355 176 M365 194 L373 176" />
              </g>
              <text className="mdia-t-sub" x="360" y="167" fontSize="15" textAnchor="middle">
                Internet connection
              </text>
              <text className="mdia-tag mdia-tag--down" x="360" y="216" fontSize="15" textAnchor="middle">
                Internet down
              </text>
              <text className="mdia-tag mdia-tag--reconnected" x="360" y="216" fontSize="15" textAnchor="middle">
                Changes sync
              </text>
              <path className="mdia-link" d="M580 185 C640 185 640 85 700 85" />
              <path className="mdia-link" d="M580 185 H700" />
              <path className="mdia-link" d="M580 185 C640 185 640 285 700 285" />
              <path className="mdia-flow mdia-flow--lan" d="M580 185 C640 185 640 85 700 85" />
              <path className="mdia-flow mdia-flow--lan" d="M580 185 H700" />
              <path className="mdia-flow mdia-flow--lan" d="M580 185 C640 185 640 285 700 285" />
              <g className="mdia-server">
                <rect className="mdia-box" x="490" y="130" width={90} height={110} rx="8" />
                <path className="mdia-slot" d="M506 154 H564 M506 168 H564" />
                <circle className="mdia-dot" cx="510" cy="220" r="4.5" />
              </g>
              <text className="mdia-t-name" x="535" y="272" fontSize="18" textAnchor="middle">
                Desktop server
              </text>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="700" y="44" width={150} height={82} rx="6" />
                <path className="mdia-bar-line" d="M700 62 H850" />
                <circle cx="710" cy="53" r="2.2" />
                <circle cx="718" cy="53" r="2.2" />
                <circle cx="726" cy="53" r="2.2" />
                <rect className="mdia-fill" x="736" y="49" width={102} height={8} rx="4" />
                <rect className="mdia-fill" x="712" y="74" width={75} height={6} rx="3" />
                <rect className="mdia-fill" x="712" y="88" width={126} height={6} rx="3" />
                <rect className="mdia-fill" x="712" y="102" width={90} height={6} rx="3" />
              </g>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="700" y="144" width={150} height={82} rx="6" />
                <path className="mdia-bar-line" d="M700 162 H850" />
                <circle cx="710" cy="153" r="2.2" />
                <circle cx="718" cy="153" r="2.2" />
                <circle cx="726" cy="153" r="2.2" />
                <rect className="mdia-fill" x="736" y="149" width={102} height={8} rx="4" />
                <rect className="mdia-fill" x="712" y="174" width={75} height={6} rx="3" />
                <rect className="mdia-fill" x="712" y="188" width={126} height={6} rx="3" />
                <rect className="mdia-fill" x="712" y="202" width={90} height={6} rx="3" />
              </g>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="719" y="244" width={112} height={82} rx="10" />
                <path className="mdia-bar-line" d="M719 262 H831" />
                <circle cx="731" cy="253" r="2.2" />
                <circle cx="739" cy="253" r="2.2" />
                <circle cx="747" cy="253" r="2.2" />
                <rect className="mdia-fill" x="757" y="249" width={62} height={8} rx="4" />
                <rect className="mdia-fill" x="731" y="274" width={56} height={6} rx="3" />
                <rect className="mdia-fill" x="731" y="288" width={88} height={6} rx="3" />
                <rect className="mdia-fill" x="731" y="302" width={67} height={6} rx="3" />
              </g>
              <text className="mdia-t-dev" x="870" y="90" fontSize="15">
                Staff PC
              </text>
              <text className="mdia-t-dev" x="870" y="190" fontSize="15">
                Staff PC
              </text>
              <text className="mdia-t-dev" x="870" y="290" fontSize="15">
                Tablet
              </text>
            </svg>
            <svg
              className="mdia-svg mdia-svg--n"
              viewBox="0 0 360 552"
              role="img"
              aria-labelledby="mdia-label mdia-t-n mdia-d-n"
              focusable="false"
            >
              <title id="mdia-t-n">How Maestro works at one site</title>
              <desc id="mdia-d-n">
                Connected. Staff PCs and tablets open MYCURE from the desktop server over the local network. While the internet is up, the
                server syncs with the rest of your network.
              </desc>
              <rect className="mdia-site" x="8" y="172" width={344} height={372} rx="14" />
              <text className="mdia-t-area" x="24" y="200" fontSize="13">
                The site’s local network
              </text>
              <rect className="mdia-net" x="40" y="12" width={280} height={84} rx="12" />
              <text className="mdia-t-name" x="180" y="49" fontSize="17" textAnchor="middle">
                The rest of your network
              </text>
              <text className="mdia-t-sub" x="180" y="74" fontSize="15" textAnchor="middle">
                Cloud and other branches
              </text>
              <path className="mdia-link mdia-link--net" d="M180 226 V96" />
              <path className="mdia-flow mdia-flow--net" d="M180 226 V96" />
              <g className="mdia-cut">
                <rect x="170" y="120" width={20} height={20} />
                <path d="M171 137 L189 129 M171 129 L189 121" />
              </g>
              <text className="mdia-t-sub" x="198" y="130" fontSize="14">
                Internet connection
              </text>
              <text className="mdia-tag mdia-tag--down" x="198" y="151" fontSize="14">
                Internet down
              </text>
              <text className="mdia-tag mdia-tag--reconnected" x="198" y="151" fontSize="14">
                Changes sync
              </text>
              <path className="mdia-link" d="M180 336 C180 383 68 383 68 430" />
              <path className="mdia-link" d="M180 336 V430" />
              <path className="mdia-link" d="M180 336 C180 383 292 383 292 430" />
              <path className="mdia-flow mdia-flow--lan" d="M180 336 C180 383 68 383 68 430" />
              <path className="mdia-flow mdia-flow--lan" d="M180 336 V430" />
              <path className="mdia-flow mdia-flow--lan" d="M180 336 C180 383 292 383 292 430" />
              <g className="mdia-server">
                <rect className="mdia-box" x="140" y="226" width={80} height={110} rx="8" />
                <path className="mdia-slot" d="M154 250 H206 M154 264 H206" />
                <circle className="mdia-dot" cx="158" cy="316" r="4.5" />
              </g>
              <text className="mdia-t-name" x="234" y="276" fontSize="17">
                <tspan x="234">Desktop</tspan>
                <tspan x="234" dy="21">
                  server
                </tspan>
              </text>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="22" y="430" width={92} height={64} rx="6" />
                <path className="mdia-bar-line" d="M22 446 H114" />
                <circle cx="31" cy="438" r="2" />
                <circle cx="38" cy="438" r="2" />
                <circle cx="45" cy="438" r="2" />
                <rect className="mdia-fill" x="53" y="434" width={52} height={7} rx="3.5" />
                <rect className="mdia-fill" x="32" y="456" width={46} height={5} rx="2.5" />
                <rect className="mdia-fill" x="32" y="466" width={72} height={5} rx="2.5" />
                <rect className="mdia-fill" x="32" y="476" width={55} height={5} rx="2.5" />
              </g>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="134" y="430" width={92} height={64} rx="6" />
                <path className="mdia-bar-line" d="M134 446 H226" />
                <circle cx="143" cy="438" r="2" />
                <circle cx="150" cy="438" r="2" />
                <circle cx="157" cy="438" r="2" />
                <rect className="mdia-fill" x="165" y="434" width={52} height={7} rx="3.5" />
                <rect className="mdia-fill" x="144" y="456" width={46} height={5} rx="2.5" />
                <rect className="mdia-fill" x="144" y="466" width={72} height={5} rx="2.5" />
                <rect className="mdia-fill" x="144" y="476" width={55} height={5} rx="2.5" />
              </g>
              <g className="mdia-browser">
                <rect className="mdia-frame" x="256" y="430" width={72} height={64} rx="9" />
                <path className="mdia-bar-line" d="M256 446 H328" />
                <circle cx="265" cy="438" r="2" />
                <circle cx="272" cy="438" r="2" />
                <circle cx="279" cy="438" r="2" />
                <rect className="mdia-fill" x="287" y="434" width={33} height={7} rx="3.5" />
                <rect className="mdia-fill" x="266" y="456" width={36} height={5} rx="2.5" />
                <rect className="mdia-fill" x="266" y="466" width={52} height={5} rx="2.5" />
                <rect className="mdia-fill" x="266" y="476" width={40} height={5} rx="2.5" />
              </g>
              <text className="mdia-t-dev" x="68" y="520" fontSize="14" textAnchor="middle">
                Staff PC
              </text>
              <text className="mdia-t-dev" x="180" y="520" fontSize="14" textAnchor="middle">
                Staff PC
              </text>
              <text className="mdia-t-dev" x="292" y="520" fontSize="14" textAnchor="middle">
                Tablet
              </text>
            </svg>
          </div>
          <div className="mdia-status">
            <p className="mdia-desc" aria-live="polite">
              <strong className="mdia-name">Connected.</strong>{" "}
              <span className="mdia-text">
                Staff PCs and tablets open MYCURE from the desktop server over the local network. While the internet is up, the server syncs
                with the rest of your network.
              </span>
            </p>
            <figcaption className="mdia-cap">An illustration of how Maestro works at one site.</figcaption>
          </div>
        </figure>
      </Block>

      <Block light labelledBy="h-admin">
        <p className="kicker">A desktop server at the site, with backup and restore.</p>
        <h2 className="display d-m" id="h-admin">
          What your administrator sees.
        </h2>
        <Points>
          <Point term="Setup">Approve a device code from your browser. No password is typed on the server.</Point>
          <Point term="Status">Health, storage and sync status in one place.</Point>
          <Point term="Clock warning">A warning stays on screen if the server's clock would stop sync.</Point>
          <Point term="Backups">
            Your administrator can turn on automatic backups, restore from an archive, and export with a passphrase.
          </Point>
          <Point term="Updates">Automatic software updates, with update settings for the administrator.</Point>
          <Point term="Technical details">Sync health and connected peers, for your IT team.</Point>
        </Points>
      </Block>

      <Block labelledBy="h-conditions">
        <h2 className="display d-m" id="h-conditions">
          Worth knowing before you choose Maestro.
        </h2>
        <div className="sub-hero-grid">
          <WorthKnowing>
            <ul>
              <li>
                Maestro is software that runs on a desktop server at the site. Server requirements and responsibilities are confirmed during
                scoping.
              </li>
              <li>Setting up Maestro needs an internet connection.</li>
              <li>
                The server's sync authorization is renewed online. If it lapses, the site keeps working locally but does not sync until it
                is renewed.
              </li>
              <li>A site that stays offline for more than seven days needs a full resync when it reconnects.</li>
              <li>
                If the same entry is changed at the site and elsewhere in your network while the site is disconnected, only the later change
                is kept. The two changes are not merged. “Later” is set by each server's clock, which is why the clock warning matters.
              </li>
              <li>This page describes registration and patient records. Ask in the demo about billing and other modules on Maestro.</li>
            </ul>
          </WorthKnowing>
          <figure className="page-fig">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/maestro-server-illustrative-v2.jpg"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                alt="AI illustration: Illustrative generic desktop server on a clinic desk, with cables routed behind the chassis."
              />
              <span className="photo-label">AI ILLUSTRATION · GENERIC HARDWARE</span>
            </div>
            <figcaption>Maestro runs on a desktop server at the site.</figcaption>
          </figure>
        </div>
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="What happens when a site's internet drops?">
            <p>
              With Maestro, an add-on, the team keeps registering patients and updating records on the site's local network. Changes sync
              when the connection returns. If the same entry is changed at the site and elsewhere in your network while the site is
              disconnected, only the later change is kept. Without Maestro, the site needs its internet connection.
            </p>
          </FaqItem>
          <FaqItem q="Is Maestro included in the price of MYCURE?">
            <p>
              No. Maestro is a <TextLink href="/pricing">separately priced add-on</TextLink>.
            </p>
          </FaqItem>
          <FaqItem q="Does head office need Maestro to see every branch?">
            <p>No. Head office sees every branch without Maestro.</p>
          </FaqItem>
          <FaqItem q="Who provides the desktop server?">
            <p>Server requirements and responsibilities are confirmed during scoping.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-18">18 November 2026</Reviewed>
      </Block>

      <Block>
        <p>
          <DemoCta />
        </p>
        <p>
          <TextLink href="/pricing">Pricing</TextLink>
        </p>
      </Block>

      <BehaviourScript
        code={
          "(function () {\n  var fig = document.querySelector('.mdia');\n  if (!fig) return;\n  var STATES = {\n    connected: { name: 'Connected.', text: 'Staff PCs and tablets open MYCURE from the desktop server over the local network. While the internet is up, the server syncs with the rest of your network.' },\n    down: { name: 'Internet down.', text: 'The site’s internet connection drops. The team keeps registering patients and updating records on the site’s local network.' },\n    reconnected: { name: 'Reconnected.', text: 'Changes sync when the connection returns. If the same entry is changed at the site and elsewhere in your network while the site is disconnected, only the later change is kept.' }\n  };\n  var ORDER = ['connected', 'down', 'reconnected'];\n  var DWELL = 4800;\n  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;\n  var isStatic = /[?&]static\\b/.test(location.search);\n  var bar = fig.querySelector('.mdia-bar');\n  var buttons = fig.querySelectorAll('[data-mdia-state]');\n  var toggle = fig.querySelector('.mdia-toggle');\n  var live = fig.querySelector('.mdia-desc');\n  var nameEl = fig.querySelector('.mdia-name');\n  var textEl = fig.querySelector('.mdia-text');\n  var descs = fig.querySelectorAll('desc');\n  var current = 'connected', playing = false, onscreen = true, timer = null, i;\n\n  function motionOK() { return !isStatic && !(mq && mq.matches); }\n\n  function show(key) {\n    var s = STATES[key];\n    current = key;\n    fig.setAttribute('data-state', key);\n    for (i = 0; i < buttons.length; i++) {\n      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-mdia-state') === key));\n    }\n    nameEl.textContent = s.name;\n    textEl.textContent = s.text;\n    for (i = 0; i < descs.length; i++) descs[i].textContent = s.name + ' ' + s.text;\n  }\n\n  function schedule() {\n    clearTimeout(timer);\n    timer = null;\n    if (playing && onscreen && !document.hidden) {\n      timer = setTimeout(function () {\n        show(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);\n        schedule();\n      }, DWELL);\n    }\n  }\n\n  function setPlaying(p) {\n    playing = !!p && motionOK();\n    fig.classList.toggle('is-paused', !playing);\n    toggle.textContent = playing ? 'Pause animation' : 'Play animation';\n    // While it advances on its own, stay quiet; announce once the viewer is in control.\n    live.setAttribute('aria-live', playing ? 'off' : 'polite');\n    schedule();\n  }\n\n  function applyMotion() {\n    var ok = motionOK();\n    fig.classList.toggle('is-motion', ok);\n    toggle.hidden = !ok;\n    setPlaying(ok && playing);\n  }\n\n  for (i = 0; i < buttons.length; i++) {\n    buttons[i].addEventListener('click', function () {\n      setPlaying(false);\n      show(this.getAttribute('data-mdia-state'));\n    });\n  }\n  toggle.addEventListener('click', function () { setPlaying(!playing); });\n\n  if (mq) {\n    var onChange = function () { if (!motionOK()) playing = false; applyMotion(); };\n    if (mq.addEventListener) mq.addEventListener('change', onChange);\n    else if (mq.addListener) mq.addListener(onChange);\n  }\n  if ('IntersectionObserver' in window) {\n    new IntersectionObserver(function (entries) {\n      onscreen = entries[entries.length - 1].isIntersecting;\n      fig.classList.toggle('is-offscreen', !onscreen);\n      schedule();\n    }).observe(fig);\n  }\n  document.addEventListener('visibilitychange', schedule);\n\n  bar.hidden = false;\n  show('connected');\n  playing = motionOK();\n  applyMotion();\n})();"
        }
      />
    </InnerLayout>
  )
}
