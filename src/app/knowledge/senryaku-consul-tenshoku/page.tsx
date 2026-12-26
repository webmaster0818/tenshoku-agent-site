import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/senryaku-consul-tenshoku/" },
  title: "戦略コンサルへの転職｜7ファームの中途採用の応募資格・選考を公式採用ページで比較　年収を公表しているファームは0社【2026年】",
  description:
    "戦略コンサルティングファームへの転職について、BCG・カーニー・ローランド・ベルガー・Strategy&・ドリームインキュベータ・経営共創基盤・コーポレイト ディレクションの公式採用ページで応募資格・実務経験・選考プロセスを比べています。年収は有価証券報告書の値のみ掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "戦略コンサルへの転職｜7ファームの応募資格・選考を比較【2026年】",
    description: "戦略コンサル7ファームの中途採用の応募資格・選考プロセスを公式採用ページで比較しています。",
  },
};

const CHECKED = "2026年12月11日";
const link = "text-teal font-bold hover:underline";

type Firm = { name: string; exp: string; edu: string; process: string; pay: string; size: string; note?: string; url: string };
const FIRMS: Firm[] = [
  {
    name: "ボストン コンサルティング グループ（BCG）",
    exp: "4年制大学以上を卒業後の実務経験。社会人歴7年未満はAssociate/Senior Associate、7年以上はConsultantの求人に応募",
    edu: "4年制大学以上（修士・博士含む）。コンサルティング経験・資格は不問",
    process: "書類選考→適性試験・性格適性検査→面接（ケース面接を複数回。平均でConsultant 4〜5回、Associate/Senior Associate 4回程度）",
    pay: "「当社規定による」（金額の記載なし）",
    size: "記載なし",
    note: "2026年12月11日時点で両求人とも「ご希望のポジションは現在募集しておりません。」と表示",
    url: "https://careers.bcg.com/jp/ja/job/56290/Associate-Senior-Associate-JPN",
  },
  {
    name: "カーニー（A.T. カーニー）",
    exp: "実務経験1年以上",
    edu: "四年制大学卒以上",
    process: "書類選考（応募日から2週間以内に連絡）→面接。1年以内の再応募は不可",
    pay: "「非公開」（みなし残業代あり）",
    size: "東京オフィス約330名",
    url: "https://hrmos.co/pages/kearney/jobs/consultant",
  },
  {
    name: "ローランド・ベルガー",
    exp: "コンサル未経験の場合は他業種で3年以上の実務経験（FAQ）",
    edu: "4年制大学卒以上。TOEICの点数条件はなし（FAQ）",
    process: "書類選考→ケース面接を複数回",
    pay: "年俸制（経験・能力に応じ当社規定により優遇）",
    size: "日本オフィスは1991年設立（人数はグローバル3,500名のみ記載）",
    url: "https://www.rolandberger.com/ja/join/join-us/professionals",
  },
  {
    name: "Strategy&（PwCコンサルティング合同会社）",
    exp: "一定の実務経験（第二新卒を含む）を通年で採用",
    edu: "国内または海外の大学・大学院卒。直近2年以内に同社の中途選考を受けた人は対象外",
    process: "書類選考→筆記試験または個人面接（詳細は書類合格者に連絡）",
    pay: "記載なし",
    size: "記載なし",
    url: "https://www.strategyand.pwc.com/jp/ja/careers/industry-recruiting.html",
  },
  {
    name: "ドリームインキュベータ（DI）",
    exp: "四年制大学／大学院卒業後の企業・官公庁等での実務経験",
    edu: "語学は入社時の要件ではない。コンサル経験・MBAの有無は選考に影響しない（FAQ）",
    process: "書類選考→面談（ポジションによってはケース面接）",
    pay: "採用ページに記載なし（有価証券報告書の平均年間給与は下表）",
    size: "提出会社198名（2026年3月31日・有価証券報告書）",
    url: "https://www.dreamincubator.co.jp/careers/entry/midcareers/",
  },
  {
    name: "経営共創基盤（IGPI）",
    exp: "中途採用ページに経験年数の記載なし。入社時の役職は経験と能力で決定",
    edu: "記載なし（MBA採用は海外ビジネススクール等の在籍者）",
    process: "採用ページに記載なし",
    pay: "「当社規定による」",
    size: "プロフェッショナル約220名",
    url: "https://www.igpi.co.jp/recruit/igpi/",
  },
  {
    name: "コーポレイト ディレクション（CDI）",
    exp: "企業・官公庁における勤務経験",
    edu: "国内外の主要大学・大学院卒",
    process: "書類→1次面接→通過者が選考に進むManaging Directorを選び、各MDの基準で選考",
    pay: "年俸制（金額の記載なし）",
    size: "グループ全体80人（2023年5月現在）",
    url: "https://www.recruit.cdi-japan.co.jp/career_information/",
  },
];

const faq = [
  {
    q: "戦略コンサルに転職するには何年の実務経験が必要ですか？",
    a: "ファームによって異なります。当サイトが確認した公式採用ページでは、カーニーは実務経験1年以上、ローランド・ベルガーはコンサル未経験なら他業種で3年以上、BCGは社会人歴7年未満と7年以上で応募する求人を分けています。Strategy&は第二新卒を含めて通年で採用すると記載しています。",
  },
  {
    q: "戦略コンサルの選考ではケース面接がありますか？",
    a: "BCG・ローランド・ベルガーは公式採用ページでケース面接を複数回行うと記載しています。BCGは平均で4〜5回（Associate/Senior Associateは4回程度）と案内しています。ドリームインキュベータはポジションによってケース面接を行うとしています。",
  },
  {
    q: "英語力やMBAは必要ですか？",
    a: "ローランド・ベルガーはTOEICの点数条件を設けていないと記載し、ドリームインキュベータは語学を入社時の要件としていません。BCGはコンサルティング経験や資格を不問としています。ローランド・ベルガーやドリームインキュベータのように、MBA取得者・在学者向けの採用を設けているファームもあります。",
  },
  {
    q: "戦略コンサルの年収はいくらですか？",
    a: "当サイトが確認した7ファームの中途採用ページに年収の金額を記載しているところはありませんでした。上場しているドリームインキュベータの有価証券報告書では、提出会社の平均年間給与は1,220.8万円（第26期・平均34.61歳）です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  ...FIRMS.map((f) => ({ label: `${f.name} 公式採用ページ`, url: f.url })),
  { label: "BCG 中途採用 Consultant（JPN）", url: "https://careers.bcg.com/jp/ja/job/56289/Consultant-JPN" },
  { label: "ローランド・ベルガー よくある質問", url: "https://www.rolandberger.com/ja/join/your-application/faq" },
  { label: "ローランド・ベルガー 日本オフィス", url: "https://www.rolandberger.com/ja/locations/japan/start" },
  { label: "ドリームインキュベータ よくある質問", url: "https://www.dreamincubator.co.jp/careers/faq/" },
  { label: "ドリームインキュベータ 有価証券報告書 第26期（EDINET S100YD1A）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YD1A.pdf" },
  { label: "経営共創基盤 会社概要", url: "https://www.igpi.co.jp/company/" },
  { label: "経営共創基盤 キャリアパス", url: "https://www.igpi.co.jp/recruit/career-path" },
  { label: "コーポレイト ディレクション 会社概要", url: "https://www.cdi-japan.co.jp/company/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "戦略コンサルへの転職" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            戦略コンサルへの転職｜7ファームの中途採用の応募資格・選考を公式採用ページで比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "7ファーム", l: "公式採用ページで確認したファーム" },
              { v: "1年〜", l: "最も短い実務経験の目安（カーニー）" },
              { v: "0社", l: "中途採用ページに年収額を記載" },
              { v: "1,220.8万円", l: "ドリームインキュベータの平均年間給与（有報）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            戦略コンサルティングファームの中途採用は、<strong>4年制大学卒以上と一定の実務経験</strong>を条件とし、コンサル経験は問わないファームが多くなっています。
            当サイトが確認した7ファームでは、必要な実務経験の目安はカーニーの1年以上からローランド・ベルガー（未経験の場合）の3年以上までで、選考では書類選考のあとケース面接を複数回行うファームが中心です。
            年収を中途採用ページに記載しているファームはありませんでした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各ファームの公式採用ページとEDINETで確認しています。マッキンゼー・アンド・カンパニーとベイン・アンド・カンパニーは、当サイトの環境から公式採用ページの内容を確認できなかったため掲載していません。
          </p>
        </div>

        <h2>7ファームの中途採用の応募資格と選考</h2>
        <div className="space-y-4 mb-4">
          {FIRMS.map((f) => (
            <div key={f.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-3">{f.name}</h3>
              <dl className="text-sm text-text-secondary leading-relaxed grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-x-4 gap-y-1">
                <dt className="font-bold">実務経験</dt><dd>{f.exp}</dd>
                <dt className="font-bold">学歴・その他</dt><dd>{f.edu}</dd>
                <dt className="font-bold">選考</dt><dd>{f.process}</dd>
                <dt className="font-bold">給与</dt><dd>{f.pay}</dd>
                <dt className="font-bold">規模</dt><dd>{f.size}</dd>
              </dl>
              {f.note && <p className="text-xs text-text-muted mt-2">※{f.note}</p>}
              <p className="text-xs mt-2"><a href={f.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用ページ</a></p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※{CHECKED}時点の各ファームの公式採用ページ・FAQの記載です。募集状況や条件は変わることがあります。</p>

        <h2>比べて分かること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "実務経験の目安はファームで違う", d: "カーニーは1年以上、ローランド・ベルガーはコンサル未経験なら3年以上、BCGは社会人歴7年を境に応募する求人を分けています。Strategy&は第二新卒も通年採用の対象としています。社会人経験の浅い方の選択肢は第二新卒でコンサルに転職できるかのページでも整理しています。" },
            { t: "ケース面接は複数回が中心", d: "BCGは平均4〜5回、ローランド・ベルガーは「複数回」と記載しています。CDIのように1次面接のあと担当のManaging Directorを選んで選考に進む独自の形式もあります。" },
            { t: "語学・MBAは必須ではないファームが多い", d: "ローランド・ベルガーはTOEICの点数条件を設けておらず、ドリームインキュベータは語学を入社時の要件にしていません。BCGはコンサルティング経験や資格を不問としています。" },
            { t: "年収は公表されていない", d: "確認した7ファームはいずれも中途採用ページに年収額を載せていません。上場しているドリームインキュベータの有価証券報告書が、公表された数少ない給与の数字です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>有価証券報告書で見る給与：ドリームインキュベータ</h2>
        <p className="mb-10">
          ドリームインキュベータの有価証券報告書（第26期・2026年3月期・EDINET S100YD1A）では、提出会社の従業員は198名、平均年齢34.61歳、平均勤続年数3.76年、<strong>平均年間給与12,208千円</strong>（賞与と基準外賃金を含む）です。
          ビジネスプロデュース部門以外の従業員も含む平均で、コンサルタントだけの値ではありません。コンサルティング業界全体の転職エージェントの比較は<Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link>にまとめています。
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
          <li><Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link></li>
          <li><Link href="/review/remedy/" className={link}>リメディの口コミ・評判（コンサル・M&amp;Aの転職支援）</Link></li>
          <li><Link href="/review/movin/" className={link}>ムービン・ストラテジック・キャリアの評判（決算資料で見る転職支援人数）</Link></li>
          <li><Link href="/knowledge/consul-jigyo-kaisha-tenshoku/" className={link}>コンサルから事業会社への転職</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/kpmg-consulting-nenshu/" className={link}>KPMGコンサルティングの年収</Link></li>
          <li><Link href="/knowledge/fudosan-fund-tenshoku/" className={link}>不動産ファンドへの転職</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-nenshu-3000man/" className={link}>公認会計士で年収3000万円は可能か</Link></li>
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
