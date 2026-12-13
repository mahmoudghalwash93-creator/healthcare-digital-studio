import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic } from "next/font/google";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

const display = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-ar-display" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], display: "swap", variable: "--font-ar-body" });

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

export const metadata: Metadata = {
  title: "ديرما جلو — عيادة جلدية وتجميل (نموذج تجريبي)",
  description:
    "نموذج لموقع عيادة جلدية وتجميل من Healthcare Digital Studio: دليل علاجات، مسار يبدأ بالاستشارة، وتصميم هادي وفخم.",
  alternates: { canonical: "/demos/dermaglow/ar/", languages: { en: "/demos/dermaglow/", ar: "/demos/dermaglow/ar/" } },
  openGraph: {
    title: "ديرما جلو — عيادة جلدية وتجميل (نموذج تجريبي)",
    description: "نموذج لموقع عيادة جلدية: دليل علاجات ومسار يبدأ بالاستشارة.",
    locale: "ar_EG",
    type: "website",
  },
  robots: { index: false, follow: true },
};

const treatments = [
  { name: "الجلدية الطبية", detail: "حب الشباب، الأكزيما، الوردية، تساقط الشعر", sessions: "استشارة أولاً" },
  { name: "الليزر والضوء", detail: "التصبغات، الاحمرار، تقليل الشعر", sessions: "3–6 جلسات" },
  { name: "الحقن", detail: "بجرعات محافظة وبعد تقييم", sessions: "زيارة واحدة" },
  { name: "خطة صحة البشرة", detail: "خطة ستة شهور، مراجعة كل 8 أسابيع", sessions: "مستمرة" },
];

const principles = [
  { title: "دكتورة واحدة من الأول للآخر", body: "اللي بتقيّم حالتك هي اللي بتعمل العلاج. مفيش تناوب ولا تسليم ملفات." },
  { title: "محافظين في الأساس", body: "أقل جرعة فعّالة وأقل عدد جلسات. وبنقول لا لما العلاج مش هيفيد." },
  { title: "تعليمات مكتوبة", body: "إيه اللي تتوقعه، وإيه اللي تتجنبه، ومين تكلمه — مكتوب قبل ما تمشي." },
];

export default function DermaGlowArDemo() {
  return (
    <div dir="rtl" lang="ar" className={`${display.variable} ${body.variable} min-h-screen bg-[#F7F2F7] text-[#3A2946]`}>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="ar";document.documentElement.dir="rtl";' }} />
      <style>{`.ar-display{font-family:var(--font-ar-display),system-ui,serif} .ar-body{font-family:var(--font-ar-body),system-ui,sans-serif}`}</style>

      <div className="ar-body bg-[#3A2946] px-5 py-2 text-center text-[11px] tracking-wide text-[#F7F2F7]/70">
        مفهوم تجريبي من Healthcare Digital Studio · مش عيادة حقيقية
      </div>

      <header className="ar-body border-b border-[#3A2946]/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-6">
          <span className="ar-display text-[19px]">ديرما جلو</span>
          <nav className="hidden items-center gap-8 text-[11.5px] text-[#3A2946]/55 sm:flex">
            <a href="#index" className="hover:text-[#3A2946]">العلاجات</a>
            <a href="#principles" className="hover:text-[#3A2946]">مبادئ العمل</a>
            <a href="#visit" className="hover:text-[#3A2946]">الزيارة</a>
          </nav>
          <div className="flex items-center gap-4 text-[#3A2946]">
            <DemoLangSwitch enHref="/demos/dermaglow/" arHref="/demos/dermaglow/ar/" current="ar" />
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="border border-[#3A2946]/25 px-4 py-2 text-[11px]">
              احجز استشارة
            </a>
          </div>
        </div>
      </header>

      <main className="ar-body">
        <section className="mx-auto max-w-5xl px-5 pb-20 pt-16 md:pt-24">
          <div className="grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <p className="text-[10px] text-[#8B6AA6]">جلدية وتجميل</p>
              <h1 className="ar-display mt-8 text-[clamp(2.2rem,5.6vw,3.7rem)] leading-[1.35]">
                بشرة بتتعالج
                <br />
                <span className="text-[#8B6AA6]">بحدود.</span>
              </h1>
              <p className="mt-8 max-w-md text-[14.5px] leading-[2] text-[#3A2946]/65">
                عيادة جلدية مبنية على الاستشارة، مش على قائمة العلاجات. إيه اللي بشرتك محتاجاه الأول، وإيه اللي يستنى.
              </p>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[linear-gradient(200deg,#EDE3F0,#D9C7E2)]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full border border-[#8B6AA6]/35" />
                <div className="absolute h-56 w-56 rounded-full border border-[#8B6AA6]/20" />
                <div className="absolute h-72 w-72 rounded-full border border-[#8B6AA6]/10" />
              </div>
              <p className="absolute bottom-5 right-5 text-[10px] text-[#3A2946]/50">غرفة الاستشارة · نموذج</p>
            </div>
          </div>
        </section>

        <section id="index" className="border-y border-[#3A2946]/10 bg-white/40 py-16">
          <div className="mx-auto max-w-5xl px-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] text-[#8B6AA6]">الدليل</p>
              <p className="text-[11px] text-[#3A2946]/45">أربع مجالات للعمل</p>
            </div>
            <ul className="mt-8 divide-y divide-[#3A2946]/[0.12] border-y border-[#3A2946]/[0.12]">
              {treatments.map((treatment, index) => (
                <li key={treatment.name} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-5 py-6">
                  <span className="ar-display text-[13px] text-[#8B6AA6]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="ar-display text-[1.45rem] leading-snug">{treatment.name}</h2>
                    <p className="mt-1 text-[12.5px] text-[#3A2946]/55">{treatment.detail}</p>
                  </div>
                  <span className="text-left text-[11px] text-[#3A2946]/45">{treatment.sessions}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="principles" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <h2 className="ar-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.4]">
              العيادة
              <br />
              بتشتغل إزاي.
            </h2>
            <div className="space-y-8">
              {principles.map((item) => (
                <div key={item.title} className="border-r border-[#8B6AA6]/30 pr-6">
                  <h3 className="ar-display text-[1.15rem]">{item.title}</h3>
                  <p className="mt-2 max-w-md text-[13.5px] leading-[1.95] text-[#3A2946]/65">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="bg-[#3A2946] py-20 text-[#F7F2F7]">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <p className="text-[10px] text-[#D3BEE0]">الزيارة</p>
                <h2 className="ar-display mt-5 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.35]">الاستشارة الأول، دايمًا.</h2>
                <p className="mt-5 max-w-md text-[13.5px] leading-[2] text-[#F7F2F7]/65">
                  45 دقيقة مع الدكتورة، خطة مكتوبة بالتكاليف، وفترة تهدئة أسبوعين قبل بداية أي كورس علاج.
                </p>
                <p className="mt-4 max-w-md text-[13px] leading-[2] text-[#F7F2F7]/50">
                  الزرار بيفتح صفحة حجز حقيقية لعيادة تجريبية. الحجز بيتم على نظام جوي إن لإدارة العيادات، فالتجربة
                  حقيقية حتى لو العيادة ديمو.
                </p>
                <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex items-center gap-2 border border-[#F7F2F7]/35 px-6 py-3 text-[11.5px] text-[#F7F2F7]">
                  احجز استشارة
                </a>
              </div>
              <div className="border border-[#F7F2F7]/15 p-7">
                <p className="text-[10px] text-[#F7F2F7]/45">مفهوم تجريبي</p>
                <p className="mt-3 text-[13px] leading-[2] text-[#F7F2F7]/70">
                  تصميم من Healthcare Digital Studio للتوضيح. مفيش عيادة ولا دكتورة ولا سعر ولا نتيجة حقيقية. زرار
                  الحجز بيفتح صفحة حجز حقيقية لعيادة تجريبية.
                </p>
                <a href="/" className="mt-6 inline-flex border border-[#F7F2F7]/30 px-5 py-2.5 text-[11px] text-[#F7F2F7]">
                  رجوع للاستوديو
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ar-body bg-[#3A2946] pb-10 text-[#F7F2F7]/45">
        <div className="mx-auto max-w-5xl px-5 text-[11px] leading-relaxed">
          ديرما جلو مفهوم تجريبي من Healthcare Digital Studio. مفيش تقييمات ولا صور قبل وبعد. زرار الحجز بيفتح صفحة
          حجز حقيقية لعيادة تجريبية، والحجز بيتم على نظام جوي إن.
        </div>
      </footer>
    </div>
  );
}
