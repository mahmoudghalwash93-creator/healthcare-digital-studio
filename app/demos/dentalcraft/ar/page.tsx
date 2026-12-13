import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic } from "next/font/google";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

const display = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-ar-display",
});

const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-ar-body",
});

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

export const metadata: Metadata = {
  title: "دنتال كرافت — عيادة أسنان (نموذج تجريبي)",
  description:
    "نموذج لموقع عيادة أسنان من Healthcare Digital Studio: شرح لكل علاج، أسعار واضحة من غير كلمة «يبدأ من»، وأول زيارة مصممة تقلل القلق.",
  alternates: {
    canonical: "/demos/dentalcraft/ar/",
    languages: { en: "/demos/dentalcraft/", ar: "/demos/dentalcraft/ar/" },
  },
  openGraph: {
    title: "دنتال كرافت — عيادة أسنان (نموذج تجريبي)",
    description: "نموذج لموقع عيادة أسنان: شرح لكل علاج وأسعار واضحة قبل الحجز.",
    locale: "ar_EG",
    type: "website",
  },
  robots: { index: false, follow: true },
};

const treatments = [
  { name: "كشف وأشعة", time: "40 دقيقة", note: "رسم كامل للأسنان وصور وخطة مكتوبة" },
  { name: "تنظيف وتلميع", time: "45 دقيقة", note: "تنظيف بالموجات ووصايا للعناية اليومية" },
  { name: "حشو تجميلي", time: "60 دقيقة", note: "بلون السن، في زيارة واحدة" },
  { name: "علاج عصب", time: "90 دقيقة", note: "بأجهزة دوارة، غالبًا في زيارة واحدة" },
  { name: "تلبيسة أو فينير", time: "زيارتين", note: "سكان رقمي، من غير طبعات" },
  { name: "تقييم زرع", time: "60 دقيقة", note: "أشعة مقطعية وخطة على مراحل" },
];

const visitSteps = [
  { title: "قبل ما تيجي", body: "فورم دقيقتين على الموبايل: التاريخ المرضي وإيه اللي مضايقك. مفيش ورق في الاستقبال." },
  { title: "أول عشر دقايق", body: "بتقعد، بنسمع، وبعدين بنبص. مفيش أي حاجة بتتحفر قبل ما تشوف الخطة والسعر." },
  { title: "الخطة", body: "مكتوبة وبالتفصيل: إيه المستعجل، وإيه اللي يستنى، وكام كل مرحلة." },
];

export default function DentalCraftArDemo() {
  return (
    <div dir="rtl" lang="ar" className={`${display.variable} ${body.variable} min-h-screen bg-[#F4F8FB] text-[#12293A]`}>
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.lang="ar";document.documentElement.dir="rtl";',
        }}
      />
      <style>{`.ar-display{font-family:var(--font-ar-display),system-ui,sans-serif} .ar-body{font-family:var(--font-ar-body),system-ui,sans-serif}`}</style>

      <div className="ar-body bg-[#12293A] px-5 py-2 text-center text-[11px] tracking-wide text-[#F4F8FB]/70">
        مفهوم تجريبي من Healthcare Digital Studio · مش عيادة حقيقية
      </div>

      <header className="ar-body sticky top-0 z-40 border-b border-[#12293A]/10 bg-[#F4F8FB]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <span className="ar-display text-[16px] tracking-tight">
            دنتال<span className="text-[#2F6E96]">كرافت</span>
          </span>
          <nav className="hidden items-center gap-7 text-[12px] font-medium text-[#12293A]/60 sm:flex">
            <a href="#treatments" className="hover:text-[#12293A]">العلاجات والأسعار</a>
            <a href="#first-visit" className="hover:text-[#12293A]">أول زيارة</a>
            <a href="#book" className="hover:text-[#12293A]">الحجز</a>
          </nav>
          <div className="flex items-center gap-4 text-[#12293A]">
            <DemoLangSwitch enHref="/demos/dentalcraft/" arHref="/demos/dentalcraft/ar/" current="ar" />
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-md bg-[#2F6E96] px-4 py-2 text-[12px] font-medium text-white">
              احجز كشف
            </a>
          </div>
        </div>
      </header>

      <main className="ar-body">
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-16 md:pt-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2F6E96]/10 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-normal text-[#2F6E96]">
                أسعار واضحة
              </span>
              <h1 className="ar-display mt-6 text-[clamp(2.1rem,5.4vw,3.4rem)] leading-[1.3]">
                دنتال كرافت
                <br />
                <span className="text-[#2F6E96]">من غير تخمين.</span>
              </h1>
              <p className="mt-6 max-w-md text-[14.5px] leading-[1.95] text-[#12293A]/65">
                كل علاج بنشرحه قبل ما ننصح بيه، وبنحدد سعره قبل ما يتحجز. بتخرج من أول زيارة عارف بالظبط إيه المستعجل
                وإيه اللي يستنى.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-md bg-[#12293A] px-6 py-3 text-[13px] font-medium text-[#F4F8FB]">
                  احجز كشف
                </a>
                <a href="#treatments" className="rounded-md border border-[#12293A]/20 px-6 py-3 text-[13px]">
                  شوف الأسعار
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#12293A]/10 bg-white p-6 shadow-[0_30px_60px_-45px_rgba(18,41,58,0.6)]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-normal text-[#2F6E96]">أول زيارة</p>
                <span className="rounded bg-[#12293A]/[0.05] px-2 py-1 text-[10px] text-[#12293A]/60">40 دقيقة</span>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "كشف كامل وأشعة",
                  "خطة مكتوبة وبالتفصيل",
                  "السعر مؤكد قبل الحجز",
                  "مفيش أي علاج في أول زيارة إلا لو مستعجل",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] leading-relaxed text-[#12293A]/75">
                    <svg viewBox="0 0 16 16" className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2F6E96]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8.4l3 3L13 4.8" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#12293A]/10 pt-4">
                <p className="text-[11px] leading-relaxed text-[#12293A]/45">مفهوم تجريبي — الأسعار والمدد المعروضة للتوضيح بس.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="border-y border-[#12293A]/10 bg-white py-16">
          <div className="mx-auto max-w-5xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="ar-display text-[clamp(1.6rem,3.2vw,2.2rem)]">العلاجات والأسعار</h2>
              <p className="text-[11.5px] text-[#12293A]/45">كل بند بسعره الكامل، من غير «يبدأ من».</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-xl border border-[#12293A]/10">
              <table className="w-full border-collapse text-right">
                <thead>
                  <tr className="bg-[#F4F8FB] text-[10.5px] uppercase tracking-normal text-[#12293A]/50">
                    <th className="px-5 py-3 font-medium">العلاج</th>
                    <th className="px-5 py-3 font-medium">المدة</th>
                    <th className="hidden px-5 py-3 font-medium sm:table-cell">بيشمل إيه</th>
                  </tr>
                </thead>
                <tbody>
                  {treatments.map((treatment) => (
                    <tr key={treatment.name} className="border-t border-[#12293A]/[0.08]">
                      <td className="px-5 py-4 text-[14px]">{treatment.name}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-[12.5px] text-[#2F6E96]">{treatment.time}</td>
                      <td className="hidden px-5 py-4 text-[12.5px] leading-relaxed text-[#12293A]/60 sm:table-cell">{treatment.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="first-visit" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[10px] uppercase tracking-normal text-[#2F6E96]">أول زيارة</p>
              <h2 className="ar-display mt-4 text-[clamp(1.6rem,3.2vw,2.1rem)] leading-[1.35]">
                مفيش حاجة بتحصل
                <br />
                قبل ما توافق.
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {visitSteps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-[#12293A]/10 bg-white p-5">
                  <span className="ar-display text-[12px] text-[#2F6E96]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="ar-display mt-2 text-[1rem] leading-snug">{step.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.9] text-[#12293A]/60">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-[#12293A]/10 bg-[#EAF2F7] py-16">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-3">
            {[
              { label: "سكان رقمي", value: "من غير طبعات", note: "مسح داخل الفم والنتيجة على الشاشة في دقايق" },
              { label: "تيجان في نفس اليوم", value: "لما يناسب", note: "بتتعمل في العيادة لحالات مختارة" },
              { label: "مرضى قلقانين", value: "مواعيد أطول", note: "حجز مضاعف وإشارة إيقاف تحت إيدك" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/70 p-5">
                <p className="text-[10px] uppercase tracking-normal text-[#2F6E96]">{item.label}</p>
                <p className="ar-display mt-2 text-[1.1rem]">{item.value}</p>
                <p className="mt-2 text-[12.5px] leading-[1.9] text-[#12293A]/60">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="book" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-10 rounded-2xl bg-[#12293A] p-8 text-[#F4F8FB] md:grid-cols-[1.1fr_0.9fr] md:p-12">
            <div>
              <h2 className="ar-display text-[clamp(1.6rem,3.2vw,2.1rem)] leading-[1.3]">احجز كشف.</h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.95] text-[#F4F8FB]/70">
                الزرار بيفتح صفحة حجز حقيقية لعيادة تجريبية. الحجز بيتم على نظام جوي إن لإدارة العيادات، فالتجربة حقيقية
                حتى لو العيادة ديمو.
              </p>
              <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#2F6E96] px-6 py-3 text-[13px] font-medium text-white">
                احجز كشف
              </a>
            </div>
            <div className="rounded-xl border border-[#F4F8FB]/15 p-6">
              <p className="text-[10px] uppercase tracking-normal text-[#F4F8FB]/45">مفهوم تجريبي</p>
              <p className="mt-3 text-[12.5px] leading-[1.95] text-[#F4F8FB]/70">
                تصميم من Healthcare Digital Studio للتوضيح. مفيش عيادة حقيقية ولا طبيب ولا سعر ولا مواعيد حقيقية ورا
                الصفحة دي.
              </p>
              <a href="/" className="mt-5 inline-flex rounded-md border border-[#F4F8FB]/30 px-5 py-2.5 text-[12px] font-medium">
                رجوع للاستوديو
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ar-body border-t border-[#12293A]/10 pb-10 pt-8">
        <div className="mx-auto max-w-5xl px-5 text-[11px] leading-relaxed text-[#12293A]/45">
          دنتال كرافت مفهوم تجريبي من Healthcare Digital Studio. مفيش تقييمات ولا نتايج سريرية مزعومة. زرار الحجز
          بيفتح صفحة حجز حقيقية لعيادة تجريبية، والحجز بيتم على نظام جوي إن.
        </div>
      </footer>
    </div>
  );
}
