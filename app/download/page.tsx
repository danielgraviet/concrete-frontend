import type { Metadata } from "next";
import Link from "next/link";
import { BringYourOwnAI } from "@/components/BringYourOwnAI";
import { Icon } from "@/components/Icon";
import { CONCRETE_APP_URL } from "@/lib/app-url";
import { SITE } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Download",
  description:
    "Use Concrete in the browser. A Mac desktop preview is available, and the web app has the latest features.",
  path: "/download",
});

const STEPS = [
  {
    title: "Download the preview",
    note: "Use the preview button above only if you need the older Mac build. The .dmg lands in your Downloads folder.",
  },
  { title: "Install", note: "Open the .dmg and drag Concrete into Applications." },
  {
    title: "Expect a warning",
    note: "macOS will warn you, because this preview is unsigned. The web app skips that warning and has the latest features. To open the preview anyway, right-click the app, choose Open, then confirm.",
  },
];

const FIRST_QUIZ = [
  {
    title: "Connect a model",
    body: "Open Settings › Tutor AI. Pick Claude Code or Codex to use the subscription you already pay for, or paste an OpenRouter key.",
  },
  {
    title: "Add your material",
    body: "Put lecture notes or PDFs in your vault at ~/Documents/Concrete. One folder per course works well.",
  },
  {
    title: "Generate a quiz",
    body: "Open a note and use the quiz controls. Add more notes, or a PDF page range, as sources.",
  },
];

const TROUBLE = [
  {
    q: "“Concrete can’t be opened because it is from an unidentified developer”",
    a: "That warning is expected. This Mac build is an unsigned preview. Use the web app for the latest features and to skip the warning. If you still want the preview, right-click (or Control-click) the app in Applications and choose Open, then confirm in the dialog. You only need to do this once.",
  },
  {
    q: "The app won’t open at all",
    a: "Make sure you dragged Concrete into Applications before opening it, not running it straight from the mounted .dmg. If you want the current product, open the web app instead.",
  },
];

export default function DownloadPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="wrap grid">
          <p className={`label ${styles.kicker}`}>Web app</p>
          <h1 className={`display ${styles.title}`}>Use the web app.</h1>
          <p className={`lede ${styles.lede}`}>
            The web app is the current Concrete. Add your notes and make a quiz in the browser. Nothing to install, and
            no macOS security warning.
          </p>
          <div className={styles.downloadBox}>
            <div className="btn-row">
              <a href={CONCRETE_APP_URL} className="btn btn--solid">
                Open the web app <span className="arrow"><Icon name="arrow" /></span>
              </a>
            </div>
            <p className="label">{CONCRETE_APP_URL.replace("https://", "")}</p>
          </div>
        </div>
      </section>

      <section className="section section--chrome">
        <div className="wrap grid">
          <div className={styles.side}>
            <p className="label">Desktop preview · v{SITE.version}</p>
            <h2 className="h2">An older Mac build.</h2>
          </div>
          <div className={styles.side2}>
            <p className="lede">
              The desktop download is a preview, and it is behind the web app. The Mac build is unsigned, so macOS will
              warn you before it opens. For the latest features, use the web app.
            </p>
            <div className="btn-row">
              <a href={SITE.dmgUrl} className="btn btn--line">
                Download preview <span className="arrow"><Icon name="arrow" /></span>
              </a>
            </div>
            <p className="label">Mac · Apple Silicon · Unsigned</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title} className={`grid ${styles.step}`}>
                <span className={styles.num}>{i + 1}</span>
                <div className={styles.stepText}>
                  <h2 className="h3">{s.title}</h2>
                  <p className="body">{s.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap grid">
          <div className={styles.side}>
            <p className="label">Open source</p>
            <h2 className="h2">Concrete&apos;s source is public. Help build it.</h2>
          </div>
          <div className={styles.side2}>
            <p className="lede">
              Concrete is built by {SITE.stats.contributors} contributors who review each other&apos;s code. Pick an open
              problem, from cloud sync to LLM-as-judge grading, and ship something you can point to.
            </p>
            <div className="btn-row">
              <Link href="/contribute" className="btn btn--solid">
                Start contributing <span className="arrow"><Icon name="arrow" /></span>
              </Link>
              <a href={SITE.github} className="btn btn--line" target="_blank" rel="noreferrer">
                Star on GitHub <span className="arrow"><Icon name="external" /></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={`grid ${styles.firstHead}`}>
            <div className={styles.side}>
              <p className="label">On the preview</p>
              <h2 className="h2">Your first quiz.</h2>
            </div>
            <p className={`lede ${styles.side2}`}>
              These steps are for the desktop preview. On the web app, sign in and start from your notes instead.
            </p>
          </div>
          <ol className={styles.first}>
            {FIRST_QUIZ.map((s, i) => (
              <li key={s.title}>
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid">
          <div className={styles.side}>
            <p className="label">Troubleshooting</p>
            <h2 className="h2">If the preview doesn&apos;t open.</h2>
          </div>
          <div className={styles.faq}>
            <p className="body">
              These warnings apply to the unsigned Mac preview. The web app does not show them.{" "}
              <a href={CONCRETE_APP_URL}>Open the web app</a>.
            </p>
            {TROUBLE.map((t) => (
              <details key={t.q} className={styles.item}>
                <summary>
                  <span className="mono">{t.q}</span>
                  <span className={styles.plus} aria-hidden="true" />
                </summary>
                <p className="body">{t.a}</p>
              </details>
            ))}
            <p className={`body ${styles.more}`}>
              Still stuck?{" "}
              <a href={SITE.issues} target="_blank" rel="noreferrer">
                Open an issue on GitHub <Icon name="external" />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid">
          <div className={styles.side}>
            <p className="label">Desktop preview</p>
            <h2 className="h2">AI on the Mac build.</h2>
          </div>
          <p className={`lede ${styles.side2}`}>
            The preview can use a Claude, ChatGPT, or OpenRouter login on your computer. On the web app, quiz
            generation runs through Concrete instead. Use the web app if you want the current flow.
          </p>
        </div>
      </section>

      <BringYourOwnAI label="Desktop preview" />
    </>
  );
}
