import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/movin/" },
  title: "ムービン・ストラテジック・キャリアの評判は？決算資料で見る転職支援人数・成約単価・アドバイザー数【2026年12月】",
  description:
    "ムービン・ストラテジック・キャリアの評判を、上場企業として開示している決算説明資料・IR情報で確認しました。四半期の転職支援人数、1件あたりの平均成約単価、キャリアアドバイザー数、登録者数と、公式サイトの実績表記の根拠を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ムービン・ストラテジック・キャリアの評判は？決算資料で確認",
    description: "決算説明資料とIR情報から、転職支援人数・成約単価・アドバイザー数の推移を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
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

const faq = [
  { q: "ムービン・ストラテジック・キャリアの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。会社が開示している2026年12月期第3四半期の決算説明資料では、第3四半期の転職支援人数（入社人数）が前年同期比44.8%増で過去最高水準とされています。グラフから読み取ると、四半期あたり約410人です。" },
  { q: "ムービンはどんな人に向いていますか？", a: "コンサルティングファームへの転職を考えている人です。公式サイトは、コンサル未経験者の割合を約83%と表示しており、異業界・異業種からの転職が中心としています。コンサル経験者向けの求人や、コンサルから事業会社への転職の求人も扱っています。" },
  { q: "「コンサル転職支援実績30年連続No.1」の根拠は何ですか？", a: "公式サイトでは「厚生労働省 職業安定局よりコンサル特化型転職エージェント支援実績数比較」と注記しています。比較の対象はコンサル特化型の転職エージェントで、大手の総合型エージェントを含む順位ではない点に注意してください。" },
  { q: "ムービンの運営会社はどんな会社ですか？", a: "株式会社ムービン・ストラテジック・キャリア（東京都港区赤坂）です。創業は1996年、設立は2000年12月25日で、東京証券取引所グロース市場に上場しています（証券コード421A）。有料職業紹介事業の許可番号は13-ユ-040418です。" },
  { q: "利用に費用はかかりますか？", a: "求職者は無料で利用できます。人材紹介会社は採用した企業から紹介手数料を受け取る仕組みで、決算説明資料では転職支援1件あたりの平均成約単価（企業が支払う手数料の平均）が2026年12月期は約430万円（グラフの読み取り）と示されています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "ムービン・ストラテジック・キャリア 2026年12月期 第3四半期決算説明資料（2026年11月11日）", url: "https://contents.xj-storage.jp/xcontents/AS09259/e34e5d34/ec23/4eff/b4a9/1b59fc4a33ed/140120261111573195.pdf" },
  { label: "ムービン・ストラテジック・キャリア IR「数字で見るムービン グループ」", url: "https://corp.movin.co.jp/ir/number.html" },
  { label: "ムービン 公式サイト（実績の表記と注記）", url: "https://www.movin.co.jp/" },
  { label: "ムービン 会社概要（許可番号・上場区分）", url: "https://www.movin.co.jp/howtouse/movin.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "ムービン・ストラテジック・キャリアの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ムービン・ストラテジック・キャリアの評判は？決算資料で見る転職支援人数・成約単価・アドバイザー数</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "+44.8%", l: "2026年7〜9月の転職支援人数（前年同期比）" },
              { v: "約410人", l: "同じ四半期の転職支援人数（グラフの読み取り）" },
              { v: "161人", l: "キャリアアドバイザー数（2026年11月1日）" },
              { v: "12.4万人", l: "自社の求職者データベース登録者数" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">ムービン・ストラテジック・キャリアは、1996年創業の<strong>コンサルティング業界に特化した転職エージェント</strong>で、東証グロース市場に上場しています。決算説明資料によると、2026年7〜9月の転職支援人数は<strong>前年同期比44.8%増で過去最高水準</strong>、キャリアアドバイザーは2025年末の106人から2026年11月1日の161人に増えています。担当者が増えている時期のため、担当者による経験の差には注意が必要です。</p>
          <p className="text-xs text-text-muted mt-3">2026年12月期第3四半期決算説明資料（2026年11月11日）、IR情報、公式サイトを{CHECKED}に確認しました。グラフに数値の記載がない項目は、当サイトが目盛りから読み取った目安です。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>ムービンの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社ムービン・ストラテジック・キャリア（東京都港区赤坂・東証グロース 421A）"],
            ["創業・設立", "創業1996年、設立2000年12月25日"],
            ["有料職業紹介の許可番号", "13-ユ-040418"],
            ["対象", "戦略・総合・IT・金融・組織人事系のコンサルティングファームへの転職、コンサル経験者の転職"],
            ["顧客企業数", "2,200社以上"],
            ["コンサル未経験者の割合", "約83%（公式サイトの表示）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※会社概要・IR「数字で見るムービン グループ」・公式サイト（{CHECKED}確認）。</p>

        <h2>決算資料で見る事業の規模</h2>
        <Table
          head={["指標", "数値", "時点・条件"]}
          align="lrl"
          rows={[
            ["売上高（2025年12月期）", "37.99億円", "前期比+59.1%"],
            ["売上高（2026年12月期 1〜9月）", "49.22億円", "前年同期比+73.8%"],
            ["営業利益（2026年12月期 1〜9月）", "24.43億円", "営業利益率49.6%"],
            ["転職支援人数（2026年7〜9月）", "約410人", "前年同期比+44.8%（人数はグラフの読み取り）"],
            ["1件あたりの平均成約単価", "約430万円", "2026年12月期（グラフの読み取り）。2023年12月期上期は約300万円"],
            ["キャリアアドバイザー数", "106人 → 139人 → 161人", "2025年12月期末 → 2026年9月末 → 2026年11月1日"],
            ["アドバイザー1人あたり売上高", "月441万円", "2026年12月期 1〜9月（2025年12月期は月357万円）"],
            ["求職者データベース登録者数", "12.4万人", "2026年9月末・前年同期比+14.8%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※2026年12月期第3四半期決算説明資料・IR情報（{CHECKED}確認）。平均成約単価は採用企業が支払う紹介手数料の1件あたりの平均で、求職者が支払う金額ではありません。</p>
        <p className="mb-10">
          転職支援人数は、2025年7〜9月の約285人から2026年7〜9月の約410人に増えました（いずれもグラフの読み取り）。1件あたりの平均成約単価は2023年から上がり続け、資料ではAIコンサルの需要に伴う人材ニーズの拡大で採用市場の需給が引き締まっていると説明しています。
          成約単価は採用される人の年収におおむね連動するため、年収水準の高いポジションへの紹介が増えていることがうかがえます。キャリアアドバイザーは当初計画の150人を上回る161人に増えており、会社は来期に向けてさらに増やす方針です。
        </p>

        <h2>公式サイトの実績表記の読み方</h2>
        <Table
          head={["表記", "注記・条件"]}
          align="ll"
          rows={[
            ["コンサル転職支援実績30年連続No.1", "「厚生労働省 職業安定局よりコンサル特化型転職エージェント支援実績数比較」と注記。比較対象はコンサル特化型"],
            ["人気コンサルへの支援数1.2万人以上", "BCG・デロイトなどへの支援数として表示"],
            ["マッキンゼー・BCGで毎年1位か2位、デロイト トーマツで10年以上1位", "IR情報の表示。他社との比較方法の詳細は記載なし"],
            ["最高年収オファー額 年収1億円", "公式サイトの表示。条件の詳細は記載なし"],
          ]}
        />
        <p className="mb-10">
          実績の多くは会社自身の表示で、比較の対象や方法の詳細が書かれていない項目もあります。「No.1」の表記はコンサル特化型の中での比較である点を前提に読み、ほかのエージェントと併用して求人を比べることをおすすめします。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>コンサル以外の求人は限られる</strong>：事業会社の求人も扱いますが、中心はコンサルティングファームです。事業会社を広く比べたい場合は総合型のエージェントとの併用が向いています。</li>
          <li><strong>担当者の増加期</strong>：キャリアアドバイザーは2025年末から10か月で約5割増えました。会社は生成AIの活用で新人もベテランと同等の支援ができるとしていますが、面談で担当者の経験年数や得意なファームを確認すると安心です。</li>
          <li><strong>選考対策</strong>：ケース面接の対策や業界の基礎知識は、当サイトの<Link href="/knowledge/senryaku-consul-tenshoku/" className={link}>戦略コンサルへの転職</Link>と<Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link>もご覧ください。</li>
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
          <li><Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判</Link></li>
          <li><Link href="/review/myvision/" className={link}>MyVisionの評判</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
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
