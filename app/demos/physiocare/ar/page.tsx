import type { Metadata } from "next";
import { Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

const display = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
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
  title: "فيزيوكير — عيادة علاج طبيعي (نموذج تجريبي)",
  description:
    "نموذج لموقع عيادة علاج طبيعي من Healthcare Digital Studio: مسارات علاج واضحة، حجز بيبدأ من التقييم، وتصميم هادي بيحط الحركة في الأول.",
  alternates: {
    canonical: "/demos/physiocare/ar/",
    languages: { en: "/demos/physiocare/", ar: "/demos/physiocare/ar/" },
  },
  openGraph: {
    title: "فيزيوكير — عيادة علاج طبيعي (نموذج تجريبي)",
    description:
      "نموذج لموقع عيادة علاج طبيعي: مسارات علاج واضحة وحجز بيبدأ من التقييم.",
    locale: "ar_EG",
    type: "website",
  },
  robots: { index: false, follow: true },
};

const treatments = [
  {
    name: "ألم الظهر والرقبة",
    body: "برنامج منظم للألم المستمر، بيبدأ من إزاي بتتحرك فعلاً مش من مكان الوجع بس.",
    detail: "٦–٨ جلسات",
  },
  {
    name: "تأهيل بعد الجراحة",
    body: "تحميل تدريجي بعد جراحات العظام، متظبط على بروتوكول الجراح ومراجعة كل أسبوعين.",
    detail: "٨–١٦ جلسة",
  },
  {
    name: "إصابات الرياضة",
    body: "اختبار رجوع للرياضة قبل ما ترجع للتمرين، عشان الشد البسيط مايبقاش إصابة بتنهي الموسم.",
    detail: "٤–١٠ جلسات",
  },
  {
    name: "قعدة المكتب",
    body: "للكتف والرسغ وأسفل الظهر اللي جايين من تسع ساعات قدام شاشة. مراجعة وضعية المكتب ضمن الخطة.",
    detail: "٣–٥ جلسات",
  },
];

const steps = [
  { title: "تقييم", body: "جلسة ٤٥ دقيقة: التاريخ المرضي، فحص الحركة، وشرح واضح للي لقيناه." },
  { title: "علاج", body: "شغل باليدين مع برنامج تعمله في البيت، وبيتعدّل في كل زيارة." },
  { title: "استمرارية", body: "خطة قصيرة تحافظ على النتيجة، ومتابعة بعد ستة أسابيع من الخروج." },
];

const team = [
  { name: "نادية فاروق", role: "أخصائية العلاج الطبيعي الرئيسية", focus: "العمود الفقري والتأهيل بعد الجراحة" },
  { name: "عمر سليم", role: "أخصائي علاج طبيعي رياضي", focus: "الركبة والكاحل واختبار الرجوع للملاعب" },
];

export default function PhysioCareArDemo() {
  return (
    <div dir="rtl" lang="ar" className={`${display.variable} ${body.variable} min-h-screen bg-[#F3F1EA] text-[#1F3529]`}>
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.lang="ar";document.documentElement.dir="rtl";',
        }}
      />
      <style>{`:root{--ar-display:var(--font-ar-display);--ar-body:var(--font-ar-body)} .ar-display{font-family:var(--font-ar-display),serif} .ar-body{font-family:var(--font-ar-body),system-ui,sans-serif}`}</style>

      <div className="ar-body bg-[#1F3529] px-5 py-2 text-center text-[11px] tracking-wide text-[#F3F1EA]/70">
        مفهوم تجريبي من Healthcare Digital Studio · مش عيادة حقيقية
      </div>

      <header className="ar-body sticky top-0 z-40 border-b border-[#1F3529]/10 bg-[#F3F1EA]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <a href="/demos/physiocare/ar/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5C8A6A]">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#F3F1EA]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 15c3 0 4-6 8-6s4 6 8 6" />
              </svg>
            </span>
            <span className="ar-display text-[17px] tracking-tight">فيزيوكير</span>
          </a>
          <nav className="hidden items-center gap-7 text-[12.5px] text-[#1F3529]/70 sm:flex">
            <a href="#treatments" className="hover:text-[#1F3529]">العلاجات</a>
            <a href="#approach" className="hover:text-[#1F3529]">الطريقة</a>
            <a href="#team" className="hover:text-[#1F3529]">الفريق</a>
          </nav>
          <div className="flex items-center gap-4 text-[#1F3529]">
            <DemoLangSwitch enHref="/demos/physiocare/" arHref="/demos/physiocare/ar/" current="ar" />
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-full bg-[#1F3529] px-4 py-2 text-[12px] text-[#F3F1EA]">
              احجز تقييم
            </a>
          </div>
        </div>
      </header>

      <main className="ar-body">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
            <div>
              <p className="text-[11px] uppercase tracking-normal text-[#5C8A6A]">علاج طبيعي · المعادي، القاهرة</p>
              <h1 className="ar-display mt-5 text-[clamp(2.4rem,6vw,3.9rem)] leading-[1.15] tracking-tight">
                ارجع تتحرك
                <br />
                <span className="text-[#5C8A6A]">زي الأول.</span>
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-[1.9] text-[#1F3529]/70">
                علاج طبيعي بيبدأ بالتقييم، لناس عايزة ترجع للحاجة اللي وقفت: الجري، الشغل، السلالم، النوم.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-full bg-[#5C8A6A] px-6 py-3 text-[13px] font-medium text-[#F3F1EA]">
                  احجز تقييم
                </a>
                <a href="#treatments" className="rounded-full border border-[#1F3529]/20 px-6 py-3 text-[13px]">
                  شوف العلاجات
                </a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[12px] text-[#1F3529]/60">
                <div><dt className="text-[#1F3529]/40">أول جلسة</dt><dd className="mt-1 text-[13px] text-[#1F3529]">45 دقيقة</dd></div>
                <div><dt className="text-[#1F3529]/40">المواعيد</dt><dd className="mt-1 text-[13px] text-[#1F3529]">نفس الأسبوع غالبًا</dd></div>
                <div><dt className="text-[#1F3529]/40">اللغات</dt><dd className="mt-1 text-[13px] text-[#1F3529]">عربي · إنجليزي</dd></div>
              </dl>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(200deg,#DCE6D8,#B8CDB6)]">
                <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full text-[#1F3529]/25" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M180 210c-30-10-44-40-62-78S74 70 40 62" />
                  <path d="M180 230c-40-14-58-48-78-88S60 90 30 84" opacity="0.6" />
                  <circle cx="80" cy="120" r="46" opacity="0.5" />
                  <circle cx="80" cy="120" r="66" opacity="0.3" />
                </svg>
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#F3F1EA]/85 p-4 backdrop-blur">
                  <p className="text-[10px] uppercase tracking-normal text-[#5C8A6A]">خطة الجلسات</p>
                  <p className="ar-display mt-1 text-[16px]">الأسبوع الأول والتاني · حركة وتحميل</p>
                  <div className="mt-2 flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-1 flex-1 rounded-full ${i < 2 ? "bg-[#5C8A6A]" : "bg-[#1F3529]/12"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="border-t border-[#1F3529]/10 py-20">
          <div className="mx-auto max-w-5xl px-5">
            <p className="text-[11px] uppercase tracking-normal text-[#5C8A6A]">العلاجات</p>
            <h2 className="ar-display mt-4 max-w-lg text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.25]">
              نبدأ من الإصابة، مش من قائمة الخدمات.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {treatments.map((item) => (
                <article key={item.name} className="rounded-2xl border border-[#1F3529]/10 bg-[#F8F7F2] p-6 transition-colors hover:border-[#5C8A6A]/50">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="ar-display text-[1.2rem] leading-snug">{item.name}</h3>
                    <span className="shrink-0 rounded-full bg-[#1F3529]/[0.06] px-2.5 py-1 text-[10px] text-[#1F3529]/60">{item.detail}</span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.9] text-[#1F3529]/65">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="border-t border-[#1F3529]/10 bg-[#EDEBE2] py-20">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-[11px] uppercase tracking-normal text-[#5C8A6A]">الطريقة</p>
                <h2 className="ar-display mt-4 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.25]">تلات خطوات، بقياس.</h2>
                <p className="mt-5 max-w-sm text-[14px] leading-[1.95] text-[#1F3529]/65">
                  مفيش باقات مفتوحة. كل خطة ليها تاريخ مراجعة وتاريخ خروج، بنتفق عليهم من أول زيارة.
                </p>
              </div>
              <ol className="space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-5 rounded-2xl bg-[#F3F1EA] p-5">
                    <span className="ar-display text-[14px] text-[#5C8A6A]">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="ar-display text-[1.15rem]">{step.title}</h3>
                      <p className="mt-2 text-[13px] leading-[1.9] text-[#1F3529]/65">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="team" className="border-t border-[#1F3529]/10 py-20">
          <div className="mx-auto max-w-5xl px-5">
            <p className="text-[11px] uppercase tracking-normal text-[#5C8A6A]">الفريق</p>
            <h2 className="ar-display mt-4 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.25]">مين اللي هتشوفه.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {team.map((person) => (
                <article key={person.name} className="flex items-center gap-5 rounded-2xl border border-[#1F3529]/10 bg-[#F8F7F2] p-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(150deg,#DCE6D8,#B8CDB6)] ar-display text-[16px] text-[#1F3529]/70">
                    {person.name.split(" ").map((part) => part[0]).join("")}
                  </span>
                  <div>
                    <h3 className="ar-display text-[1.1rem]">{person.name}</h3>
                    <p className="text-[12px] text-[#5C8A6A]">{person.role}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#1F3529]/60">{person.focus}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="border-t border-[#1F3529]/10 bg-[#1F3529] py-20 text-[#F3F1EA]">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 className="ar-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.25]">احجز تقييم.</h2>
                <p className="mt-4 max-w-md text-[14px] leading-[1.95] text-[#F3F1EA]/70">
                  الزرار بيفتح صفحة حجز حقيقية لعيادة تجريبية. الحجز بيتم على نظام جوي إن لإدارة العيادات، فالتجربة
                  حقيقية من أولها لآخرها حتى لو العيادة نفسها ديمو.
                </p>
                <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5C8A6A] px-6 py-3 text-[13px] font-medium text-[#F3F1EA]">
                  احجز تقييم
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />
                  </svg>
                </a>
              </div>
              <div className="rounded-2xl border border-[#F3F1EA]/15 p-6">
                <p className="text-[11px] uppercase tracking-normal text-[#F3F1EA]/45">مفهوم تجريبي</p>
                <p className="mt-3 text-[13.5px] leading-[1.95] text-[#F3F1EA]/70">
                  اتعمل في Healthcare Digital Studio عشان يوضّح شكل موقع عيادة علاج طبيعي من الأول للآخر. مفيش عيادة
                  حقيقية ولا أخصائي ولا نتيجة حقيقية ورا الصفحة دي.
                </p>
                <a href="/" className="mt-5 inline-flex rounded-full bg-[#5C8A6A] px-5 py-2.5 text-[12.5px] font-medium text-[#F3F1EA]">
                  رجوع للاستوديو
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ar-body bg-[#1F3529] pb-10 text-[#F3F1EA]/50">
        <div className="mx-auto max-w-5xl px-5 text-[11.5px] leading-relaxed">
          فيزيوكير مفهوم تجريبي من Healthcare Digital Studio. مفيش عيادة حقيقية ولا تقييمات ولا نتايج مزعومة. زرار
          الحجز بيفتح صفحة حجز حقيقية لعيادة تجريبية، والحجز بيتم على نظام جوي إن.
        </div>
      </footer>
    </div>
  );
}
