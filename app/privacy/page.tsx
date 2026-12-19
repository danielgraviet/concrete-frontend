import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/LegalDocument";
import { SITE } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Concrete handles your account, notes, quizzes, and optional API access on the web app and desktop preview.",
  path: "/privacy",
});

const UPDATED = "December 19, 2026";

export default function PrivacyPage() {
  const mail = `mailto:${SITE.supportEmail}`;
  return (
    <LegalDocument
      kicker="Privacy"
      title="Privacy policy"
      updated={UPDATED}
      lede={
        <p className="lede">
          This policy describes how Concrete handles personal information when you use the website, the web app, or the
          desktop preview. Concrete is a Markdown note-taking and study app made by Daniel Graviet. Questions:{" "}
          <a href={mail}>{SITE.supportEmail}</a>.
        </p>
      }
      sections={[
        {
          title: "Who we are",
          body: (
              <p className="body">
                Concrete is operated by Daniel Graviet. You keep Markdown notes, then practice with quizzes and spaced
                repetition. The web app at app.useconcrete.app is the current product.
              </p>
          ),
        },
        {
          title: "What this covers",
          body: (
            <>
              <p className="body">This policy covers the Concrete services we operate today:</p>
              <ul>
                <li>The website at useconcrete.app, hosted on Vercel.</li>
                <li>The web app at app.useconcrete.app, where you sign in, store notes, and study.</li>
                <li>The optional Mac desktop preview, which keeps notes as files on your computer.</li>
                <li>
                  Optional access through the Model Context Protocol (MCP), when you choose to connect a tool.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Information we collect",
          body: (
            <>
              <p className="body">
                <b>Account.</b> The web app signs you in with Firebase Authentication. We receive the email address you
                use and the account identifiers Firebase stores for that login.
              </p>
              <p className="body">
                <b>Notes and study data.</b> Notes, folders, quizzes, flashcards, and progress you save in the web app
                are stored in Cloud Firestore and tied to your account. That material is whatever you choose to put
                there.
              </p>
              <p className="body">
                <b>Support.</b> If you email us, we keep the message, your address, and our reply so we can help you.
              </p>
              <p className="body">
                <b>Technical data.</b> The website and web app are hosted on Vercel. The host may record standard
                request logs, such as IP address, browser type, and the page or request path, to deliver and protect
                the service. This marketing site does not use advertising cookies or a third-party analytics product.
                The web app keeps a sign-in session in your browser through Firebase so you can stay signed in.
              </p>
            </>
          ),
        },
        {
          title: "How we use it",
          body: (
            <>
              <p className="body">We use this information to run Concrete:</p>
              <ul>
                <li>Create and protect your account.</li>
                <li>Store your notes and show quizzes, flashcards, and progress.</li>
                <li>Generate quizzes and related study help when you ask for them.</li>
                <li>Provide MCP access to a tool you connect.</li>
                <li>Answer support requests and keep the service reliable.</li>
              </ul>
              <p className="body">
                We do not sell your personal information, and we do not share it for advertising.
              </p>
            </>
          ),
        },
        {
          title: "AI quiz generation",
          body: (
            <>
              <p className="body">
                When you generate a quiz or ask for similar study help, the notes, prompts, and settings needed for
                that request are sent to a Cloudflare Worker. The worker produces the result and may pass that text to
                a model provider to do so. A quiz you keep is saved with your account in Firestore.
              </p>
              <p className="body">
                Send only material you are allowed to share with a hosted service. Do not put passwords, payment
                numbers, or other secrets in notes you plan to run through quiz generation. Generated quizzes can be
                wrong or incomplete. They are a study aid, not a source of truth for your course.
              </p>
            </>
          ),
        },
        {
          title: "Optional MCP access",
          body: (
            <p className="body">
              Concrete can offer optional access over the Model Context Protocol so a tool you connect can work with
              your notes. That access runs on Cloudflare Workers. A connected client can read or change vault data
              within the access you grant. You choose which clients to connect. Email{" "}
              <a href={mail}>{SITE.supportEmail}</a> if you need help disconnecting one.
            </p>
          ),
        },
        {
          title: "Desktop preview",
          body: (
            <p className="body">
              The Mac download is an older preview. It keeps notes as files on your computer. This website does not
              upload that local copy. Those files stay on your machine unless you add them to the web app yourself. The
              current Mac build is unsigned, so macOS may warn you before it opens. We recommend the web app, which has
              the newer features.
            </p>
          ),
        },
        {
          title: "Providers that process data",
          body: (
            <>
              <p className="body">These providers process information so Concrete can function:</p>
              <ul>
                <li>Google Firebase Authentication, for sign-in.</li>
                <li>Google Cloud Firestore, for notes and study data stored in the web app.</li>
                <li>Cloudflare Workers, for AI quiz generation and optional MCP API access.</li>
                <li>Vercel, for hosting the website and the web app.</li>
              </ul>
              <p className="body">
                They process that information to provide the service. Each provider has its own privacy policy. We do
                not authorize them to use your notes for their own advertising.
              </p>
            </>
          ),
        },
        {
          title: "Retention and your requests",
          body: (
            <>
              <p className="body">
                We keep account data and the notes stored in the web app until you delete them or ask us to delete the
                account. Email <a href={mail}>{SITE.supportEmail}</a> to request access, a correction, a copy, or
                deletion. We may keep limited records when the law requires it, and short-lived backups until they
                expire. Host and security logs are kept for a limited time by the provider that stores them.
              </p>
              <p className="body">
                Depending on where you live, you may have rights to access, correct, delete, or export personal
                information, or to object to certain uses. Use the same email. We may need to confirm that you control
                the account before we act.
              </p>
            </>
          ),
        },
        {
          title: "Children",
          body: (
            <p className="body">
              Concrete is not directed at children under 13, and we do not knowingly collect personal information from
              them. If you believe a child under 13 has given us personal information, email{" "}
              <a href={mail}>{SITE.supportEmail}</a> and we will delete it.
            </p>
          ),
        },
        {
          title: "Security and international transfers",
          body: (
            <>
              <p className="body">
                Sign-in is handled by Firebase Authentication, and web app data is stored in Firestore under your
                account. No storage or transmission method is perfectly secure. Use an email account you control, and
                do not forward sign-in links.
              </p>
              <p className="body">
                Firebase, Cloudflare, and Vercel may process information in the United States and in other countries
                where they operate. If you use Concrete from somewhere else, your information is transferred to those
                locations so we can provide the service.
              </p>
            </>
          ),
        },
        {
          title: "Changes and contact",
          body: (
            <>
              <p className="body">
                We will post changes on this page and update the date above. If a change materially affects how we
                handle your notes or account, we will take a reasonable step to tell you, such as a notice in the app
                or an email to the address on the account.
              </p>
              <p className="body">
                Daniel Graviet
                <br />
                <a href={mail}>{SITE.supportEmail}</a>
              </p>
              <p className="body">
                The rules for using Concrete are in the <Link href="/terms">Terms of Service</Link>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
