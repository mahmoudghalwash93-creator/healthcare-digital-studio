import type { Metadata } from "next";
import { El_Messiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

const display = El_Messiri({ subsets: ["arabic"], weight: ["400", "500", "600"], display: "swap", variable: "--font-ar-display" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], display: "swap", variable: "--font-ar-body" });

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

export const metadata: Metadata = {
  title: "نوتري لايف — عيادة تغذية (نموذج تجريبي)",
  description:
    "نموذج لموقع عيادة تغذية وإدارة وزن من Healthcare Digital Studio: برامج واضحة، يوم كامل من الخطة، وتصميم دافي بيتكلم عن الأكل العادي مش الممنوعات.",
  alternates: { canonical: "/demos/nutrilife/ar/", languages: { en: "/demos/nutrilife/", ar: "/demos/nutrilife/ar/" } },
  openGraph: {
    title: "نوتري لايف — عيادة تغذية (نموذج تجريبي)",
    description: "نموذج لموقع عيادة تغذية: برامج واضحة وخطة بتتبني من الأكل اللي بتاكله أصلاً.",
    locale: "ar_EG",
    type: "website",
  },
  robots: { index: false, follow: true },
};

const programmes = [
  {
    name: "البداية",
    length: "6 أسابيع",
    body: "لحد عايز يبدأ بشكل منظم: جلسة أسبوعية، وخطة بتتبني من الأكل اللي بتاكله فعلاً، وعادة واحدة بتتغير في المرة.",
    includes: ["جلسة فردية أسبوعية", "قايمة مشتريات لكل أسبوع", "متابعة على واتساب"],
  },
  {
    name: "الاستمرار",
    length: "3 شهور",
    body: "للوزن اللي رجع قبل كده. أبطأ، وبتركيز أكبر على الويك إند والسفر والأيام اللي بتبوظ.",
    includes: ["جلسة كل أسبوعين", "دليل المطاعم والسفر", "مراجعة في الأسبوع 6 و12"],
  },
  {
    name: "العلاجي",
    length: "مستمر",
    body: "لمقاومة الأنسولين، تكيس المبايض، الكوليسترول العالي، أو التعافي بعد جراحة — بالتنسيق مع دكتورك المعالج.",
    includes: ["مراجعة التاريخ المرضي", "خطة على أساس التحاليل", "خطاب لدكتورك"],
  },
];

const sampleDay = [
  { meal: "فطار", detail: "زبادي يوناني، توت، عين جمل، عسل", note: "بروتين الأول" },
  { meal: "غدا", detail: "فراخ مشوية، فريك، خضار مشوي", note: "نص الطبق خضار" },
  { meal: "سناك", detail: "تفاحة مع طحينة", note: "دهون وألياف مع بعض" },
  { meal: "عشا", detail: "سمك مشوي، سلطة عدس، زيت زيتون", note: "قبل 9 بالليل" },
];

export default function NutriLifeArDemo() {
  return (
    <div dir="rtl" lang="ar" className={`${display.variable} ${body.variable} min-h-screen bg-[#FDF6EC] text-[#432B18]`}>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="ar";document.documentElement.dir="rtl";' }} />
      <style>{`.ar-display{font-family:var(--font-ar-display),system-ui,sans-serif} .ar-body{font-family:var(--font-ar-body),system-ui,sans-serif}`}</style>

      <div className="ar-body bg-[#432B18] px-5 py-2 text-center text-[11px] tracking-wide text-[#FDF6EC]/70">
        مفهوم تجريبي من Healthcare Digital Studio · مش عيادة حقيقية
      </div>

      <header className="ar-body border-b border-[#432B18]/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5">
          <span className="ar-display text-[18px]">نوتري لايف</span>
          <nav className="hidden items-center gap-7 text-[12px] text-[#432B18]/60 sm:flex">
            <a href="#programmes" className="hover:text-[#432B18]">البرامج</a>
            <a href="#day" className="hover:text-[#432B18]">يوم من الخطة</a>
            <a href="#start" className="hover:text-[#432B18]">ابدأ</a>
          </nav>
          <div className="flex items-center gap-4 text-[#432B18]">
            <DemoLangSwitch enHref="/demos/nutrilife/" arHref="/demos/nutrilife/ar/" current="ar" />
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-full border border-[#432B18]/25 px-4 py-2 text-[12px]">
              احجز مكالمة
            </a>
          </div>
        </div>
      </header>

      <main className="ar-body">
        <section className="mx-auto max-w-3xl px-5 pb-16 pt-20 text-center">
          <p className="text-[11px] text-[#C0703A]">تغذية وإدارة وزن</p>
          <h1 className="ar-display mt-6 text-[clamp(2.3rem,6vw,3.9rem)] leading-[1.25]">
            أكل يوافق
            <br />
            <span className="text-[#C0703A]">حياتك.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-[15px] leading-[1.95] text-[#432B18]/70">
            من غير قوايم ممنوعة، ولا مشروبات بروتين، ولا صور قبل وبعد. خطة بتتبني من الأكل اللي بتاكله أصلاً، وبتتظبط
            أسبوع ورا أسبوع لحد ما تصمد في يوم صعب.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="rounded-full bg-[#C0703A] px-6 py-3 text-[13px] font-medium text-[#FDF6EC]">
              احجز مكالمة مجانية
            </a>
            <a href="#programmes" className="rounded-full border border-[#432B18]/20 px-6 py-3 text-[13px]">
              شوف البرامج
            </a>
          </div>
        </section>

        <section className="border-y border-[#432B18]/10 bg-[#FBEFDD]/60 py-16">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-3">
            {[
              { label: "أول استشارة", value: "60 دقيقة", note: "التاريخ والروتين ومراجعة يوم أكل" },
              { label: "الخطط بتتظبط", value: "كل أسبوع", note: "بتتغير معاك، مش بتتسلّم لك" },
              { label: "متابعة سريعة", value: "15 دقيقة", note: "بين الجلسات، لما الأسبوع يبوظ" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[10px] text-[#C0703A]">{item.label}</p>
                <p className="ar-display mt-2 text-[1.5rem]">{item.value}</p>
                <p className="mt-2 text-[12.5px] leading-[1.9] text-[#432B18]/60">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="programmes" className="mx-auto max-w-4xl px-5 py-20">
          <div className="max-w-xl">
            <p className="text-[11px] text-[#C0703A]">البرامج</p>
            <h2 className="ar-display mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.3]">تلات طرق للشغل مع بعض.</h2>
          </div>
          <div className="mt-10 divide-y divide-[#432B18]/10 border-y border-[#432B18]/10">
            {programmes.map((programme) => (
              <article key={programme.name} className="grid gap-4 py-7 md:grid-cols-[0.7fr_1.3fr_0.8fr] md:gap-8">
                <div>
                  <p className="ar-display text-[1.35rem]">{programme.name}</p>
                  <p className="mt-1 text-[11px] text-[#C0703A]">{programme.length}</p>
                </div>
                <p className="text-[13.5px] leading-[1.95] text-[#432B18]/70">{programme.body}</p>
                <ul className="space-y-1.5 text-[12.5px] text-[#432B18]/60">
                  {programme.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C0703A]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="day" className="border-y border-[#432B18]/10 bg-[#432B18] py-20 text-[#FDF6EC]">
          <div className="mx-auto grid max-w-4xl gap-12 px-5 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[11px] text-[#E0B27F]">يوم من الخطة</p>
              <h2 className="ar-display mt-4 text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.3]">أكل عادي، مترتب أحسن.</h2>
              <p className="mt-5 text-[13.5px] leading-[1.95] text-[#FDF6EC]/65">
                يوم واحد من خطة، معروض بالظبط زي ما العميل بيشوفه. مفيش مكمّلات ولا منتجات بتتباع.
              </p>
            </div>
            <ul className="divide-y divide-[#FDF6EC]/[0.12] border-y border-[#FDF6EC]/[0.12]">
              {sampleDay.map((row) => (
                <li key={row.meal} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <p className="text-[10px] text-[#E0B27F]">{row.meal}</p>
                    <p className="ar-display mt-1 text-[1.1rem]">{row.detail}</p>
                  </div>
                  <p className="shrink-0 text-[11.5px] text-[#FDF6EC]/50">{row.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-20 text-center">
          <p className="text-[11px] text-[#C0703A]">الفكرة</p>
          <p className="ar-display mx-auto mt-6 max-w-2xl text-[clamp(1.3rem,2.6vw,1.8rem)] leading-[1.7]">
            خطة تقدر تكمل عليها سنة، أحسن من خطة مثالية بتكمل عليها أسبوعين.
          </p>
          <p className="mx-auto mt-5 max-w-xl text-[13px] leading-[1.95] text-[#432B18]/55">
            كل برنامج بيتقيّم على اللي حصل فعلاً، مش على اللي كان المفروض يحصل. التقدم بيتقاس بالعادات وبالتحاليل،
            مش بالصور.
          </p>
        </section>

        <section id="start" className="border-t border-[#432B18]/10 bg-[#FBEFDD] py-20">
          <div className="mx-auto grid max-w-4xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="ar-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.3]">ابدأ بمكالمة مجانية.</h2>
              <p className="mt-4 max-w-md text-[14px] leading-[1.95] text-[#432B18]/70">
                الزرار بيفتح صفحة حجز حقيقية لعيادة تجريبية. الحجز بيتم على نظام جوي إن لإدارة العيادات، فالتجربة حقيقية
                حتى لو العيادة ديمو.
              </p>
              <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C0703A] px-6 py-3 text-[13px] font-medium text-[#FDF6EC]">
                احجز مكالمة مجانية
              </a>
            </div>
            <div className="rounded-2xl border border-[#432B18]/15 bg-[#FDF6EC] p-6">
              <p className="text-[10px] text-[#C0703A]">مفهوم تجريبي</p>
              <p className="mt-3 text-[13px] leading-[1.95] text-[#432B18]/70">
                اتعمل في Healthcare Digital Studio عشان يوضّح شكل موقع عيادة تغذية من الأول للآخر. مفيش أخصائي ولا
                عميل ولا نتيجة حقيقية ورا الصفحة دي.
              </p>
              <a href="/" className="mt-5 inline-flex rounded-full bg-[#432B18] px-5 py-2.5 text-[12.5px] font-medium text-[#FDF6EC]">
                رجوع للاستوديو
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ar-body bg-[#432B18] pb-10 pt-8 text-[#FDF6EC]/50">
        <div className="mx-auto max-w-4xl px-5 text-[11.5px] leading-relaxed">
          نوتري لايف مفهوم تجريبي من Healthcare Digital Studio. مفيش تقييمات ولا وعود نتايج. زرار الحجز بيفتح صفحة
          حجز حقيقية لعيادة تجريبية، والحجز بيتم على نظام جوي إن.
        </div>
      </footer>
    </div>
  );
}
