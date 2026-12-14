import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "侍エンジニアの評判・料金は？Webエンジニア転職コースの料金表・給付金・返金条件を公式情報で確認【2026年12月】";
const OFFICIAL = "https://www.sejuku.net/";
const CHECKED = "2026年12月14日";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "侍エンジニア(SAMURAI ENGINEER)のWebエンジニア転職コースの料金(税込・入学金込み)、専門実践教育訓練給付金、50歳以上の5%OFF、契約内容の通知から8日以内の全額返金とクーリング・オフの扱いを、公式サイトと特定商取引法に基づく表記で確認しました。",
  alternates: { canonical: "/review/samurai-engineer/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "侍エンジニアの評判・料金は？料金表・給付金・返金条件を公式情報で確認【2026年12月】",
    description: "マンツーマン指導のプログラミングスクール侍エンジニアの料金・給付金・返金条件を、公式サイトの表示にもとづいて整理しています。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/samurai-engineer/" },
  inLanguage: "ja",
};

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

// Webエンジニア転職コース 料金（税込・合計＝受講料＋入学金99,000円）「リスキリングを通じたキャリアアップ支援事業」の表
const PRICES = [
  { k: "16週間", total: 728000 },
  { k: "24週間", total: 924000 },
  { k: "36週間", total: 1143500 },
  { k: "集中8週間", total: 497000, note: "給付金で最大316,272円支給・実質180,728円（公式表記）" },
  { k: "集中12週間", total: 698000 },
  { k: "集中18週間", total: 924000 },
];

const faqData = [
  {
    q: "侍エンジニアの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミや評点の集計は掲載していません。公式サイトでは、転職保証コースについて、所定の学習完了および転職活動をした方の転職成功率99%・平均年収65万円アップ(2021年1月〜2022年6月集計)を公表しています。対象を絞った公式の自社集計であるため、無料カウンセリングで条件を確認することをおすすめします。",
  },
  {
    q: "Webエンジニア転職コースの料金はいくらですか？",
    a: "公式の料金表(税込・受講料と入学金99,000円の合計)では、16週間728,000円、24週間924,000円、36週間1,143,500円、集中8週間497,000円、集中12週間698,000円、集中18週間924,000円です(2026年12月14日確認)。",
  },
  {
    q: "給付金は使えますか？",
    a: "公式サイトには、厚生労働省の専門実践教育訓練給付金の認定を受けており、受講料(税込)の最大80%(最大64万円)が支給される旨の記載があります。集中8週間は給付金で最大316,272円支給・実質180,728円と表示されています。支給の可否と金額は、コースとご本人の受給資格によって異なるため、ハローワークで受給資格を確認してください。",
  },
  {
    q: "途中で解約したら返金されますか？クーリング・オフはできますか？",
    a: "特定商取引法に基づく表記では、契約内容の通知から8日以内の解約は全額返金(SAMURAI ENGINEER全額返金保証制度)とされています。一方で、クーリング・オフの適用はないと明記されています。8日を過ぎた解約は、利用約款に従い所定の解約手数料がかかります(2026年12月14日確認)。",
  },
  {
    q: "転職できなかった場合は返金されますか？",
    a: "公式サイトでは、転職保証コースで内定が出なかった場合は全額返金としています。適用には条件があるため、申し込み前に利用約款と無料カウンセリングで対象条件を確認してください。",
  },
  {
    q: "50歳以上でも受講できますか？割引はありますか？",
    a: "公式サイトに50歳以上向けの優待プログラムがあり、全コース一律5%OFFと案内されています(2026年12月14日確認)。",
  },
  {
    q: "侍エンジニアの運営会社はどこですか？",
    a: "公式トップのお知らせによると、2026年10月1日に株式会社SAMURAIはオープンアップITエンジニアへ事業統合しました。特定商取引法に基づく表記の事業者は株式会社オープンアップITエンジニア(設立1999年8月6日・代表取締役社長 吉田周平)です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "侍エンジニア（SAMURAI ENGINEER）公式サイト", url: "https://www.sejuku.net/" },
  { label: "侍エンジニア Webエンジニア転職コース", url: "https://lp.sejuku.net/web-job-change_ss/" },
  { label: "侍エンジニア 50歳以上 優待プログラム", url: "https://www.sejuku.net/courses/sdgs/senior/" },
  { label: "侍エンジニア 特定商取引法に基づく表記", url: "https://www.sejuku.net/corp/legal" },
  { label: "株式会社オープンアップITエンジニア 会社概要", url: "https://www.openupitengineer.co.jp/company/overview/" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

function OfficialCta({ heading, note }: { heading: string; note: string }) {
  return (
    <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15 text-center">
      <p className="font-bold text-navy mb-2">{heading}</p>
      <p className="text-xs text-text-muted mb-4">{note}</p>
      <a
        href={OFFICIAL}
        target="_blank"
        rel="nofollow noopener"
        className="inline-flex items-center rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:opacity-90"
      >
        侍エンジニアの公式サイトを見る
      </a>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "侍エンジニアの評判・料金" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">{TITLE}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "728,000円", l: "Webエンジニア転職コース 16週間（税込・入学金込み）" },
              { v: "最大80%", l: "専門実践教育訓練給付金の支給率（最大64万円・条件あり）" },
              { v: "8日以内", l: "契約内容の通知から8日以内の解約は全額返金" },
              { v: "5%OFF", l: "50歳以上の優待プログラム（全コース一律）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            侍エンジニア(SAMURAI ENGINEER)は、マンツーマン指導を専門とするプログラミングスクールです。公式サイトでは「日本初のマンツーマン専門」と自称し、2013年の創業以来マンツーマンに特化しているとしています。
            一人の現役エンジニア講師が卒業までサポートし、講師とは別に学習コーチが付きます。
            <strong>Webエンジニア転職コースの料金は税込497,000円〜1,143,500円(入学金99,000円込み)</strong>で、専門実践教育訓練給付金の対象とされています。
            契約内容の通知から8日以内の解約は全額返金ですが、クーリング・オフの適用はありません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・特定商取引法に基づく表記・運営会社の会社概要で確認した内容です。当サイトでは口コミ・評点・数値の創作は行っていません。
          </p>
        </div>

        <OfficialCta heading="侍エンジニアの無料カウンセリング" note="公式サイトに移動します。料金・給付金の対象条件はカウンセリングでご確認ください。" />

        <h2>侍エンジニアの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービス名</th><td className={td}>侍エンジニア(SAMURAI ENGINEER)。マンツーマン専門のプログラミングスクール</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社オープンアップITエンジニア(設立1999年8月6日・代表取締役社長 吉田周平)。2026年10月1日に株式会社SAMURAIが同社へ事業統合(公式トップのお知らせ)</td></tr>
              <tr><th className={th}>指導体制</th><td className={td}>一人の現役エンジニア講師が卒業までサポート＋講師とは別に学習コーチ。転職保証コースではキャリアアドバイザーも付きます</td></tr>
              <tr><th className={th}>受講生</th><td className={td}>受講生の90%が未経験者(フリーランスコースの説明・公式)</td></tr>
              <tr><th className={th}>給付金</th><td className={td}>厚生労働省の専門実践教育訓練給付金の認定を受け、受講料(税込)の最大80%(最大64万円)が支給される旨の記載(条件はコース・本人の受給資格による)</td></tr>
              <tr><th className={th}>割引</th><td className={td}>50歳以上 優待プログラム：全コース一律5%OFF</td></tr>
              <tr><th className={th}>返金</th><td className={td}>契約内容の通知から8日以内の解約は全額返金。クーリング・オフの適用なし／転職保証コースは内定が出なかった場合に全額返金</td></tr>
              <tr><th className={th}>相談</th><td className={td}>無料カウンセリングあり</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">出典：侍エンジニア公式サイト・特定商取引法に基づく表記、株式会社オープンアップITエンジニア 会社概要({CHECKED}確認)。</p>

        <h2>Webエンジニア転職コースの内容と料金表</h2>
        <p>
          Webエンジニア転職コースでは、PHP・Python・Javaから1つを選び、HTML/CSS・JavaScript・MySQL・Laravel・Gitは共通で学びます。
          カリキュラムは、基礎(1〜2か月)→応用(3か月目)→模擬案件(4か月目)→オリジナルアプリ(5〜6か月目)の順に進みます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">受講期間</th>
                <th className="p-3 text-right">料金（税込・入学金込み）</th>
                <th className="p-3 text-left rounded-tr-lg">備考</th>
              </tr>
            </thead>
            <tbody>
              {PRICES.map((p) => (
                <tr key={p.k} className="border-b border-gray-100">
                  <td className="p-3">{p.k}</td>
                  <td className="p-3 text-right">{yen(p.total)}</td>
                  <td className="p-3">{p.note ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：侍エンジニア Webエンジニア転職コース(<a href="https://lp.sejuku.net/web-job-change_ss/" target="_blank" rel="nofollow noopener" className="underline">lp.sejuku.net/web-job-change_ss/</a>)の「リスキリングを通じたキャリアアップ支援事業」の料金表、{CHECKED}確認。合計は受講料と入学金99,000円の合計です。期間限定のキャンペーン価格は時期によって変わるため、本表には含めていません。
        </p>
        <p className="mb-10">
          50歳以上の方は、優待プログラムで全コース一律5%OFFになると案内されています(<a href="https://www.sejuku.net/courses/sdgs/senior/" target="_blank" rel="nofollow noopener" className="text-teal underline">公式の優待プログラムページ</a>、{CHECKED}確認)。
          給付金・割引の併用可否や適用後の金額は、無料カウンセリングで確認することをおすすめします。
        </p>

        <h2>給付金を使う場合の注意点</h2>
        <p className="mb-10">
          公式サイトには、厚生労働省の専門実践教育訓練給付金の認定を受けており、受講料(税込)の最大80%(最大64万円)が支給される旨の記載があります。
          集中8週間の場合は「給付金で最大316,272円支給・実質180,728円」と表示されています。ただし、これは最大額を受け取った場合の金額で、支給の可否と金額は受講するコースとご本人の受給資格(雇用保険の加入期間など)によって異なります。
          受講開始前にハローワークで受給資格と手続きを確認してください。
        </p>

        <h2>返金・解約の条件（特定商取引法に基づく表記より）</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "8日以内の解約は全額返金", d: "契約内容の通知から8日以内に解約した場合は全額返金されます(SAMURAI ENGINEER全額返金保証制度)。" },
            { t: "クーリング・オフの適用はなし", d: "特定商取引法に基づく表記で、クーリング・オフの適用はないと明記されています。8日以内の全額返金はクーリング・オフではなく、スクール独自の制度です。" },
            { t: "8日を過ぎた解約", d: "利用約款に従い、所定の解約手数料がかかったうえで解約となります。解約手数料の額は申し込み前に利用約款でご確認ください。" },
            { t: "転職保証コースの全額返金", d: "転職保証コースでは、内定が出なかった場合は全額返金と案内されています。適用条件は利用約款・無料カウンセリングでご確認ください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">出典：侍エンジニア 特定商取引法に基づく表記(<a href="https://www.sejuku.net/corp/legal" target="_blank" rel="nofollow noopener" className="underline">sejuku.net/corp/legal</a>)、{CHECKED}確認。</p>

        <h2>公式が公表している転職保証コースの実績</h2>
        <p className="mb-10">
          公式サイトでは、転職保証コースについて、所定の学習完了および転職活動をした方の転職成功率99%・平均年収65万円アップ(2021年1月〜2022年6月集計)を公表しています。
          公式の自社集計で、分母は「所定の学習を完了し、転職活動をした方」に限られています。途中でやめた方は含まれないため、受講を始めた方全体の結果を示す数値ではない点にご留意ください。
        </p>

        <h2>侍エンジニアが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>未経験からWebエンジニアを目指し、マンツーマンの指導を受けながら学びたい方</li>
              <li>受講期間を16週間〜36週間、または集中型の8〜18週間から選びたい方</li>
              <li>専門実践教育訓練給付金の受給資格がある方</li>
              <li>50歳以上で、優待プログラム(5%OFF)を使える方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>厚生労働省に公開された修了者数・就職者数で比べたい方 →<Link href="/review/techcamp/" className="text-teal underline">テックキャンプ</Link></li>
              <li>受講料をかけずに未経験可の求人を探したい方 →<Link href="/type/inexperienced/" className="text-teal underline">未経験向けの転職エージェント</Link>・<Link href="/review/unison-career/" className="text-teal underline">ユニゾンキャリア</Link></li>
              <li>すでにエンジニアの実務経験がある方 →<Link href="/review/kikkake-agent/" className="text-teal underline">キッカケエージェント</Link>・<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link></li>
            </ul>
          </div>
        </div>

        <h2>侍エンジニア よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-6">
          侍エンジニアは、現役エンジニア講師と学習コーチが付くマンツーマン専門のプログラミングスクールです。Webエンジニア転職コースの料金は税込497,000円〜1,143,500円(入学金込み)で、専門実践教育訓練給付金の対象とされています。
          契約内容の通知から8日以内の解約は全額返金ですが、クーリング・オフの適用はなく、8日を過ぎると解約手数料がかかります。申し込み前に、無料カウンセリングで給付金の受給資格と返金条件を確認することをおすすめします。
        </p>

        <OfficialCta heading="侍エンジニアの公式サイトで料金・コースを確認する" note="公式サイトに移動します。" />

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/techcamp/" className="text-teal font-bold hover:underline">テックキャンプの評判</Link></li>
          <li><Link href="/type/inexperienced/" className="text-teal font-bold hover:underline">未経験向け転職エージェントの比較</Link></li>
          <li><Link href="/type/it-engineer/" className="text-teal font-bold hover:underline">ITエンジニアにおすすめの転職エージェント</Link></li>
          <li><Link href="/review/kikkake-agent/" className="text-teal font-bold hover:underline">キッカケエージェントの評判・特徴</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
