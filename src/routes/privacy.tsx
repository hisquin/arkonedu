import { createFileRoute, Link } from "@tanstack/react-router";
import { container, Eyebrow } from "@/components/site/Blocks";

const title = "Privacy policy — Arkon School";
const description =
  "How Arkon School collects, uses and deletes the details you send through its enquiry forms.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <section className={`${container} max-w-3xl py-10 md:py-14`}>
      <Eyebrow>Privacy</Eyebrow>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Privacy policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 9 December 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl">Who we are</h2>
          <p className="mt-3 text-muted-foreground">
            Arkon School is a school by ArkonMade, based in Kigali, Rwanda. ArkonMade is the
            controller of the details described here.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">What we collect</h2>
          <p className="mt-3 text-muted-foreground">
            When you use an enquiry form, we collect your name, email address and the course or
            topic you choose. You may also give an organisation name and a message. We do not ask
            for payment details.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Why we use it</h2>
          <p className="mt-3 text-muted-foreground">
            We use your details to reply to your question and, when you register interest, to tell
            you when programme dates and applications are confirmed. We do not sell your details or
            use them for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Consent</h2>
          <p className="mt-3 text-muted-foreground">
            We rely on the consent you give when you tick the box on the form. You can withdraw it
            at any time by asking us to delete your enquiry.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">How long we keep it</h2>
          <p className="mt-3 text-muted-foreground">
            We keep enquiry details for up to 24 months after our last contact with you. We then
            delete them.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Who can see it</h2>
          <p className="mt-3 text-muted-foreground">
            Only the ArkonMade team can read enquiries. Our database and hosting providers process
            the data for us under their own security terms. The public website can add an enquiry
            but cannot read enquiries back.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Your rights</h2>
          <p className="mt-3 text-muted-foreground">
            You can ask for a copy of your details, ask us to correct them, or ask us to delete
            them. Use the{" "}
            <Link
              to="/contact"
              className="font-medium text-foreground underline underline-offset-4 hover:text-redline"
            >
              contact form
            </Link>{" "}
            and choose “General question”. We will reply by email.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Cookies</h2>
          <p className="mt-3 text-muted-foreground">
            We do not use advertising or analytics cookies. Our hosting provider may set a security
            cookie to block automated traffic. That cookie is necessary for the site to stay
            available.
          </p>
        </section>
      </div>
    </section>
  );
}
