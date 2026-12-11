import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "化粧品メーカーの売上高ランキング【有価証券報告書】上場7社と花王の化粧品事業・平均年収",
  description:
    "化粧品を主な事業とする上場7社の連結売上高を、有価証券報告書と決算短信の原本でランキングしました。1位は資生堂 9,699億円、2位コーセーHD 3,301億円、3位ポーラ・オルビスHD 1,702億円です。花王の化粧品事業の売上高と、各社の平均年間給与も掲載しています。",
  alternates: { canonical: "/company/keshohin-uriage/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "化粧品メーカーの売上高ランキング【有価証券報告書】上場7社",
    description: "化粧品を主な事業とする上場7社の連結売上高と平均年間給与を、有価証券報告書の記載値で比較しています。",
  },
};

const CHECKED = "2026年12月11日";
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

// 各社の有価証券報告書「主要な経営指標等の推移」連結経営指標等の売上高（百万円）。新日本製薬のみ決算短信（2026年9月期の有報は12月21日提出予定）
// 原本は2026-12-11にEDINET・TDnetで確認。前期比は当サイト計算
const ranking = [
  { name: "資生堂", code: "4911", sales: 969992, prev: 990586, term: "2025年12月期", src: "有報 S100XSCU（2026年3月23日提出）", url: PDF("S100XSCU"), note: "国際会計基準。地域別のセグメントのため化粧品だけの区分はなし" },
  { name: "コーセーホールディングス", code: "4922", sales: 330193, prev: 322758, term: "2025年12月期", src: "有報 S100XSUW（2026年3月24日提出）", url: PDF("S100XSUW"), note: "化粧品事業 2,623億円・コスメタリー事業 644億円（外部顧客向け）。2026年1月1日に株式会社コーセーから商号変更" },
  { name: "ポーラ・オルビスホールディングス", code: "4927", sales: 170285, prev: 170359, term: "2025年12月期", src: "有報 S100XSDL（2026年3月25日提出）", url: PDF("S100XSDL"), note: "ビューティケア事業 1,641億円（外部顧客向け）" },
  { name: "ノエビアホールディングス", code: "4928", sales: 62651, prev: 64724, term: "2026年9月期", src: "有報 S100ZMCE（2026年12月8日提出）", url: PDF("S100ZMCE"), note: "化粧品事業 490億円（外部顧客向け）" },
  { name: "ミルボン", code: "4919", sales: 52863, prev: 51316, term: "2025年12月期", src: "有報 S100XTTF（2026年3月27日提出）", url: PDF("S100XTTF"), note: "ヘアケア製品など。単一セグメント（千円単位の記載を百万円未満切り捨て）" },
  { name: "I-ne", code: "4933", sales: 48975, prev: 45006, term: "2025年12月期", src: "有報 S100Y415（2026年5月15日提出）", url: PDF("S100Y415"), note: "国内事業・海外事業の区分。化粧品だけの区分はなし" },
  { name: "新日本製薬", code: "4931", sales: 43455, prev: 41140, term: "2026年9月期", src: "決算短信（2026年11月11日）", url: "https://corporate.shinnihonseiyaku.co.jp/ir/", note: "有価証券報告書は2026年12月21日提出予定（決算短信の記載）" },
];

// 同じ有価証券報告書「従業員の状況」提出会社の状況（新日本製薬は2025年9月期の有報 S100XA5Q）
const pay = [
  { name: "花王", type: "事業会社", pay: "8,654千円", man: "約865万円", age: "40.6歳", n: "7,761人" },
  { name: "ノエビアホールディングス", type: "持株会社", pay: "8,263,550円", man: "約826万円", age: "44.9歳", n: "48人" },
  { name: "ポーラ・オルビスホールディングス", type: "持株会社", pay: "7,662,268円", man: "約766万円", age: "43.1歳", n: "278人" },
  { name: "ミルボン", type: "事業会社", pay: "7,583千円", man: "約758万円", age: "36.0歳", n: "941人" },
  { name: "コーセーホールディングス", type: "持株会社", pay: "7,468,001円", man: "約746万円", age: "40.5歳", n: "981人" },
  { name: "I-ne", type: "事業会社", pay: "7,122千円", man: "約712万円", age: "36.7歳", n: "408人" },
  { name: "資生堂", type: "事業会社", pay: "7,080,304円", man: "約708万円", age: "39.3歳", n: "3,850人" },
  { name: "新日本製薬", type: "事業会社", pay: "5,280千円", man: "約528万円", age: "37.9歳", n: "309人" },
];

const KAO = { total: 1688633, cosme: 261563, cosmePrev: 244102 };

const faqData = [
  {
    q: "化粧品メーカーで売上高が一番多い会社はどこですか？",
    a: `化粧品を主な事業とする上場7社では、資生堂の連結売上高${oku(969992)}（2025年12月期）が最も多く、コーセーホールディングスの${oku(330193)}、ポーラ・オルビスホールディングスの${oku(170285)}が続きます（各社の有価証券報告書・${CHECKED}確認）。花王は化粧品以外の事業が大きいためランキングには含めていませんが、化粧品事業の外部売上高は${oku(KAO.cosme)}で、コーセーHDの化粧品事業（${oku(262303)}）とほぼ同じ規模です。`,
  },
  {
    q: "ファンケルやマンダムが入っていないのはなぜですか？",
    a: "当サイトでは、直近の通期決算を有価証券報告書または決算短信で確認できる上場会社を対象にしています。ファンケルはキリンホールディングスの有価証券報告書の沿革に「2024年９月 ㈱ファンケルを連結子会社化」とあり、最後の有価証券報告書は2024年3月期（連結売上高1,108億円）です。マンダムは当サイトで確認できた最新の有価証券報告書が2025年3月期（連結売上高761億円）のため、直近期と並べられず対象外としています。",
  },
  {
    q: "化粧品メーカーの平均年収が高いのはどこですか？",
    a: "提出会社の平均年間給与は、花王 約865万円、ノエビアHD 約826万円、ポーラ・オルビスHD 約766万円、ミルボン 約758万円の順です。ただしノエビアHD（48人）・ポーラ・オルビスHD（278人）・コーセーHD（981人）は持株会社の従業員の値で、化粧品の販売や製造を担う事業会社の従業員は含みません。",
  },
  {
    q: "決算期が違う会社の売上高を比べてよいのですか？",
    a: "7社のうち資生堂・コーセーHD・ポーラ・オルビスHD・ミルボン・I-neは2025年12月期、ノエビアHDと新日本製薬は2026年9月期で、対象期間が9か月ずれています。それぞれ12か月分の売上高ですが、同じ期間の比較ではないため、規模の目安としてご覧ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "化粧品メーカーの売上高ランキング【有価証券報告書】上場7社と花王の化粧品事業・平均年収",
  dateModified: "2026-12-11",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/keshohin-uriage/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "化粧品メーカーの売上高ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            化粧品メーカーの売上高ランキング【有価証券報告書】上場7社と花王の化粧品事業・平均年収
          </h1>
          <p className="text-text-secondary leading-relaxed">
            化粧品を主な事業とする上場7社の連結売上高は、<strong>1位 資生堂 {oku(969992)}、2位 コーセーホールディングス {oku(330193)}、3位 ポーラ・オルビスホールディングス {oku(170285)}、4位 ノエビアホールディングス {oku(62651)}、5位 ミルボン {oku(52863)}</strong>です。
            各社がEDINETに提出した直近期の有価証券報告書（新日本製薬のみ決算短信）の原本の記載値だけで並べています（{CHECKED}確認・億円未満切り捨て）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-3">
            化粧品以外の事業が大きい花王はランキングから外し、化粧品事業の売上高（{oku(KAO.cosme)}）を参考として別に掲載しています。平均年間給与は持株会社か事業会社かを分けて記載しています。
          </p>
        </div>

        <h2>有価証券報告書準拠 化粧品メーカーの売上高ランキング</h2>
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
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{i + 1}</td>
                  <td className="p-3">{x.name}（{x.code}）</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">{oku(x.sales)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{growth(x.sales, x.prev)}</td>
                  <td className="p-3 text-xs">
                    {x.term}・<a href={x.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x.src}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社の有価証券報告書「主要な経営指標等の推移」の連結売上高（新日本製薬は2026年9月期 決算短信）。億円未満切り捨て。前期比は当サイト計算です。資生堂の有価証券報告書は国際会計基準（IFRS）で作成されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left rounded-tr-lg">事業の区分（有価証券報告書のセグメント情報）</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.name}</td>
                  <td className="p-3">{x.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          前期と比べると、売上高が伸びたのはI-ne（{growth(48975, 45006)}）、新日本製薬（{growth(43455, 41140)}）、ミルボン（{growth(52863, 51316)}）、コーセーHD（{growth(330193, 322758)}）で、資生堂（{growth(969992, 990586)}）とノエビアHD（{growth(62651, 64724)}）は減収でした（当サイト計算）。
          資生堂の売上高はコーセーHDの約{(969992 / 330193).toFixed(1)}倍で、2位以下を大きく引き離しています。
        </p>

        <h2>参考：花王の化粧品事業の売上高</h2>
        <p className="mb-4">
          花王（4452）の2025年12月期の連結売上高は{oku(KAO.total)}ですが、ハイジーン＆リビングケア・ヘルス＆ビューティケアなどの事業が大半を占めます。
          有価証券報告書のセグメント情報では、<strong>化粧品事業の外部売上高は{oku(KAO.cosme)}</strong>（前期{oku(KAO.cosmePrev)}・{growth(KAO.cosme, KAO.cosmePrev)}）で、連結売上高の約{((KAO.cosme / KAO.total) * 100).toFixed(1)}%です（当サイト計算）。
          化粧品事業だけで見ると、コーセーHDの化粧品事業（{oku(262303)}）とほぼ同じ規模です。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※<a href={PDF("S100XT6G")} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">花王 有価証券報告書 2025年12月期（S100XT6G・2026年3月25日提出）</a>・
          <a href={PDF("S100XSUW")} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">コーセーHD 有価証券報告書（S100XSUW）</a>のセグメント情報。花王の前期の値はセグメント再編後の組み替え値です。
        </p>

        <h2>化粧品メーカーの平均年間給与（提出会社）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">区分</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">従業員数</th>
              </tr>
            </thead>
            <tbody>
              {pay.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3">{x.name}</td>
                  <td className="p-3">{x.type}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.pay}（{x.man}）</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社の有価証券報告書「従業員の状況」提出会社の状況（ランキングと同じ決算期。新日本製薬は2025年9月期の有価証券報告書 S100XA5Q）。給与の単位は各社の記載どおりで、「約○万円」は当サイトで万円未満を切り捨てた値です。
        </p>
        <p className="mb-10">
          持株会社の値は、グループの管理部門などの少人数の従業員の平均です。ノエビアHDの有価証券報告書では、最大人員会社の株式会社ノエビア（555人）の平均年間給与が5,843,893円・平均年齢41.8歳と記載されており、持株会社（約826万円）とは約240万円の差があります。
          化粧品メーカーの年収を比べる場合は、事業会社の値か、持株会社の場合は最大人員会社の値を確認することをおすすめします。化粧品・日用品メーカー8社の年収の比較は
          <Link href="/company/keshohin-salary/" className={link}>化粧品・日用品メーカーの年収ランキング</Link>にまとめています。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          化粧品を主な事業とする上場7社の売上高は、資生堂が{oku(969992)}で1位、コーセーHD・ポーラ・オルビスHDが続きます。花王の化粧品事業は{oku(KAO.cosme)}でコーセーHDの化粧品事業とほぼ同じ規模です。
          決算期の違いと、持株会社の平均年間給与は事業会社の従業員を含まない点に注意してご覧ください。ほかの業界の企業の年収や転職情報は<Link href="/company/" className={link}>企業別転職ガイド</Link>にまとめています。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/keshohin-salary/" className={link}>化粧品・日用品メーカーの年収ランキング</Link></li>
          <li><Link href="/company/kao/" className={link}>花王の年収・転職</Link></li>
          <li><Link href="/company/drugstore-salary/" className={link}>ドラッグストアの売上高ランキング</Link></li>
          <li><Link href="/company/" className={link}>企業別転職ガイド</Link></li>
        </ul>
      </article>
    </>
  );
}
