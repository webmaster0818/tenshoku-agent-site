import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/cyberagent-dai2-shinsotsu/" },
  title: "サイバーエージェントに第二新卒で入れる？社会人向け新卒採用「Re:Career採用」とキャリア採用の違い【公式採用ページで確認】",
  description:
    "サイバーエージェントに第二新卒で応募する方法を公式採用ページで確認しています。エンジニア・クリエイターコースには社会人が新卒として入社できる「Re:Career採用」があり、初任給は月42万円〜（年俸制504万円〜）です。キャリア採用との違いも整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "サイバーエージェントに第二新卒で入れる？Re:Career採用とキャリア採用の違い",
    description: "社会人向け新卒採用「Re:Career採用」の対象・給与・配属を公式採用ページで確認しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const URL_ABOUT = "https://www.cyberagent.co.jp/careers/about/";
const URL_TECH = "https://www.cyberagent.co.jp/careers/special/students/tech_potential/";
const URL_TECH_FAQ = "https://www.cyberagent.co.jp/careers/special/students/tech_potential/faq.html";
const URL_CREATOR = "https://creators.cyberagent.co.jp/recareer/";

const faq = [
  {
    q: "サイバーエージェントに第二新卒の採用枠はありますか？",
    a: "「第二新卒」という名前の採用枠は公式採用ページに見当たりません。社会人経験がある人が新卒として入社できる「Re:Career採用」を、エンジニアコースとクリエイターコースで実施しています。職種や事業部を指定して応募したい場合はキャリア採用（中途採用）になります。",
  },
  {
    q: "Re:Career採用で入社すると新卒扱いになりますか？",
    a: "クリエイターコースのRe:Career採用のページには「社会人歴や年齢に関わらず新卒として入社し、新卒研修を経て配属されます」と記載されています。エンジニアコースのよくある質問でも、Re:Career採用は新卒として入社し、本人の希望をもとに配属が決まると説明されています。",
  },
  {
    q: "ビジネスコース（営業・企画など）でRe:Career採用はありますか？",
    a: "当サイトが確認した時点で、Re:Career採用を実施していると公式に記載されているのはエンジニアコースとクリエイターコースです。ビジネスコースの新卒採用の募集対象には「既卒可」と記載されているため、既卒の人は新卒採用への応募を検討できます。社会人経験がある場合の扱いは、応募前に採用担当へご確認ください。",
  },
  {
    q: "Re:Career採用の給与はいくらですか？",
    a: "エンジニアコース・クリエイターコースとも、初任給は月42万円〜（年俸制504万円〜）と記載されています。新卒採用と同じ水準です。キャリア採用の給与は「経験やスキルを考慮して決定」とされています。",
  },
  {
    q: "在職中にRe:Career採用の内定者バイトはできますか？",
    a: "エンジニアコースのページでは、内定者バイトは必須ではなく、現職との兼業は不可と記載されています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "サイバーエージェント 採用概要（新卒採用募集概要）", url: URL_ABOUT },
  { label: "サイバーエージェント エンジニアコースRe:Career採用", url: URL_TECH },
  { label: "サイバーエージェント エンジニアコースRe:Career採用 よくある質問", url: URL_TECH_FAQ },
  { label: "サイバーエージェント クリエイターコースRe:Career採用（社会人向け新卒採用）", url: URL_CREATOR },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "サイバーエージェントに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            サイバーエージェントに第二新卒で入れる？社会人向け新卒採用「Re:Career採用」とキャリア採用の違い
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2コース", l: "Re:Career採用を実施（エンジニア・クリエイター）" },
              { v: "月42万円〜", l: "Re:Career採用の初任給（年俸制504万円〜）" },
              { v: "新卒扱い", l: "新卒研修を経て配属" },
              { v: "通年", l: "Re:Career採用の選考時期" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            サイバーエージェントには「第二新卒」という名前の採用枠はありませんが、第二新卒でも応募できます。
            エンジニアコースとクリエイターコースでは、社会人経験がある人が<strong>新卒として入社できる「Re:Career採用」</strong>を通年で実施しており、初任給は新卒採用と同じ月42万円〜（年俸制504万円〜）です。
            職種や事業部を指定して応募したい場合は、事業部ごとに採用するキャリア採用（中途採用）になります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}にサイバーエージェントの公式採用ページで確認しています。募集内容は年度により変わるため、応募前に公式採用ページをご確認ください。
          </p>
        </div>

        <h2>新卒採用・Re:Career採用・キャリア採用の違い（エンジニアコース）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">新卒採用</th>
                <th className="p-3 text-left bg-teal">Re:Career採用</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア採用（中途採用）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">対象者</td><td className="p-3">学生</td><td className="p-3 bg-teal/5">既卒・社会人</td><td className="p-3">社会人</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">選考時期</td><td className="p-3">8月〜</td><td className="p-3 bg-teal/5">通年</td><td className="p-3">通年</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">入社時期</td><td className="p-3">4月（早期入社も応相談）</td><td className="p-3 bg-teal/5">4月（早期入社も応相談）</td><td className="p-3">通年</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">給与</td><td className="p-3">初任給 月42万円〜（年俸制504万円〜）</td><td className="p-3 bg-teal/5">初任給 月42万円〜（年俸制504万円〜）</td><td className="p-3">経験やスキルを考慮して決定</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">配属</td><td className="p-3">全事業部が対象</td><td className="p-3 bg-teal/5">全事業部が対象</td><td className="p-3">選考を受けた事業部</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">育成</td><td className="p-3">内定者バイト・新卒研修・トレーナー制度</td><td className="p-3 bg-teal/5">内定者バイト・新卒研修・トレーナー制度</td><td className="p-3">配属事業部によって異なる</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={URL_TECH} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">サイバーエージェント エンジニアコースRe:Career採用</a>の比較表を当サイトで整理。{CHECKED}確認。
        </p>
        <p className="mb-10">
          エンジニアコースのRe:Career採用の募集条件は「社会人経験があり、入社する意思がある方」「志望職種に関連した業務での開発経験がある方」です。
          よくある質問では、エンジニア経験者のほか、異職種からチャレンジする人や、エンジニアとしての就業経験はないが開発経験がある人が受けていると説明されています。
          選考は書類選考・適性検査の後に面接が行われます。
        </p>

        <h2>クリエイターコースのRe:Career採用の募集対象</h2>
        <ul className="mb-4">
          <li>2027年4月以降に入社可能な方</li>
          <li>就業経験のある方（就業時の雇用形態は問いません）</li>
          <li>既卒で就業歴のない方</li>
        </ul>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={URL_CREATOR} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">サイバーエージェント クリエイターコースRe:Career採用</a>。{CHECKED}確認。
        </p>
        <p className="mb-10">
          クリエイターコースのRe:Career採用は2023年に始まり、入社が決まった人は社会人歴や年齢に関わらず新卒として入社し、新卒研修を経て配属されます。
          学生は新卒採用、特定の部署での就業を希望する人はキャリア採用から応募するよう案内されています。
          通年で募集していますが、採用人数の定員に達した場合はエントリーの受付を終了する可能性があると記載されています。
        </p>

        <h2>第二新卒でサイバーエージェントを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "希望する職種でRe:Career採用があるかを確認する", d: "Re:Career採用を実施しているのはエンジニアコースとクリエイターコースです。ビジネスコース（営業・企画・コーポレートなど）を希望する場合は、新卒採用の募集対象（既卒可）とキャリア採用の求人をそれぞれ確認してください。" },
            { t: "新卒扱いとキャリア採用のどちらが合うかを決める", d: "Re:Career採用は新卒研修を受けて本人の希望をもとに配属が決まります。キャリア採用は事業部ごとの採用で、配属先は基本的に採用された事業部になり、給与は経験やスキルで決まります。" },
            { t: "開発経験・制作実績をまとめる", d: "エンジニアコースは志望職種に関連した開発経験が募集条件です。業務での経験に加え、個人の開発経験や作品を説明できるよう準備しておくと選考で伝えやすくなります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          サイバーエージェントの平均年収とキャリア採用の状況は<Link href="/company/cyberagent/" className={link}>サイバーエージェントに転職するには</Link>、
          第二新卒向けの転職エージェントは<Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link>で解説しています。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/cyberagent/" className={link}>サイバーエージェントに転職するには（年収・キャリア採用）</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cygames-dai2-shinsotsu/" className={link}>Cygamesに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職する</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
