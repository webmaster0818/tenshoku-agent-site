import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "ゲーム会社の売上高ランキング【有価証券報告書】任天堂など上場9社とゲーム事業だけの売上比較・平均年収",
  description:
    "ゲームを主な事業とする上場9社の連結売上高を有価証券報告書の原本でランキングしました。1位は任天堂 2兆3,130億円、2位バンダイナムコHD 1兆3,482億円、3位コナミグループ 4,936億円です。ソニーを含むゲーム事業だけの売上高と平均年収も掲載しています。",
  alternates: { canonical: "/company/game-uriage/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ゲーム会社の売上高ランキング【有価証券報告書】上場9社",
    description: "ゲームを主な事業とする上場9社の連結売上高と、ゲーム事業だけの売上高を有価証券報告書の記載値で比較しています。",
  },
};

const CHECKED = "2026年12月16日";
const PDF = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;
const link = "text-teal font-bold hover:underline";
const oku = (m: number) => {
  const v = Math.floor(m / 100);
  return v >= 10000 ? `${Math.floor(v / 10000)}兆${(v % 10000).toLocaleString("ja-JP")}億円` : `${v.toLocaleString("ja-JP")}億円`;
};
const growth = (a: number, b: number) => {
  const g = (a / b - 1) * 100;
  return `${g >= 0 ? "+" : ""}${g.toFixed(1)}%`;
};

// 有価証券報告書「主要な経営指標等の推移」連結の売上高・売上収益（百万円）。2026-12-16にEDINETの原本で確認
const ranking = [
  { name: "任天堂", code: "7974", slug: "nintendo", sales: 2313051, prev: 1164922, term: "2026年3月期", id: "S100Y9NX", date: "2026年6月25日" },
  { name: "バンダイナムコホールディングス", code: "7832", slug: "bandai-namco", sales: 1348246, prev: 1241513, term: "2026年3月期", id: "S100YBXE", date: "2026年6月16日" },
  { name: "コナミグループ", code: "9766", slug: "konami", sales: 493677, prev: 421602, term: "2026年3月期", id: "S100YKX5", date: "2026年6月26日" },
  { name: "セガサミーホールディングス", code: "6460", slug: "sega-sammy", sales: 487542, prev: 428948, term: "2026年3月期", id: "S100YD3K", date: "2026年6月17日" },
  { name: "ネクソン", code: "3659", slug: "", sales: 475102, prev: 446211, term: "2025年12月期", id: "S100XSM4", date: "2026年3月24日" },
  { name: "スクウェア・エニックス・ホールディングス", code: "9684", slug: "", sales: 297661, prev: 324506, term: "2026年3月期", id: "S100YHJ4", date: "2026年6月23日" },
  { name: "カプコン", code: "9697", slug: "capcom", sales: 195365, prev: 169604, term: "2026年3月期", id: "S100YCGO", date: "2026年6月16日" },
  { name: "ガンホー・オンライン・エンターテイメント", code: "3765", slug: "", sales: 93242, prev: 103600, term: "2025年12月期", id: "S100XRW5", date: "2026年3月19日" },
  { name: "コーエーテクモホールディングス", code: "3635", slug: "koei-tecmo", sales: 88393, prev: 83150, term: "2026年3月期", id: "S100YEES", date: "2026年6月19日" },
];

// セグメント情報などの外部顧客向け売上高（百万円）。区分の名前と範囲は会社ごとに異なる
const segment = [
  { name: "ソニーグループ", seg: "ゲーム＆ネットワークサービス分野", v: 4570053, total: 12479620, id: "S100YE2C" },
  { name: "任天堂", seg: "ゲーム専用機（ハード・ソフト）", v: 2239541, total: 2313051, id: "S100Y9NX" },
  { name: "バンダイナムコHD", seg: "デジタル事業", v: 470714, total: 1348246, id: "S100YBXE" },
  { name: "コナミグループ", seg: "デジタルエンタテインメント事業", v: 370225, total: 493677, id: "S100YKX5" },
  { name: "セガサミーHD", seg: "エンタテインメントコンテンツ事業", v: 326639, total: 487542, id: "S100YD3K" },
  { name: "スクウェア・エニックスHD", seg: "デジタルエンタテインメント事業", v: 172883, total: 297661, id: "S100YHJ4" },
  { name: "カプコン", seg: "デジタルコンテンツ事業", v: 144277, total: 195365, id: "S100YCGO" },
  { name: "MIXI", seg: "デジタルエンターテインメント事業", v: 83889, total: 171369, id: "S100YE1D" },
  { name: "コーエーテクモHD", seg: "エンタテインメント事業", v: 82239, total: 88393, id: "S100YEES" },
  { name: "ディー・エヌ・エー", seg: "ゲーム事業", v: 64176, total: 147700, id: "S100YLDV" },
];

// 有価証券報告書「従業員の状況」。持株会社は最大人員会社の値を優先（いずれも原本の記載値）
const pay = [
  { name: "カプコン", pay: 9852000, age: "38.1歳", n: 3593 },
  { name: "任天堂", pay: 9824708, age: "40.5歳", n: 3084 },
  { name: "バンダイナムコスタジオ（バンダイナムコHDの子会社）", pay: 9698000, age: "41.5歳", n: 982 },
  { name: "ネクソン", pay: 9104000, age: "40.1歳", n: 233 },
  { name: "コナミデジタルエンタテインメント（コナミグループの子会社）", pay: 8890699, age: "39.8歳", n: 2063 },
  { name: "セガ（セガサミーHDの子会社）", pay: 8830236, age: "40.8歳", n: 2540 },
  { name: "コーエーテクモゲームス（コーエーテクモHDの子会社）", pay: 8104320, age: "35.0歳", n: 1928 },
  { name: "スクウェア・エニックス（同HDの子会社）", pay: 7825997, age: "41.3歳", n: 3235 },
  { name: "ガンホー・オンライン・エンターテイメント", pay: 7570000, age: "41歳10か月", n: 459 },
];

const faqData = [
  {
    q: "ゲーム会社で売上高が一番多いのはどこですか？",
    a: "ゲームを主な事業とする上場9社では、任天堂の2兆3,130億円（2026年3月期）が最も多くなっています。ゲーム事業だけで比べると、ソニーグループのゲーム＆ネットワークサービス分野が4兆5,700億円（同期・外部顧客向け）で任天堂を上回ります。",
  },
  {
    q: "任天堂の売上高が約2倍に増えたのはなぜですか？",
    a: "有価証券報告書では、ゲーム専用機の売上高が前期の1兆835億円から2兆2,395億円へ約2.1倍に増えています（前期比+106.7%）。2025年6月に発売されたNintendo Switch 2を含む期で、ゲーム専用機の増加が全体の伸びのほとんどを占めます。",
  },
  {
    q: "サイバーエージェントやソニーがランキングに入っていないのはなぜですか？",
    a: "ゲーム以外の事業の売上高が大きく、会社全体の売上高で並べるとゲームの規模を表さないためです。ソニーグループ・MIXI・ディー・エヌ・エーは、ゲーム事業だけの売上高の表に掲載しました。サイバーエージェントは決算期が9月で、直近期の有価証券報告書を当サイトで確認できていないため、どちらの表にも含めていません。",
  },
  {
    q: "売上高が多いゲーム会社は年収も高いですか？",
    a: "必ずしも一致しません。売上高7位のカプコンの平均年間給与は985万2千円で、1位の任天堂（982万4,708円）とほぼ同じです。売上高6位のスクウェア・エニックスHDの事業会社は782万5,997円でした。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ゲーム会社の売上高ランキング【有価証券報告書】任天堂など上場9社とゲーム事業だけの売上比較・平均年収",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/game-uriage/" },
  inLanguage: "ja",
};
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ゲーム会社の売上高ランキング" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ゲーム会社の売上高ランキング【有価証券報告書】上場9社とゲーム事業だけの売上比較・平均年収
          </h1>
          <p className="text-text-secondary leading-relaxed">
            ゲームを主な事業とする上場9社の連結売上高は、<strong>1位 任天堂 {oku(2313051)}、2位 バンダイナムコホールディングス {oku(1348246)}、3位 コナミグループ {oku(493677)}</strong>です。
            各社がEDINETに提出した直近期の有価証券報告書の原本の値で並べています（{CHECKED}確認・億円未満切り捨て）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-3">
            会社全体の売上高には、玩具・遊技機・スポーツクラブなどゲーム以外の事業も含まれます。ゲーム事業だけで比べると、ソニーグループが{oku(4570053)}で最も大きくなります。
          </p>
        </div>

        <h2>ゲーム会社の売上高ランキング（上場9社）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">会社（証券コード）</th>
                <th className="p-3 text-right">連結売上高</th>
                <th className="p-3 text-right">前期比</th>
                <th className="p-3 text-left rounded-tr-lg">決算期・出典</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((x, i) => (
                <tr key={x.code} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{i + 1}</td>
                  <td className="p-3">{x.slug ? <Link href={`/company/${x.slug}/`} className={link}>{x.name}</Link> : x.name}（{x.code}）</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">{oku(x.sales)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{growth(x.sales, x.prev)}</td>
                  <td className="p-3 text-xs">{x.term}・<a href={PDF(x.id)} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有報 {x.id}（{x.date}提出）</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※「主要な経営指標等の推移」の連結売上高（コナミグループは売上高及び営業収入、ネクソンは売上収益）。前期比は当サイト計算です。コナミグループとネクソンは国際会計基準のため、日本基準の会社とは計上の方法が異なる場合があります。ネクソンとガンホーは12月決算で、3月決算の会社と対象期間が3か月ずれています。対象は当サイトが有価証券報告書を確認した9社で、上場しているゲーム会社のすべてではありません。
        </p>
        <p className="mb-10">
          売上高が前期から最も伸びたのは任天堂（{growth(2313051, 1164922)}）で、コナミグループ（{growth(493677, 421602)}）、カプコン（{growth(195365, 169604)}）、セガサミーHD（{growth(487542, 428948)}）が続きます。減収はスクウェア・エニックスHD（{growth(297661, 324506)}）とガンホー（{growth(93242, 103600)}）の2社です。
          3位のコナミグループから5位のネクソンまでの差は{oku(493677 - 475102)}で、3〜5位の規模は接近しています。
        </p>

        <h2>ゲーム事業だけの売上高の比較（ソニー・MIXI・DeNAを含む10社）</h2>
        <p>有価証券報告書の事業別の売上高（外部顧客向け）から、ゲームを含む区分だけを抜き出しました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">事業の区分</th>
                <th className="p-3 text-right">売上高</th>
                <th className="p-3 text-right rounded-tr-lg">全体に占める割合</th>
              </tr>
            </thead>
            <tbody>
              {segment.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.name}</td>
                  <td className="p-3"><a href={PDF(x.id)} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x.seg}</a></td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">{oku(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.v / x.total) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※いずれも2026年3月期。割合は当サイト計算です。区分の範囲は会社ごとに違い、ゲーム以外の商品やサービスを含む場合があるため、順位ではなく規模の目安としてご覧ください。ネクソンは地域別、ガンホーは単一の区分で、ゲームだけの区分がないため掲載していません。
        </p>
        <p className="mb-10">
          バンダイナムコHDは、ガンプラなどを扱うトイホビー事業（{oku(646180)}）がデジタル事業（{oku(470714)}）を上回っています。MIXIもゲームを含む事業は全体の約半分で、スポーツ事業が{oku(65848)}まで伸びています。
          ゲーム開発の仕事を探す場合は、会社全体の売上高よりも、ゲーム事業の規模と、採用を行う事業会社を確認することが大切です。
        </p>

        <h2>ゲーム会社の平均年間給与（開発を担う会社で比較）</h2>
        <p>持株会社の有価証券報告書には、本社の従業員とは別に、グループで従業員が最も多い会社の平均年間給与も記載されています。持株会社の5社は、その事業会社の値で比べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">従業員数</th>
              </tr>
            </thead>
            <tbody>
              {pay.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3">{x.name}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">約{Math.floor(x.pay / 10000)}万円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n.toLocaleString("ja-JP")}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各社の有価証券報告書「従業員の状況」（売上高と同じ決算期）。賞与と基準外賃金を含む額で、万円未満は切り捨てです。</p>
        <p className="mb-10">
          持株会社と事業会社では平均額が異なります。スクウェア・エニックスHDは持株会社（26人）が約1,315万円、事業会社（3,235人）が約782万円で、500万円以上の差があります。
          持株会社の値を含む年収の順位と各社の採用の入口は<Link href="/company/game-salary/" className={link}>ゲーム会社の年収ランキング</Link>で解説しています。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/game-salary/" className={link}>ゲーム会社の年収ランキング</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社に第二新卒で入れるか</Link></li>
          <li><Link href="/review/famicari/" className={link}>ファミキャリ!の評判（ゲーム業界専門）</Link></li>
          <li><Link href="/company/" className={link}>企業別転職ガイド</Link></li>
        </ul>
      </article>
    </>
  );
}
