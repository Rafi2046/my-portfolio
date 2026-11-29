import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ArrowUpRight, Panel } from "@/components/Section";
import { site } from "@/lib/content";

const UPDATED = "November 29, 2026";

const SUPPORT_EMAIL = "irrdevlabs.support@gmail.com";

const title = "Terms of Use — QuickBill";
const description =
  "Terms of Use for QuickBill: Invoice & Receipt, an offline-first invoice and receipt maker for Android by IRR Dev Labs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/quickbill/terms" },
  openGraph: { type: "article", url: "/quickbill/terms", title, description },
  twitter: { card: "summary", title, description },
};

const glance = [
  { label: "Your documents", value: "Stay yours, on your phone" },
  { label: "Free plan", value: "Ads and some limits" },
  { label: "QuickBill Pro", value: "Google Play subscription" },
];

const linkClass = "underline decoration-line-strong underline-offset-4 transition hover:decoration-ink";

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "license",
    title: "License",
    body: (
      <p>
        QuickBill is an app by IRR Dev Labs. You are granted a personal, non-exclusive, non-transferable license to use
        it on devices you own or control, for your own business or personal use.
      </p>
    ),
  },
  {
    id: "content",
    title: "Your documents",
    body: (
      <p>
        You own the invoices, estimates, receipts and other information you create. You are responsible for the
        details, prices, taxes and payment terms on the documents you create and send, and for having the right to use
        any logo, signature or client details you add.
      </p>
    ),
  },
  {
    id: "free",
    title: "Free version and ads",
    body: (
      <p>
        Creating, sharing and printing invoices and receipts is free. The free version shows ads and has some limits,
        for example on the number of saved clients and items, shopping lists and PDF templates, and free PDFs may carry
        a small “Made with QuickBill” line. Limits may change in future versions.
      </p>
    ),
  },
  {
    id: "pro",
    title: "QuickBill Pro",
    body: (
      <p>
        QuickBill Pro is an optional in-app subscription through Google Play, monthly or yearly, that removes ads and
        free-plan limits and unlocks all templates and colors. When Google Play offers a free trial, it becomes a paid
        plan unless you cancel before it ends. Subscriptions renew automatically unless cancelled in your Google Play
        account at least 24 hours before the end of the current billing or trial period. After cancelling, Pro stays on
        until the period you already paid for ends. Reinstall the app and tap{" "}
        <strong className="font-semibold">Restore purchases</strong> to restore your subscription. Payments and refunds
        are handled by Google Play under its terms and policies.
      </p>
    ),
  },
  {
    id: "backups",
    title: "Backups and data loss",
    body: (
      <p>
        Your data is stored only on your device. If you lose or reset your phone, uninstall the app or clear its data
        without a backup, your data cannot be recovered by the developer. Export backups regularly and keep them
        somewhere safe.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <p>
        You agree not to use QuickBill for unlawful activity, such as creating fraudulent invoices or receipts, to
        infringe others’ rights, or to attempt to reverse engineer the app except where allowed by law.
      </p>
    ),
  },
  {
    id: "offline",
    title: "Offline nature",
    body: (
      <p>
        Core features work offline. Ads and purchases need an internet connection. Sharing, printing and email use apps
        and services on your device, which remain under their own terms.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party services",
    body: (
      <p>
        Ads are provided by Google AdMob, purchases by Google Play, and analytics and crash reports by Google Firebase,
        under Google’s terms. PDFs use the Noto Sans and Noto Sans Bengali fonts (SIL Open Font License).
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    body: (
      <p>
        QuickBill is provided “as is” without warranties of any kind to the fullest extent permitted by law. It is not
        accounting, tax or legal advice, and there is no guarantee of uninterrupted or error-free operation.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the maximum extent permitted by law, the developer is not liable for indirect, incidental or consequential
        damages, or for loss of data stored only on your device.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    body: (
      <p>
        You may stop using the app at any time by uninstalling it. Uninstalling deletes the app’s data from your device.
        Cancel any subscription separately in Google Play.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        These terms may be updated. The “Last updated” date will change when they are. Continued use after updates
        means you accept the revised terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
          {SUPPORT_EMAIL}
        </a>
      </p>
    ),
  },
];

export default function QuickBillTermsPage() {
  return (
    <>
      <PageTransition>
        <main className="flex-1 pt-2 sm:pt-3">
          <Panel tone="light" labelledBy="terms-title" className="px-5 pb-10 pt-24 sm:px-10 sm:pb-14 sm:pt-28">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/work/quickbill"
                transitionTypes={["nav-back"]}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:bg-ink hover:text-panel"
              >
                <span aria-hidden>←</span> QuickBill
              </Link>
              <p className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-xs font-medium">
                <span aria-hidden className="h-2 w-2 rounded-full bg-live" />
                Updated {UPDATED}
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <div className="flex items-center gap-4">
                  <Image
                    src="/projects/quickbill-icon.png"
                    alt="QuickBill icon"
                    width={56}
                    height={56}
                    className="h-12 w-12 rounded-2xl border border-line sm:h-14 sm:w-14"
                  />
                  <p className="eyebrow text-muted">QuickBill · Legal</p>
                </div>
                <h1 id="terms-title" className="display mt-6 text-[19vw] sm:text-9xl">
                  Terms of Use
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  The simple rules for using QuickBill: Invoice &amp; Receipt and QuickBill Pro.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-6 border-t border-line-strong pt-6 lg:grid-cols-1 lg:border-0 lg:pt-0 lg:text-right">
                <div>
                  <dt className="eyebrow text-muted">Publisher</dt>
                  <dd className="mt-1.5 font-medium">IRR Dev Labs</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted">Platform</dt>
                  <dd className="mt-1.5 font-medium">Android</dd>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <dt className="eyebrow text-muted">See also</dt>
                  <dd className="mt-1.5 font-medium">
                    <Link href="/quickbill/privacy" className={linkClass}>
                      Privacy Policy
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            <ul className="mt-12 grid gap-3 sm:grid-cols-3">
              {glance.map((g, i) => (
                <li
                  key={g.label}
                  className={`rounded-[1.5rem] p-6 ${i === 0 ? "bg-inverse text-on-inverse" : "border border-line-strong"}`}
                >
                  <p className={`eyebrow ${i === 0 ? "text-on-inverse-muted" : "text-muted"}`}>{g.label}</p>
                  <p className="mt-3 text-xl font-semibold leading-snug">{g.value}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel tone="gray" className="mt-3 px-5 py-14 sm:px-10 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
              <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
                <p className="eyebrow text-muted">On this page</p>
                <ol className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="focus-ring group flex gap-3 py-0.5 text-muted transition hover:text-ink">
                        <span className="font-mono tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="max-w-3xl">
                {sections.map((s, i) => (
                  <section
                    key={s.id}
                    id={s.id}
                    aria-labelledby={`${s.id}-title`}
                    className="scroll-mt-28 border-t border-line-strong py-8 first:border-t-0 first:pt-0 sm:py-10"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="eyebrow tabular-nums text-muted">({String(i + 1).padStart(2, "0")})</span>
                      <h2 id={`${s.id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {s.title}
                      </h2>
                    </div>
                    <div className="mt-5 text-[1.05rem] leading-relaxed text-ink/80">{s.body}</div>
                  </section>
                ))}
              </div>
            </div>
          </Panel>

          <Panel tone="inverse" labelledBy="questions-title" className="mt-3 px-5 py-14 sm:px-10 sm:py-20">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow text-on-inverse-muted">Questions?</p>
                <h2 id="questions-title" className="display mt-4 text-[14vw] sm:text-8xl">
                  Get in touch
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-inverse-muted">
                  QuickBill is an independent app by IRR Dev Labs, built and maintained by {site.fullName}. Questions
                  about these terms get a personal reply.
                </p>
              </div>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("QuickBill terms")}`}
                className="focus-ring inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-on-inverse px-6 text-sm font-semibold text-inverse transition hover:opacity-85 lg:self-auto"
              >
                Email support <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Panel>
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}
