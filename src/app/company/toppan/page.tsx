import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/toppan/" },
  title: "TOPPANの年収は？持株会社868万円・事業会社TOPPAN株式会社780万円【有価証券報告書 2026年3月期】",
  description:
    "TOPPANの平均年収を有価証券報告書の原本で確認しました。持株会社TOPPANホールディングスは8,682,435円（出向者のみ1,430人）、事業会社TOPPAN株式会社は7,797,990円（7,896人）です。5期の推移、初任給、キャリア採用132件も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "TOPPANの年収は？持株会社868万円・事業会社TOPPAN株式会社780万円【有価証券報告書】",
    description: "TOPPANホールディングスと事業会社TOPPAN株式会社の平均年間給与を有価証券報告書で比べています。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");
const pdf = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;

// 有価証券報告書「従業員の状況」提出会社（各期3月31日現在）
const TREND = [
  { k: "第176期", d: "2022年3月31日", id: "S100OITA", co: "凸版印刷（事業会社）", emp: 10951, age: 42.9, ten: 13.3, sal: 7001363 },
  { k: "第177期", d: "2023年3月31日", id: "S100R83D", co: "凸版印刷（事業会社）", emp: 10843, age: 43.0, ten: 13.7, sal: 7060291 },
  { k: "第178期", d: "2024年3月31日", id: "S100TUT1", co: "TOPPANホールディングス（持株会社）", emp: 1676, age: 43.0, ten: 14.8, sal: 7568204 },
  { k: "第179期", d: "2025年3月31日", id: "S100W6KM", co: "TOPPANホールディングス（持株会社）", emp: 1723, age: 43.0, ten: 15.4, sal: 8167997 },
  { k: "第180期", d: "2026年3月31日", id: "S100YIAY", co: "TOPPANホールディングス（持株会社）", emp: 1430, age: 42.8, ten: 15.9, sal: 8682435 },
];

// 第180期 有報「最大人員会社の状況」
const BIG = [
  { co: "TOPPANホールディングス（提出会社）", emp: "1,430人", age: 42.8, ten: 15.9, sal: 8682435, up: "6.3%" },
  { co: "TOPPAN株式会社（従業員数1位）", emp: "7,896人", age: 42.9, ten: 14.7, sal: 7797990, up: "6.4%" },
  { co: "TOPPANコミュニケーションプロダクツ株式会社（2位）", emp: "4,521人", age: 47.4, ten: 22.8, sal: 5983081, up: "1.4%" },
];

const SEG = [
  { k: "情報コミュニケーション事業分野", v: 30124 },
  { k: "生活・産業事業分野", v: 19336 },
  { k: "エレクトロニクス事業分野", v: 3342 },
  { k: "全社（共通）", v: 1569 },
];
const SEG_TOTAL = 54371;

const faq = [
  {
    q: "TOPPANの平均年収はいくらですか？",
    a: "第180期 有価証券報告書（2026年3月31日現在）では、持株会社TOPPANホールディングスの平均年間給与は8,682,435円（約868万円・1,430人）です。ただし同社の従業員は全員が出向者です。事業会社のTOPPAN株式会社は7,797,990円（約780万円・7,896人・平均年齢42.9歳）と記載されています。いずれも賞与と基準外賃金を含みます。",
  },
  {
    q: "TOPPANホールディングスとTOPPAN株式会社はどう違いますか？",
    a: "凸版印刷は2023年10月に持株会社体制へ移行し、商号をTOPPANホールディングスに変更しました。事業は会社分割で連結子会社に承継されており、TOPPAN株式会社（2023年3月1日設立）は情報系・生活系・エレクトロニクス系の事業を行う事業会社です。転職で応募する先は主に事業会社で、キャリア採用の求人もTOPPAN株式会社名で掲載されています。",
  },
  {
    q: "TOPPANの年収は上がっていますか？",
    a: "持株会社の平均年間給与は第178期7,568,204円→第179期8,167,997円→第180期8,682,435円と2年続けて増えています。事業会社TOPPAN株式会社も前期比6.4%増です。第177期以前は持株会社に移る前の凸版印刷（約1万1千人）の値で、対象が違うため単純には比べられません。",
  },
  {
    q: "TOPPANの初任給はいくらですか？",
    a: "新卒採用ページでは、2026年度実績（東京勤務）で学士卒が月給287,500円、修士卒が月給306,500円です。都市手当10,500円とジョブチャレンジ手当12,000円を含む金額です。年間休日は129日（2026年度）と記載されています。",
  },
  {
    q: "TOPPANは中途採用をしていますか？",
    a: `しています。${CHECKED}時点で、TOPPAN株式会社のキャリア採用ページ（HRMOS）に132件の求人が掲載されていました。求人票には月給の下限が書かれているものがあり、例として経理財務（海外事業担当）は「月給:306,000円～」でした。年収のレンジは確認した求人には記載がありませんでした。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  ...TREND.slice().reverse().map((t) => ({ label: `EDINET TOPPANホールディングス（旧 凸版印刷）${t.k} 有価証券報告書（${t.id}）`, url: pdf(t.id) })),
  { label: "TOPPANホールディングス 会社概要（TOPPAN株式会社の設立・資本金）", url: "https://www.holdings.toppan.com/ja/about-us/overview.html" },
  { label: "TOPPANホールディングス 沿革（2023年10月 持株会社体制へ移行）", url: "https://www.holdings.toppan.com/ja/about-us/history.html" },
  { label: "TOPPAN 新卒採用 募集要項（初任給・年間休日・採用数）", url: "https://www.holdings.toppan.com/ja/recruit/shinsotsu/recruit/" },
  { label: "TOPPAN株式会社 キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/toppan/jobs" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "TOPPANの年収" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            TOPPANの年収は？持株会社868万円・事業会社TOPPAN株式会社780万円【有価証券報告書 2026年3月期】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "約868万円", l: "TOPPANホールディングス 平均年間給与（出向者のみ1,430人）" },
              { v: "約780万円", l: "TOPPAN株式会社 平均年間給与（7,896人）" },
              { v: "+6.4%", l: "TOPPAN株式会社の平均年間給与の前期比" },
              { v: "132件", l: `キャリア採用の掲載求人（${CHECKED}）` },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            TOPPANの平均年収は、<strong>持株会社TOPPANホールディングスが8,682,435円（約868万円）</strong>、<strong>事業会社TOPPAN株式会社が7,797,990円（約780万円）</strong>です（第180期 有価証券報告書・2026年3月31日現在）。
            持株会社の1,430人は全員が事業会社などからの出向者で、事業を担う7,896人の平均はTOPPAN株式会社の値です。転職で応募する求人の多くはTOPPAN株式会社名で掲載されているため、年収の目安としては約780万円の方が実態に近いと当サイトでは考えています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            有価証券報告書（EDINETの原本）・公式サイト・キャリア採用ページは、いずれも{CHECKED}に確認しました。平均年間給与は賞与と基準外賃金を含む全従業員の平均で、職種・年齢・役職によって実際の年収は異なります。
          </p>
        </div>

        <h2>持株会社と事業会社の平均年収の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続</th>
                <th className="p-3 text-right">平均年間給与</th>
                <th className="p-3 text-right rounded-tr-lg">前期比</th>
              </tr>
            </thead>
            <tbody>
              {BIG.map((x) => (
                <tr key={x.co} className="border-b border-gray-100">
                  <td className="p-3">{x.co}</td>
                  <td className="p-3 text-right">{x.emp}</td>
                  <td className="p-3 text-right">{x.age}歳</td>
                  <td className="p-3 text-right">{x.ten}年</td>
                  <td className="p-3 text-right font-bold">{n(x.sal)}円</td>
                  <td className="p-3 text-right">{x.up}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※TOPPANホールディングス 第180期 有価証券報告書「従業員の状況」（提出会社の状況・最大人員会社の状況、2026年3月31日現在）。従業員数は就業人員数で、臨時従業員は含みません（TOPPAN株式会社は臨時137人、TOPPANコミュニケーションプロダクツは臨時1,073人が別に記載されています）。
        </p>
        <p className="mb-10">
          持株会社と事業会社の差は約88万円です（当サイト計算）。持株会社は本社機能を担う出向者で構成されており、事業会社の値とは対象が異なります。
          なお、2026年4月にTOPPAN株式会社はTOPPANエッジ株式会社・TOPPANデジタル株式会社を吸収合併しており、次の有価証券報告書ではTOPPAN株式会社の人数と平均給与が変わる見込みです。
        </p>

        <h2>平均年間給与の5期推移（提出会社）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">期（基準日）</th>
                <th className="p-3 text-left">提出会社の性格</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {TREND.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}（{x.d}）</td>
                  <td className="p-3">{x.co}</td>
                  <td className="p-3 text-right">{n(x.emp)}人</td>
                  <td className="p-3 text-right">{x.age}歳</td>
                  <td className="p-3 text-right font-bold">{n(x.sal)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各期の有価証券報告書「提出会社の状況」。第178期の有価証券報告書には、2023年10月1日付の会社分割で持株会社体制へ移行したため従業員数が9,167名減少した旨が記載されています。
        </p>
        <p className="mb-10">
          第176期・第177期は約1万1千人の事業会社（凸版印刷）の平均で、第178期以降は持株会社の出向者の平均です。対象が違うため、5期を1本の推移として「年収が約168万円上がった」と読むことはできません。
          同じ持株会社どうしで比べると、第178期から第180期の2年で1,114,231円増えています（当サイト計算）。
        </p>

        <h2>事業分野別の従業員数（連結）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業分野</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right rounded-tr-lg">構成比（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {SEG.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{n(x.v)}人</td>
                  <td className="p-3 text-right">{((x.v / SEG_TOTAL) * 100).toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold"><td className="p-3">合計</td><td className="p-3 text-right">{n(SEG_TOTAL)}人</td><td className="p-3 text-right">100%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※第180期 有価証券報告書「連結会社の状況」（2026年3月31日現在・臨時従業員を除く）。</p>

        <h2>女性管理職比率・育休・男女の賃金差異</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">TOPPANホールディングス</th>
                <th className="p-3 text-right rounded-tr-lg">TOPPAN株式会社</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["管理職に占める女性労働者の割合", "17.7%", "8.3%"],
                ["男性労働者の育児休業取得率", "100.0%", "94.3%"],
                ["男女の賃金の差異（全労働者・男性＝100）", "77.8%", "67.3%"],
                ["男女の賃金の差異（正規雇用のうち管理職）", "91.4%", "90.6%"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right">{r[1]}</td>
                  <td className="p-3 text-right">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※第180期 有価証券報告書（当事業年度）。TOPPAN株式会社の女性管理職比率は前期7.4%、前々期5.8%で、2年で2.5ポイント上がっています。</p>

        <h2>初任給とキャリア採用の状況</h2>
        <ul className="mb-4">
          <li>新卒の初任給（2026年度実績・東京勤務）：学士卒 月給287,500円／修士卒 月給306,500円（都市手当10,500円・ジョブチャレンジ手当12,000円を含む）</li>
          <li>年間休日：129日（2026年度）、賞与：年2回</li>
          <li>新卒採用数（2026年度実績）：営業・事務職100名、企画職20名、技術職100名</li>
          <li>キャリア採用：TOPPAN株式会社のHRMOSに132件掲載（{CHECKED}）。確認した求人票では「月給:306,000円～」（経理財務・海外事業担当）、「月額(基本給):299,000円~」（3D細胞培養事業の事業企画）など月給の下限が示され、年収レンジの記載はありませんでした</li>
        </ul>
        <p className="text-xs text-text-muted mb-10">※TOPPAN 新卒採用 募集要項・TOPPAN株式会社 キャリア採用ページ（{CHECKED}確認）。求人は随時変わります。</p>

        <h2>TOPPANへの転職を考えるときの確認点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "応募先の会社名を確認する", d: "グループには事業会社が複数あり、平均年間給与はTOPPAN株式会社約780万円、TOPPANコミュニケーションプロダクツ約598万円と会社によって差があります。求人票の雇用主の会社名を確認してください。" },
            { t: "持株会社の868万円をそのまま目安にしない", d: "持株会社の平均は出向者1,430人の値です。事業部門で働く場合の目安には、事業会社の値を使う方が適しています。" },
            { t: "提示年収は求人ごとに確認する", d: "キャリア採用の求人票には月給の下限だけが書かれているものがあります。賞与や手当を含めた年収は、面接や転職エージェント経由で確認してください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          メーカー各社の平均年収は<Link href="/company/maker-salary/" className={link}>メーカー年収ランキング</Link>、大手への転職全般は<Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタに第二新卒で入れるか</Link>もあわせてご覧ください。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faq.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/maker-salary/" className={link}>メーカー年収ランキング</Link></li>
          <li><Link href="/company/fujifilm-bi/" className={link}>富士フイルムビジネスイノベーションの年収</Link></li>
          <li><Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタに第二新卒で入れるか</Link></li>
          <li><Link href="/company/" className={link}>企業別転職ガイド一覧</Link></li>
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
