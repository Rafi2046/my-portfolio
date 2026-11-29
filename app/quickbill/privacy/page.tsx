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

const title = "Privacy Policy — QuickBill";
const description =
  "Privacy Policy for QuickBill: Invoice & Receipt, an offline-first invoice and receipt maker for Android by IRR Dev Labs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/quickbill/privacy" },
  openGraph: { type: "article", url: "/quickbill/privacy", title, description },
  twitter: { card: "summary", title, description },
};

const glance = [
  { label: "Your business data", value: "Never leaves your phone" },
  { label: "Account", value: "None required" },
  { label: "Ads", value: "Free plan only, via AdMob" },
];

const linkClass = "underline decoration-line-strong underline-offset-4 transition hover:decoration-ink";

function Ext({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-all`}>
      {href}
    </a>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        QuickBill lets you create invoices, estimates and payment receipts and share them as PDF. It works offline.
        Everything you enter is stored only on your device. There is no QuickBill account and no QuickBill server, so
        the developer never receives your business data, your clients or your documents.
      </p>
    ),
  },
  {
    id: "on-device",
    title: "Information stored on your device",
    body: (
      <List
        items={[
          "Your business profile: name, address, phone, email, website, tax/VAT/BIN number, payment instructions, default notes and terms",
          "Your logo and signature images",
          "Clients, saved items (products and services) and shopping lists",
          "Invoices, estimates, receipts and the payments you record",
          "App settings (language, theme, currency, number format, invoice numbering, PDF template choices)",
          "QuickBill Pro status and simple counters used for ad frequency limits",
        ]}
      />
    ),
  },
  {
    id: "backups",
    title: "Backups",
    body: (
      <p>
        When you export a backup, QuickBill creates a single file on your device and opens the Android share sheet.
        You choose where it goes (for example Google Drive, email or your files). The developer never receives it.
        Restoring reads a backup file you pick and replaces the data on this device after you confirm.
      </p>
    ),
  },
  {
    id: "advertising",
    title: "Advertising (Google AdMob)",
    body: (
      <>
        <p>
          The free version of QuickBill shows ads provided by Google AdMob. To serve, measure and personalize ads and to
          prevent fraud, Google may collect and process information such as your device’s advertising ID and other
          device identifiers, IP address (and approximate location derived from it), and app interaction and
          diagnostic data.
        </p>
        <List
          items={[
            "Ads never receive your invoices, clients, amounts, business profile or any other content you enter.",
            <>
              Where the law requires it (for example in the EEA, UK and Switzerland), consent is requested through
              Google’s consent form before ads are requested. You can change your choice at any time in{" "}
              <strong className="font-semibold">Settings → Ad Privacy Settings</strong>.
            </>,
            <>
              You can reset your advertising ID or opt out of personalized ads in your Android settings (
              <strong className="font-semibold">Google → Ads</strong>).
            </>,
            "QuickBill Pro users do not see ads, and no ads are requested for them.",
          ]}
        />
        <p className="mt-4">
          Learn how Google uses data: <Ext href="https://policies.google.com/technologies/partner-sites" />
        </p>
      </>
    ),
  },
  {
    id: "purchases",
    title: "Purchases (Google Play)",
    body: (
      <p>
        QuickBill Pro is sold as a subscription through Google Play (monthly or yearly, which may include a free trial).
        Payment is handled entirely by Google; the developer never receives your card or payment details. The app
        receives a purchase confirmation from Google Play to unlock Pro and stores your Pro status on your device.
        Google’s privacy policy applies to the payment: <Ext href="https://policies.google.com/privacy" />
      </p>
    ),
  },
  {
    id: "analytics",
    title: "Analytics and crash reports (Firebase)",
    body: (
      <>
        <p>
          To understand how the app is used and to fix crashes, QuickBill uses Google Firebase Analytics and Firebase
          Crashlytics. These collect app activity events (for example that an invoice was created, a PDF was exported
          and which template was used, a payment or receipt was recorded, a backup was exported, the paywall was
          viewed, or Pro was purchased), crash logs, and device information and identifiers used by Google’s services
          (such as an app instance ID, device model and Android version).
        </p>
        <List
          items={[
            "Events and crash reports never include names, amounts, client details, phone numbers, emails, addresses, invoice contents or images.",
            "Crash reports are collected in release builds only.",
            "Data is processed by Google under its terms. Your personal data is never sold, and analytics is not used to identify you as a person.",
          ]}
        />
        <p className="mt-4">
          Learn more: <Ext href="https://firebase.google.com/support/privacy" />
        </p>
      </>
    ),
  },
  {
    id: "internet",
    title: "Internet use",
    body: (
      <p>
        Creating invoices, receipts and PDFs works without an internet connection. The app uses the internet only to
        load ads and the consent form, to buy or restore QuickBill Pro through Google Play, and to send analytics and
        crash reports as described above.
      </p>
    ),
  },
  {
    id: "permissions",
    title: "Permissions and device features",
    body: (
      <dl className="mt-1 divide-y divide-line-strong border-y border-line-strong">
        {[
          ["Photos", "Picking a logo image. Only the image you choose is used, and it is stored inside the app."],
          [
            "Contacts picker",
            "When you add a client from your contacts, Android’s contact picker opens and only the name and phone number of the one contact you choose are read. QuickBill does not request access to your whole address book.",
          ],
          ["Files", "Choosing a backup file to restore, and saving PDFs where you choose."],
          ["Internet & advertising ID", "Google AdMob, Google Play and Firebase as described above."],
        ].map(([name, use]) => (
          <div key={name} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <dt className="font-semibold text-ink">{name}</dt>
            <dd>{use}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "sharing",
    title: "Sharing",
    body: (
      <p>
        Invoices, estimates and receipts leave the app only when you share, print or save them, through the Android
        share sheet, print service or file picker that you open. Whoever you send them to receives what is on the PDF.
      </p>
    ),
  },
  {
    id: "not-collected",
    title: "Information not collected",
    body: (
      <List
        items={[
          "You are never required to create an account",
          "Your business data, clients and documents are never uploaded to any server",
          "Your personal data is never sold",
          "There is no developer-run backend that receives your content",
        ]}
      />
    ),
  },
  {
    id: "deletion",
    title: "Deleting your data",
    body: (
      <p>
        You can delete any invoice, estimate, receipt, client or item inside the app. Clearing the app’s data or
        uninstalling QuickBill removes everything stored on the device. Backup files you exported stay wherever you
        saved them until you delete them. Because the developer holds no copy of your data, there is nothing to delete
        on our side; for data processed by Google (ads, analytics, crash reports) see Google’s policies above.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        Your data is kept in the app’s private storage on your device, protected by Android. Keep your phone locked and
        store backup files somewhere safe, since they contain your business data.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children’s privacy",
    body: (
      <p>
        QuickBill is a business tool and is not directed at children under 13. Its ads are not designed for children.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        This policy may be updated. The “Last updated” date will change when it is, and the in-app policy will show
        the new version. Continued use after updates means you accept the revised policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        QuickBill is published by IRR Dev Labs. Questions about privacy:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
          {SUPPORT_EMAIL}
        </a>
      </p>
    ),
  },
];

export default function QuickBillPrivacyPage() {
  return (
    <>
      <PageTransition>
        <main className="flex-1 pt-2 sm:pt-3">
          <Panel tone="light" labelledBy="policy-title" className="px-5 pb-10 pt-24 sm:px-10 sm:pb-14 sm:pt-28">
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
                <h1 id="policy-title" className="display mt-6 text-[19vw] sm:text-9xl">
                  Privacy Policy
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  QuickBill: Invoice &amp; Receipt is an offline-first invoice and receipt maker. This policy explains
                  what information the app handles, and how.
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
                <div>
                  <dt className="eyebrow text-muted">See also</dt>
                  <dd className="mt-1.5 font-medium">
                    <Link href="/quickbill/terms" className={linkClass}>
                      Terms of Use
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted">Support</dt>
                  <dd className="mt-1.5 font-medium">
                    <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                      {SUPPORT_EMAIL}
                    </a>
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
                  QuickBill is an independent app by IRR Dev Labs, built and maintained by {site.fullName}. Privacy
                  questions get a personal reply.
                </p>
              </div>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("QuickBill privacy")}`}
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
