import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/rakus-nenshu/" },
  title: "ラクスの年収は約665万円【有価証券報告書5期分】中途求人61件の提示年収・東京と地方の差・管理職の年収レンジ【2026年】",
  description:
    "ラクス（証券コード3923）の年収を、有価証券報告書の原本5期分と公式の中途採用求人61件で確認しました。平均年間給与は6,647千円（2026年3月期）です。職種・勤務地ごとの提示年収、管理職のレンジ、新卒エンジニアの理論年収、評価制度も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ラクスの年収は約665万円【有価証券報告書5期分・中途求人61件】",
    description: "ラクスの平均年間給与の推移と、中途採用求人の提示年収を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月12日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const yen = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const man = (v: number) => `${(v / 10000).toLocaleString("ja-JP", { maximumFractionDigits: 1 })}万円`;
const edinet = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;

// 有価証券報告書（提出会社の状況）。pay は千円。従業員数の（ ）は臨時雇用者の年間平均人員（外数）
const YUHO = [
  { term: "第22期（2022年3月期）", id: "S100OHBV", filed: "2022年6月27日", emp: "983", age: 32.6, yrs: 2.7, pay: 6199 },
  { term: "第23期（2023年3月期）", id: "S100R4DC", filed: "2023年6月26日", emp: "1,253", age: 32.3, yrs: 2.7, pay: 6438 },
  { term: "第24期（2024年3月期）", id: "S100TQN5", filed: "2024年6月24日", emp: "1,532", age: 32.3, yrs: 2.8, pay: 6417 },
  { term: "第25期（2025年3月期）", id: "S100W0FR", filed: "2025年6月19日", emp: "1,907", age: 32.5, yrs: 3.0, pay: 6486 },
  { term: "第26期（2026年3月期）", id: "S100YL65", filed: "2026年6月25日", emp: "2,190", age: 32.7, yrs: 3.2, pay: 6647 },
];
const L = YUHO[YUHO.length - 1];
const F = YUHO[0];

// 中途採用（HERP・https://herp.careers/v1/rakus）2026年12月12日確認。同じ職種で勤務地が異なる求人の年収（原文どおり）
const REGION = [
  { job: "フィールドセールス", rows: [
    { loc: "東京", lo: 5677980, hi: 9661116 },
    { loc: "大阪・名古屋", lo: 4645620, hi: 9292416 },
    { loc: "広島・岡山（楽楽明細）", lo: 5124936, hi: 9108060 },
    { loc: "福岡", lo: 4461276, hi: 9108060 },
    { loc: "静岡・仙台（楽楽勤怠）", lo: 5309280, hi: 6249468 },
  ] },
  { job: "営業／管理職", rows: [
    { loc: "東京", lo: 10004400, hi: 13005600 },
    { loc: "大阪・名古屋", lo: 9681600, hi: 12682800 },
    { loc: "広島・福岡", lo: 9520800, hi: 12522000 },
  ] },
  { job: "バックエンドエンジニア", rows: [
    { loc: "東京", lo: 5677980, hi: 9661116 },
    { loc: "大阪", lo: 5309280, hi: 9292416 },
  ] },
];

// 東京勤務の主な求人（原文どおり）
const TOKYO = [
  { k: "法務", r: "5,677,980〜6,784,080円" },
  { k: "総務", r: "5,677,980〜7,447,740円" },
  { k: "インフラエンジニア（オープンポジション）", r: "5,677,980〜7,834,872円" },
  { k: "カスタマーサクセス", r: "5,677,980〜9,661,116円" },
  { k: "WEBアプリエンジニア（新製品立ち上げ）", r: "5,677,980〜11,172,780円" },
  { k: "エンタープライズセールス", r: "5,677,980〜10,730,340円" },
  { k: "広報課長候補", r: "8,149,440〜9,661,116円" },
  { k: "事業開発マネージャー（楽楽勤怠）／管理職", r: "814万〜1,301万円" },
  { k: "広報課長／管理職", r: "10,004,400〜13,005,600円" },
];

const faqData = [
  {
    q: "ラクスの平均年収はいくらですか？",
    a: `第26期（2026年3月期）の有価証券報告書によると、提出会社の平均年間給与は6,647千円（約665万円）で、前期から2.5%増えました。従業員数2,190人・平均年齢32.7歳・平均勤続年数3.2年での平均で、賞与と基準外賃金を含みます。第22期（2022年3月期）の6,199千円から4年で448千円増えています（当サイト計算）。`,
  },
  {
    q: "ラクスに中途で入るといくらの年収が提示されますか？",
    a: "公式の中途採用ページ（HERP）で年収が書かれた求人61件（2026年12月12日確認）では、東京勤務のメンバー層の求人の多くが下限5,677,980円で、上限は職種により約584万〜約1,117万円です。管理職の求人は東京で10,004,400〜13,005,600円などです。求人票の例では「年収567万の場合 月額356,125円（基本給278,000円＋時間外手当48,125円＋その他手当30,000円）」で、月20時間分の固定残業代を含みます。",
  },
  {
    q: "ラクスは勤務地によって年収が違いますか？",
    a: "同じ職種でも勤務地で提示年収が異なります。例えばフィールドセールスの下限は東京5,677,980円、大阪・名古屋4,645,620円、福岡4,461,276円です（公式の求人票・2026年12月12日確認）。営業の管理職は東京10,004,400円、大阪・名古屋9,681,600円、広島・福岡9,520,800円が下限です。",
  },
  {
    q: "ラクスの新卒の初任給はいくらですか？",
    a: "2028年卒のエンジニア職の募集要項では、高専卒・大学卒が東京で月額300,000円（基本給230,000円＋時間外手当40,000円＋都市手当30,000円）、大阪で月給277,000円、修士了が東京で月給308,000円です。理論年収は442万〜492万円と書かれています。ビジネス職の募集要項には給与の記載がありません。",
  },
  {
    q: "ラクスの賞与と評価制度はどうなっていますか？",
    a: "求人票では賞与は年2回（6・12月）、昇給は年1回（5月）です。公式の採用サイトでは、コンピテンシー評価（行動）が年度末の昇格・昇給に、パフォーマンス評価（成果）が半期ごとの賞与に反映されると説明しています。賞与の支給月数や等級別の給与テーブルは公表されていません。",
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
  ...YUHO.map((y) => ({ label: `ラクス ${y.term} 有価証券報告書（${y.filed}提出・EDINET ${y.id}）`, url: edinet(y.id) })),
  { label: "ラクス 中途採用 募集一覧（HERP）", url: "https://herp.careers/v1/rakus" },
  { label: "ラクス 新卒採用 エンジニア職 募集要項（2028年卒）", url: "https://rakus-newgraduate.snar.jp/jobboard/detail.aspx?id=lTWVvD66xME" },
  { label: "ラクス 採用サイト キャリアパス・評価制度", url: "https://www.rakus.co.jp/recruit/environment/career-path/" },
  { label: "ラクス 採用サイト データで見るラクス", url: "https://www.rakus.co.jp/recruit/environment/" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ラクスの年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ラクスの年収は約665万円【有価証券報告書5期分】中途求人61件の提示年収・東京と地方の差・管理職の年収レンジ
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "6,647千円", l: "平均年間給与（2026年3月期・提出会社）" },
              { v: "32.7歳", l: "平均年齢（同）" },
              { v: "5,677,980円", l: "東京勤務の中途求人で最も多い年収の下限（24件）" },
              { v: "1,000万円〜", l: "東京の管理職求人の年収の下限（例：営業／管理職 10,004,400円）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            「楽楽精算」「楽楽明細」などのクラウドサービスを提供する株式会社ラクス（証券コード3923）の平均年間給与は、<strong>6,647千円（約665万円・2026年3月期）</strong>です。
            平均年齢は32.7歳、平均勤続年数は3.2年と若く、従業員は4年で983人から2,190人に増えています。
            公式の中途採用ページで年収が書かれた<strong>61件</strong>の求人では、東京勤務のメンバー層は下限5,677,980円の求人が多く、管理職は1,000万円前後からのレンジです。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、EDINETの有価証券報告書の原本（5期分）とラクスの公式採用ページで確認した内容です。口コミサイトの年収は使っていません。
          </p>
        </div>

        <h2>平均年間給与の推移（有価証券報告書5期分）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業年度</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((y) => (
                <tr key={y.id} className={`border-b border-gray-100 ${y === L ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3"><a href={edinet(y.id)} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{y.term}</a></td>
                  <td className={thc}>{y.emp}人</td>
                  <td className={thc}>{y.age.toFixed(1)}歳</td>
                  <td className={thc}>{y.yrs.toFixed(1)}年</td>
                  <td className={thc}>{y.pay.toLocaleString("ja-JP")}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各期の有価証券報告書「従業員の状況（提出会社の状況）」の原本（EDINET・{CHECKED}確認）。従業員数には臨時雇用者（第26期は157人・外数）を含みません。平均年間給与は賞与及び基準外賃金を含みます。
        </p>
        <p className="mb-10">
          平均年間給与は第22期の{F.pay.toLocaleString("ja-JP")}千円から第26期の{L.pay.toLocaleString("ja-JP")}千円まで、4年で{(L.pay - F.pay).toLocaleString("ja-JP")}千円（約{(((L.pay - F.pay) / F.pay) * 100).toFixed(1)}%）増えました（当サイト計算）。第24期は前期より21千円下がっています。
          この間、従業員数は約2.2倍に増え、平均勤続年数は2.7〜3.2年で推移しています。入社して間もない社員の割合が高い状態での平均値のため、同じ年齢・職種の方の年収を知りたい場合は、下の求人票の提示年収もあわせてご覧ください。
          SaaS企業7社の比較は<Link href="/company/saas-salary/" className={link}>SaaS企業の年収ランキング</Link>にまとめています。
        </p>

        <h2>中途採用の提示年収：勤務地による差</h2>
        <p>
          ラクスの中途採用ページ（HERP）では、{CHECKED}時点で67件が掲載され、そのうち61件に年収の範囲が書かれています（残りはオープンポジション・説明会の申込みなど）。同じ職種で勤務地の異なる求人を並べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">勤務地</th>
                <th className={thc}>年収の下限</th>
                <th className="p-3 text-right rounded-tr-lg">年収の上限</th>
              </tr>
            </thead>
            <tbody>
              {REGION.flatMap((g) =>
                g.rows.map((r, i) => (
                  <tr key={g.job + r.loc} className="border-b border-gray-100">
                    <td className="p-3">{i === 0 ? g.job : ""}</td>
                    <td className="p-3">{r.loc}</td>
                    <td className={thc}>{yen(r.lo)}</td>
                    <td className={thc}>{yen(r.hi)}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※ラクス 中途採用 募集一覧（HERP）の各求人票の記載（{CHECKED}確認）。フィールドセールスの静岡・仙台は楽楽勤怠、岡山は楽楽明細の求人です。
        </p>
        <p className="mb-10">
          フィールドセールスの下限は、東京と大阪・名古屋で{man(5677980 - 4645620)}、東京と福岡で{man(5677980 - 4461276)}の差があります（当サイト計算）。一方、管理職の下限の差は東京と広島・福岡で{man(10004400 - 9520800)}にとどまります。
          メンバー層の求人票には「(例)年収567万の場合 月額356,125円(基本給278,000円+時間外手当48,125円+その他手当30,000円) ※月20h分の固定残業代含む(超過分別途支給)」と書かれており、提示年収には固定残業代が含まれます。
          管理職の求人は年俸制で、「時間外勤務手当は、管理監督者のため支給対象外」です。
        </p>

        <h2>東京勤務の主な求人の提示年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人</th>
                <th className="p-3 text-right rounded-tr-lg">提示年収（原文）</th>
              </tr>
            </thead>
            <tbody>
              {TOKYO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ラクス 中途採用 募集一覧（HERP）（{CHECKED}確認）。募集は随時変わります。</p>
        <p className="mb-10">
          東京勤務の求人37件のうち24件は、年収の下限が5,677,980円でそろっています。上限は職種・役割で異なり、業務企画（リーダー候補）の5,843,892円から、新製品立ち上げのWEBアプリエンジニアの11,172,780円まで幅があります。
          年収の下限が950万円以上の求人は61件中11件で、いずれも管理職の求人です。リファラル採用のページには、メンバークラス年収512万〜、リーダークラス623万〜、アシスタントマネージャークラス759万〜という目安も掲載されています。
        </p>

        <h2>新卒の初任給・賞与・評価制度</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2 w-40">新卒エンジニア職（2028年卒）</th><td className="px-3 py-2">高専卒・大学卒 東京 月額300,000円（基本給230,000円＋時間外手当40,000円＋都市手当30,000円）・大阪 月給277,000円／修士了 東京 月給308,000円。理論年収 442万〜492万円。時間外労働の有無にかかわらず月20時間相当分の時間外手当を支給</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">新卒ビジネス職</th><td className="px-3 py-2">募集要項に給与の記載なし</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">賞与・昇給</th><td className="px-3 py-2">賞与 年2回（6・12月）・昇給 年1回（5月）（求人票・新卒募集要項）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">評価制度</th><td className="px-3 py-2">コンピテンシー評価（行動）は年度末の昇格・昇給に、パフォーマンス評価（成果）は半期ごとの賞与に反映（採用サイト）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">男女の賃金の差異</th><td className="px-3 py-2">全労働者77.6%・正規雇用78.8%・非正規雇用81.9%（第26期・提出会社）。管理職に占める女性の割合5.8%・男性の育児休業取得率75.8%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※ラクス 新卒採用 エンジニア職 募集要項・採用サイト「キャリアパス・評価制度」・第26期 有価証券報告書（{CHECKED}確認）。賞与の支給月数、等級ごとの給与テーブル、職種別の平均年収は公表されていません。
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

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/saas-salary/" className={link}>SaaS企業の年収ランキング</Link></li>
          <li><Link href="/company/cybozu/" className={link}>サイボウズへの転職ガイド</Link></li>
          <li><Link href="/knowledge/gesshu-47man-tedori/" className={link}>月収47万円の手取り</Link></li>
          <li><Link href="/review/elite-network/" className={link}>エリートネットワークの評判</Link></li>
          <li><Link href="/type/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link></li>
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
