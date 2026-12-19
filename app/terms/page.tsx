import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/LegalDocument";
import { CONCRETE_APP_URL } from "@/lib/app-url";
import { SITE } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of service",
  description:
    "The terms for using Concrete's website, web app, and desktop preview, including your notes, AI quizzes, and optional MCP access.",
  path: "/terms",
});

const UPDATED = "December 19, 2026";

export default function TermsPage() {
  const mail = `mailto:${SITE.supportEmail}`;
  return (
    <LegalDocument
      kicker="Terms"
      title="Terms of service"
      updated={UPDATED}
      lede={
        <p className="lede">
          These terms are an agreement between you and Daniel Graviet (&quot;Concrete&quot;) for the website, the web
          app, and the desktop preview. By using Concrete, you agree to these terms and to the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      }
      sections={[
        {
          title: "The service",
          body: (
            <>
              <p className="body">
                Concrete is a Markdown note-taking app with quizzes and spaced repetition. The supported product is the
                web app at <a href={CONCRETE_APP_URL}>{CONCRETE_APP_URL.replace("https://", "")}</a>. The site at{" "}
                {SITE.url.replace("https://www.", "")} describes it. A Mac desktop build is offered only as an older,
                unsigned preview, and it is not the version to start with.
              </p>
              <p className="body">
                We may add, change, or remove features, including the desktop preview and MCP access. The web app is
                the current way to use Concrete.
              </p>
            </>
          ),
        },
        {
          title: "Who may use Concrete",
          body: (
            <p className="body">
              You may use Concrete if you are at least 13. If you are under 18, you may use it only with a parent or
              guardian&apos;s permission. You are responsible for activity on your account.
            </p>
          ),
        },
        {
          title: "Accounts",
          body: (
            <p className="body">
              The web app signs you in with Firebase Authentication. Keep control of the email address you use. Give us
              accurate account information, and do not impersonate someone else. Email{" "}
              <a href={mail}>{SITE.supportEmail}</a> if you believe someone else is using your account.
            </p>
          ),
        },
        {
          title: "Your content",
          body: (
            <>
              <p className="body">
                You keep ownership of the notes, files, and other material you submit. You grant Concrete a limited
                license to host, store, reproduce, display, and process that material only to provide the service you
                ask for. That includes saving it to your account, generating quizzes and flashcards, and, if you enable
                it, serving it through MCP to a client you connect.
              </p>
              <p className="body">
                The license ends when the material is deleted from the hosted service, except for short-lived backups
                and copies already delivered to a tool you connected. You are responsible for having the rights needed
                to store and process what you submit.
              </p>
            </>
          ),
        },
        {
          title: "Acceptable use",
          body: (
            <>
              <p className="body">You will not:</p>
              <ul>
                <li>Break the law, or infringe someone&apos;s copyright, privacy, or other rights.</li>
                <li>Submit material you do not have permission to use.</li>
                <li>
                  Probe, disrupt, or overload the service, or attempt to access another person&apos;s account or data
                  without permission.
                </li>
                <li>Bypass limits, or resell or redistribute access to the hosted service.</li>
                <li>Use quiz generation or MCP access to send someone else&apos;s private data without permission.</li>
                <li>Use the service to develop or distribute malware.</li>
                <li>Present generated output as official material from your school or from Concrete.</li>
              </ul>
              <p className="body">
                You are responsible for following your school or workplace rules when you use quizzes and answers.
                Concrete is a study tool. It is not a way to cheat on a closed exam.
              </p>
            </>
          ),
        },
        {
          title: "AI output",
          body: (
            <p className="body">
              Quizzes, explanations, and other generated text can be incomplete or wrong. They are study aids, not
              professional, medical, legal, or academic advice, and not a promise about a grade. Check them against
              your course material. Quiz generation for the web app runs on Cloudflare Workers, as described in the{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          ),
        },
        {
          title: "Optional MCP access",
          body: (
            <p className="body">
              MCP access is optional. If you enable it, a client you connect may read or change vault data within the
              access you grant. You are responsible for those clients and for what they do with your notes. We may
              limit, suspend, or withdraw API access if it is abused, if it puts the service at risk, or as the product
              changes.
            </p>
          ),
        },
        {
          title: "Desktop preview",
          body: (
            <>
              <p className="body">
                The Mac download is a preview. It can lag the web app, and the current build is unsigned. macOS may
                refuse to open it until you override a security warning. Use the web app for current features and to
                avoid that warning.
              </p>
              <p className="body">
                The preview is a convenience, not the supported product. You are responsible for backups of local
                files. We may stop offering desktop builds.
              </p>
            </>
          ),
        },
        {
          title: "Open source and our rights",
          body: (
            <>
              <p className="body">
                Some Concrete source is public at{" "}
                <a href={SITE.github} target="_blank" rel="noreferrer">
                  {SITE.github.replace("https://", "")}
                </a>{" "}
                under the license in that repository. That license governs the source code. These terms govern your use
                of the hosted website, the web app, and the downloads offered from this site.
              </p>
              <p className="body">
                The Concrete name, logo, site, and hosted service belong to Daniel Graviet or his licensors. These
                terms do not transfer that ownership. Do not use the Concrete brand in a way that implies a different
                product is ours.
              </p>
              <p className="body">
                If you send feedback, bug reports, or ideas, we may use them to improve Concrete without obligation to
                you.
              </p>
            </>
          ),
        },
        {
          title: "Stopping or ending access",
          body: (
            <p className="body">
              You may stop using Concrete at any time. To delete a hosted account, email{" "}
              <a href={mail}>{SITE.supportEmail}</a>. We may suspend or close access if you break these terms, if we
              need to follow the law, or if we discontinue the service. Terms that should survive by their nature,
              including ownership, licenses for material already processed, disclaimers, and liability limits, stay in
              effect.
            </p>
          ),
        },
        {
          title: "Disclaimers",
          body: (
            <p className="body">
              Concrete is provided &quot;as is&quot; and &quot;as available.&quot; To the fullest extent the law allows,
              we disclaim warranties of merchantability, fitness for a particular purpose, and non-infringement. We do
              not warrant that the service will be uninterrupted, that generated quizzes will be accurate, that the
              unsigned desktop preview will open on your Mac, or that files will never be lost. Keep your own copies of
              anything you cannot afford to lose. Some places do not allow certain disclaimers. There, they apply only
              as far as the law allows.
            </p>
          ),
        },
        {
          title: "Limitation of liability",
          body: (
            <p className="body">
              To the fullest extent the law allows, Daniel Graviet and Concrete are not liable for indirect,
              incidental, special, consequential, exemplary, or punitive damages, or for lost profits, lost notes, or
              lost grades, even if advised of the possibility. Our total liability for a claim related to the service
              is limited to the amount you paid us for Concrete in the three months before the claim, or twenty US
              dollars if you paid nothing. Some places do not allow these limits. There, they apply only as far as the
              law allows. These terms do not limit liability that cannot legally be limited, including liability for
              fraud or for death or personal injury caused by negligence where the law forbids that limit.
            </p>
          ),
        },
        {
          title: "Other terms",
          body: (
            <>
              <p className="body">
                These terms are the entire agreement between you and Daniel Graviet about the hosted Concrete services
                and the downloads we offer here. If a court holds one provision unenforceable, the rest stays in
                effect. If we do not enforce a provision once, that is not a waiver.
              </p>
              <p className="body">
                The laws that apply to Daniel Graviet govern these terms, excluding conflict-of-law rules, except where
                the law where you live requires something else. If you have a dispute, email{" "}
                <a href={mail}>{SITE.supportEmail}</a> first so we can try to resolve it informally.
              </p>
              <p className="body">
                We may update these terms by posting a new version on this page and changing the date above. If you
                keep using Concrete after an update, you accept the new terms. If you do not agree, stop using the
                service and ask us to delete your account.
              </p>
            </>
          ),
        },
        {
          title: "Contact",
          body: (
            <>
              <p className="body">
                Daniel Graviet
                <br />
                <a href={mail}>{SITE.supportEmail}</a>
              </p>
              <p className="body">
                Read the <Link href="/privacy">Privacy Policy</Link> for how we handle account data and notes.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
