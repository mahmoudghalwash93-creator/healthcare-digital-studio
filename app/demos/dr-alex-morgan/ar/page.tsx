import type { Metadata } from "next";
import { Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

const display = Amiri({ subsets: ["arabic"], weight: ["400", "700"], display: "swap", variable: "--font-ar-display" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], display: "swap", variable: "--font-ar-body" });

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

export const metadata: Metadata = {
  title: "د. أليكس مورجان — براند شخصي لطبيب (نموذج تجريبي)",
  description:
    "نموذج لموقع براند شخصي لطبيب من Healthcare Digital Studio: صورة في المقدمة، شهادات واضحة، وكتابة بصوت الطبيب نفسه.",
  alternates: { canonical: "/demos/dr-alex-morgan/ar/", languages: { en: "/demos/dr-alex-morgan/", ar: "/demos/dr-alex-morgan/ar/" } },
  openGraph: {
    title: "د. أليكس مورجان — براند شخصي لطبيب (نموذج تجريبي)",
    description: "نموذج لموقع طبيب: صورة في المقدمة وشهادات واضحة وكتابة بصوته.",
    locale: "ar_EG",
    type: "website",
  },
  robots: { index: false, follow: true },
};

const credentials = [
  { year: "2006", item: "بكالوريوس الطب والجراحة، جامعة القاهرة" },
  { year: "2012", item: "MRCP (UK)، الكلية الملكية للأطباء" },
  { year: "2015", item: "استشاري باطنة" },
  { year: "2019", item: "دبلوم رعاية السكر، كارديف" },
];

const writing = [
  { title: "ليه ضغطك بيطلع عالي في العيادة", kind: "مقال · 6 دقايق", body: "قراءة العيادة حقيقية وشائعة وغالبًا مش خطيرة، وده بالظبط سبب إنها محتاجة قياس صح في البيت." },
  { title: "التحليل اللي غالبًا مش محتاجه", kind: "مقال · 4 دقايق", body: "دليل قصير للتحاليل اللي بتغيّر القرار، والتحاليل اللي بتغيّر الفاتورة بس." },
  { title: "تستعد لأول كشف إزاي", kind: "دليل · 3 دقايق", body: "هات العلبة مش القايمة. إيه اللي بيساعد الطبيب فعلاً في أول عشر دقايق." },
];

export default function DrAlexMorganArDemo() {
  return (
    <div dir="rtl" lang="ar" className={`${display.variable} ${body.variable} min-h-screen bg-[#F2F0EA] text-[#171614]`}>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="ar";document.documentElement.dir="rtl";' }} />
      <style>{`.ar-display{font-family:var(--font-ar-display),system-ui,serif} .ar-body{font-family:var(--font-ar-body),system-ui,sans-serif}`}</style>

      <div className="ar-body bg-[#171614] px-5 py-2 text-center text-[11px] tracking-wide text-[#F2F0EA]/70">
        مفهوم تجريبي من Healthcare Digital Studio · مش طبيب حقيقي
      </div>

      <header className="ar-body border-b border-[#171614]/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5">
          <span className="ar-display text-[16px]">د. أليكس مورجان</span>
          <nav className="hidden items-center gap-8 text-[12px] text-[#171614]/60 sm:flex">
            <a href="#practice" className="hover:text-[#171614]">طريقة العمل</a>
            <a href="#credentials" className="hover:text-[#171614]">الشهادات</a>
            <a href="#writing" className="hover:text-[#171614]">المقالات</a>
          </nav>
          <div className="flex items-center gap-4 text-[#171614]">
            <DemoLangSwitch enHref="/demos/dr-alex-morgan/" arHref="/demos/dr-alex-morgan/ar/" current="ar" />
            <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="border-b border-[#171614] pb-0.5 text-[12px]">
              احجز استشارة
            </a>
          </div>
        </div>
      </header>

      <main className="ar-body">
        <section className="mx-auto max-w-4xl px-5 pb-16 pt-16 md:pt-24">
          <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-end">
            <div>
              <p className="text-[10px] text-[#171614]/45">استشاري باطنة</p>
              <h1 className="ar-display mt-7 text-[clamp(2.2rem,5.4vw,3.6rem)] leading-[1.3]">
                عشرين سنة
                <br />
                <span className="text-[#171614]/80">من الإنصات.</span>
              </h1>
              <p className="mt-7 max-w-md text-[14.5px] leading-[2] text-[#171614]/65">
                أنا طبيب باطنة في القاهرة، بشتغل مع الكبار على الأمراض المزمنة: الضغط، السكر، الكوليسترول، والمشاكل
                الهادية اللي مش بتدخل تحت تخصص واحد.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="bg-[#171614] px-6 py-3 text-[12.5px] font-medium text-[#F2F0EA]">
                  احجز استشارة
                </a>
                <a href="#writing" className="text-[12.5px] text-[#171614]/60 underline decoration-[#171614]/20 underline-offset-4">
                  اقرأ المقالات
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E4E0D6]">
                <div className="absolute bottom-0 left-1/2 h-[86%] w-[74%] -translate-x-1/2 rounded-t-[45%] bg-[linear-gradient(180deg,#CFC7B6,#B7AC96)]" />
                <div className="absolute bottom-[46%] left-1/2 h-[18%] w-[26%] -translate-x-1/2 rounded-full bg-[#C4BBA8]" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(23,22,20,0.08))]" />
              </div>
              <p className="mt-3 text-[10px] text-[#171614]/35">مكان الصورة · نموذج</p>
            </div>
          </div>
        </section>

        <section id="practice" className="border-y border-[#171614]/10 bg-[#EAE7DF] py-16">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr]">
            <h2 className="ar-display text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.4]">بطريقة إيه بشتغل.</h2>
            <div className="space-y-5 text-[13.5px] leading-[2] text-[#171614]/70">
              <p>المواعيد 45 دقيقة، مش ربع ساعة. أول موعد أغلبه كلام: إيه اللي حصل، وإيه اللي اتجرب، وإيه اللي مقلقك فعلاً.</p>
              <p>بكتب لأطبائك التانيين بدل ما تبعت انت، وبحافظ على خطة واحدة مش خمس، وبقولك بصراحة لما تحليل أو دوا مش هيغيّر حاجة.</p>
              <p className="text-[#171614]/50">رأي تاني في تشخيص موجود مرحّب بيه، وغالبًا بياخد زيارة واحدة.</p>
            </div>
          </div>
        </section>

        <section id="credentials" className="mx-auto max-w-4xl px-5 py-20">
          <p className="text-[10px] text-[#171614]/45">الشهادات</p>
          <ul className="mt-8 divide-y divide-[#171614]/[0.12] border-y border-[#171614]/[0.12]">
            {credentials.map((row) => (
              <li key={row.item} className="flex items-baseline gap-8 py-4">
                <span className="ar-display w-14 shrink-0 text-[13px] text-[#171614]/40">{row.year}</span>
                <span className="text-[13.5px] leading-relaxed">{row.item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="border-y border-[#171614]/10 bg-white/40 py-20">
          <div className="mx-auto max-w-4xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="ar-display text-[clamp(1.5rem,3vw,2.1rem)]">المقالات</h2>
              <p className="text-[11.5px] text-[#171614]/45">لغة بسيطة، من غير محتوى مدفوع.</p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {writing.map((post) => (
                <article key={post.title}>
                  <p className="text-[10px] text-[#171614]/40">{post.kind}</p>
                  <h3 className="ar-display mt-3 text-[1.2rem] leading-snug">{post.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.95] text-[#171614]/60">{post.body}</p>
                  <span className="mt-3 inline-block border-b border-[#171614]/25 pb-0.5 text-[11.5px] text-[#171614]/50">مقال تجريبي</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="consult" className="bg-[#171614] py-20 text-[#F2F0EA]">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div>
              <h2 className="ar-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.35]">احجز استشارة.</h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[2] text-[#F2F0EA]/70">
                الزرار بيفتح صفحة حجز حقيقية لعيادة تجريبية. الحجز بيتم على نظام جوي إن لإدارة العيادات، فالتجربة حقيقية
                حتى لو العيادة ديمو.
              </p>
              <a href={BOOK_URL} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex bg-[#F2F0EA] px-6 py-3 text-[12.5px] font-medium text-[#171614]">
                احجز استشارة
              </a>
            </div>
            <div className="border border-[#F2F0EA]/15 p-6">
              <p className="text-[10px] text-[#F2F0EA]/40">مفهوم تجريبي</p>
              <p className="mt-3 text-[12.5px] leading-[2] text-[#F2F0EA]/70">
                تصميم من Healthcare Digital Studio للتوضيح. الطبيب والشهادات والمقالات كلها بيانات خيالية.
              </p>
              <a href="/" className="mt-5 inline-flex bg-[#F2F0EA] px-5 py-2.5 text-[12px] font-medium text-[#171614]">
                رجوع للاستوديو
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ar-body bg-[#171614] pb-10 text-[#F2F0EA]/40">
        <div className="mx-auto max-w-4xl px-5 text-[11px] leading-relaxed">
          د. أليكس مورجان مفهوم تجريبي من Healthcare Digital Studio. مفيش طبيب ولا مريض ولا نتيجة حقيقية. زرار الحجز
          بيفتح صفحة حجز حقيقية لعيادة تجريبية، والحجز بيتم على نظام جوي إن.
        </div>
      </footer>
    </div>
  );
}
