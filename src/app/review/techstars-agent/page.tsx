import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/techstars-agent/" },
  title: "TechStars Agentはどんな転職エージェント？公式の定着率98.6%の根拠とコンサルタント9名の経歴【2026年12月】",
  description:
    "ITエンジニア専門の転職エージェント「TechStars Agent」の公式サイトに載っている実績値を、注記の数字から計算し直しました。定着率98.6%の根拠（入社1,176名・早期退職16名）、取引社数・求人数の表記の違い、紹介されているコンサルタント9名の職歴を確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "TechStars Agentはどんな転職エージェント？公式の実績値とコンサルタントの経歴を確認",
    description: "公式サイトの実績値を注記から計算し直し、コンサルタント9名の職歴を分類しています。",
  },
};

const CHECKED = "2026年12月28日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 公式サイト「コンサルタントご紹介」に掲載された9名（代表取締役を除く）の職歴の記載を当サイトで分類（2026年12月28日）
const CONSULTANTS: [string, string, string][] = [
  ["田中 健太（事業部長）", "エンジニアからエージェント、事業責任者へ", "あり"],
  ["山田 優紀（マネージャー）", "伊藤忠テクノソリューションズでインフラ構築のPL", "あり"],
  ["渡辺 大樹（マネージャー）", "SES・NTTデータグループでインフラSE（約5年）", "あり"],
  ["木戸脇 圭", "人材業界でITエンジニア特化の転職支援", "記載なし"],
  ["魚島 悠", "NTTドコモで開発・インフラエンジニア、上場企業で中途採用人事", "あり"],
  ["坂本 陵哉", "Web・ITシステム受託会社でPM（約4年）", "あり"],
  ["早川 佳奈", "アパレル・FPを経て人材業界", "記載なし"],
  ["見方 晃平", "みずほ証券で個人・法人営業", "記載なし"],
  ["内田 真太郎", "営業アウトソーシング企業でtoC営業", "記載なし"],
];

const faq = [
  { q: "TechStars Agentの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトには利用者の声が掲載されていますが、運営会社が選んで載せたものです。当サイトでは公式の実績値の根拠を確かめ、定着率98.6%は入社1,176名のうち入社後3か月未満の退職者16名を除いた割合であること、TechStars AgentとSalesStars Agentの合算値であることを確認しました。" },
  { q: "運営会社はどこですか？", a: "株式会社Branding Career（2023年9月設立・東京都渋谷区）です。会社概要によると、株式会社TWOSTONE&Sonsのグループ会社で、同グループにはフリーランス向けのMidworksなどがあります。" },
  { q: "利用料はかかりますか？", a: "公式サイトのよくある質問で、キャリア相談は無料と回答しています。" },
  { q: "首都圏以外に住んでいても利用できますか？", a: "公式サイトのよくある質問では、フルリモートの求人もあるため、国内に住んでいる方（引っ越し予定を含む）であれば紹介できると回答しています。" },
  { q: "年収はどのくらい上がりますか？", a: "公式サイトのよくある質問では、同社経由で転職した方の平均年収アップ額は職種によって異なり、50〜100万円としています。集計期間や対象者の範囲は記載されていません。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "TechStars Agent 公式サイト（実績値の注記・コンサルタント紹介・よくある質問）", url: "https://branding-career.co.jp/tech-stars/" },
  { label: "株式会社Branding Career 会社概要（設立・所在地・グループ会社）", url: "https://branding-career.co.jp/about-us" },
  { label: "株式会社Branding Career トップページ", url: "https://branding-career.co.jp/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "TechStars Agent" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">TechStars Agentはどんな転職エージェント？公式の実績値の根拠とコンサルタント9名の経歴を確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "98.6%", l: "入社後定着率（入社1,176名・2サービス合算）" },
              { v: "16名", l: "入社後3か月未満の退職者（公式の注記）" },
              { v: "2,100社以上", l: "取引社数（2026年1月時点・公式）" },
              { v: "5/9名", l: "IT実務の職歴が書かれたコンサルタント" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">TechStars Agentは、株式会社Branding Career（TWOSTONE&Sonsグループ）が運営する<strong>IT・Web業界のエンジニア専門の転職エージェント</strong>です。公式サイトの「定着率98.6%」は、<strong>入社1,176名のうち入社後3か月未満の退職者16名</strong>という注記から計算した値で、営業職向けのSalesStars Agentとの<strong>合算</strong>です。紹介されているコンサルタント9名のうち、<strong>5名の職歴にSE・エンジニア・PMの経験</strong>が書かれています。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの記載を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>TechStars Agentの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社Branding Career（2023年9月設立・東京都渋谷区渋谷2-22-3 渋谷東口ビル6F）"],
            ["グループ", "株式会社TWOSTONE&Sons（親会社）のグループ会社"],
            ["対象", "IT・Web業界のエンジニア（申込フォームの職業はエンジニア・技術職、Web・ゲームのクリエイティブ職、企画・マーケティング職）"],
            ["利用料", "無料（公式のよくある質問）"],
            ["対応地域", "国内在住であれば紹介可能（フルリモート求人あり・公式のよくある質問）"],
            ["支援の形", "1人の担当者が求人企業と求職者の双方を担当する両面型（公式の説明）"],
            ["面接対策", "基本サービスとして提供・模擬面接も実施（公式のよくある質問）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※TechStars Agent公式サイト・株式会社Branding Career会社概要（{CHECKED}確認）。サービスページと会社概要には、有料職業紹介事業の許可番号の記載は見当たりませんでした。</p>

        <h2>公式の実績値を注記から確かめる</h2>
        <p className="mb-4">公式サイトのトップに掲げられた実績値と、その注記の内容を並べると次のとおりです。</p>
        <Table
          head={["公式の表示", "注記・同じページ内の別の記載", "当サイトの確認"]}
          align="lll"
          rows={[
            ["入社後定着率98.6%", "入社1,176名に対し16名の早期退職者（入社後3か月未満の退職者）。TechStars Agent・SalesStars Agentの実績の合算", "（1,176−16）÷1,176＝98.6%で一致。3か月未満の退職率は1.4%"],
            ["短期離職率0.45%", "「これまでの短期離職率は実績ベースで0.45%」（特徴の説明文）", "上の注記から計算した1.4%と一致せず、0.45%の集計期間・定義は記載なし"],
            ["お取引社数2,100社以上", "2026年1月時点・2サービスの合算", "「ご紹介求人例」の節には「1800社以上の求人企業」と記載"],
            ["求人数", "「1万件以上の求人から」（特徴の説明文）", "「ご紹介求人例」の節には「2万件以上」と記載"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※いずれもTechStars Agent公式サイトの同じページの記載（{CHECKED}確認）。計算は当サイトによるものです。</p>
        <p className="mb-10">
          定着率98.6%は注記の人数から再現できますが、エンジニア向けのTechStars Agentだけの値ではなく、営業職向けのSalesStars Agentとの合算です。また、「退職者」の範囲は入社後3か月未満に限られており、半年・1年といった期間での定着率は示されていません。
          短期離職率0.45%と取引社数・求人数は、同じページの中で異なる数字が併記されています。集計時点や対象範囲の違いによるものと考えられますが、ページ上では説明されていないため、当サイトでは注記に人数が書かれている定着率のみを主な数字として扱っています。
        </p>

        <h2>紹介されているコンサルタント9名の職歴</h2>
        <p className="mb-4">公式サイトは「技術の分かるコンサルタントが一気通貫でサポート」としています。「コンサルタントご紹介」に掲載された9名（代表取締役を除く）の職歴の記載を分類しました。</p>
        <Table head={["コンサルタント", "職歴の記載（要約）", "IT実務の経験の記載"]} align="lll" rows={CONSULTANTS} />
        <p className="text-xs text-text-muted mb-4">※公式サイトのコンサルタント紹介の記載を当サイトで要約（{CHECKED}確認）。「IT実務の経験」は、SE・エンジニア・PMとしての勤務が書かれている場合を「あり」としました。</p>
        <p className="mb-10">
          9名中5名の職歴に、SE・エンジニア・PMとしての勤務が書かれています。残る4名は人材業界・金融・営業などの出身です。申込フォームでは担当を希望するコンサルタントを選べるため、技術面の相談を重視する場合は、職歴を見て希望を出すことができます。
          なお、代表取締役CEOの佐地良太氏はリクルート出身で、2023年に事業譲渡によりTWOSTONE&Sonsに参画したと会社概要に記載されています。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>実績値は2サービスの合算</strong>：定着率・取引社数はSalesStars Agentとの合算です。エンジニアの転職に限った数字は公表されていません。</li>
          <li><strong>公開求人の一覧はない</strong>：公式サイトには求人例が4件載っているのみで、求人一覧や検索のページは見当たりませんでした。求人の数や条件は面談で確認する形です。登録前に求人を比べたい場合は、<Link href="/review/levtech/" className={link}>レバテックキャリア</Link>など求人検索ができるサービスと併用してください。</li>
          <li><strong>グループのフリーランス支援</strong>：同じグループの<Link href="/review/midworks/" className={link}>Midworks</Link>は、フリーランスエンジニア向けのサービスです。正社員とフリーランスのどちらにするか迷っている場合は、両方の条件を比べられます。</li>
        </ul>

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
          <li><Link href="/review/midworks/" className={link}>Midworksの解説</Link></li>
          <li><Link href="/review/levtech/" className={link}>レバテックキャリアの解説</Link></li>
          <li><Link href="/review/geekly/" className={link}>ギークリーの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
