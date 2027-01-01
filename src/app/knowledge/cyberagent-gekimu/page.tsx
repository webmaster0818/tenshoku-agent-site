import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/cyberagent-gekimu/" },
  title: "サイバーエージェントの残業時間は月31時間｜激務かを公式データで確認・年間総労働1,932.7時間・離職率8.0%【2026年9月期】",
  description:
    "サイバーエージェントが激務かを、公式の採用ページ・ESGデータ・有価証券報告書で確認しました。新卒採用ページの平均残業時間は月31時間、エンジニアコースは月32.7時間です。単体の年間総労働時間は1,932.7時間（FY2026）、離職率は8.0%です。固定残業代の時間数や裁量労働制の扱いも整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "サイバーエージェントの残業時間は月31時間｜激務かを公式データで確認",
    description: "採用ページ・ESGデータ・有価証券報告書から、残業時間・労働時間・離職率・勤務制度を確認しています。",
  },
};

const CHECKED = "2026年12月8日";
// 採用ページ（平均残業時間・勤務時間・固定残業代）と ESGデータは 2027-01-01 に再確認し、FY2026 を追加
const RECHECKED = "2027年1月1日";
const link = "text-teal font-bold hover:underline";

// サイバーエージェント ESGデータ（単体）
const ESG = [
  { y: "FY2023", hours: 1995.6, leave: 51.2, turnover: 7.9 },
  { y: "FY2024", hours: 1919.8, leave: 53.2, turnover: 9.8 },
  { y: "FY2025", hours: 1940.9, leave: 53.1, turnover: 9.2 },
  { y: "FY2026", hours: 1932.7, leave: 52.2, turnover: 8.0 },
];
// 有価証券報告書（提出会社・各期9月30日現在）
const YUHO = [
  { y: "第26期（2023年9月期）", age: 33.3, tenure: 5.9, salary: 8064 },
  { y: "第27期（2024年9月期）", age: 33.7, tenure: 6.4, salary: 8822 },
  { y: "第28期（2025年9月期）", age: 33.8, tenure: 6.5, salary: 9138 },
  // 2026年9月期は ESGデータ（単体）の平均勤続年数・平均年間給与
  { y: "2026年9月期", age: 34.2, tenure: 6.8, salary: 9164 },
];
// 厚生労働省「毎月勤労統計調査 2025年分結果確報」第2表（事業所規模5人以上・一般労働者・月間）情報通信業
const INFO = { total: 160.5, ot: 16.5 };
const infoAnnual = Math.round(INFO.total * 12 * 10) / 10;
const caMonthly = Math.round((1932.7 / 12) * 10) / 10;
const n = (v: number) => v.toLocaleString("ja-JP");

const faq = [
  {
    q: "サイバーエージェントの平均残業時間はどのくらいですか？",
    a: "公式の新卒採用ページ（採用概要）には「平均残業時間：31時間/月」、2028年度エンジニアコースの新卒採用ページには「平均残業時間：32.7時間/月」と書かれています。いずれも対象期間・対象者の範囲は示されていません。厚生労働省の女性の活躍推進企業データベースとしょくばらぼでは、サイバーエージェントの平均残業時間の欄は空欄でした。",
  },
  {
    q: "月31時間の残業は多いですか？",
    a: `厚生労働省「毎月勤労統計調査 2025年分」の一般労働者の所定外労働時間は、調査産業計で月13.2時間、情報通信業で月${INFO.ot}時間です。採用ページの月31時間はこの約2倍ですが、集計方法が異なるため単純には比べられません。一方、ESGデータの年間総労働時間（単体・FY2026）1,932.7時間は月平均で約${caMonthly}時間で、情報通信業の一般労働者の総実労働時間（月${INFO.total}時間）とほぼ同じ水準です。`,
  },
  {
    q: "サイバーエージェントは裁量労働制ですか？",
    a: "採用ページでは、勤務時間は10時〜19時（職種によっては裁量労働制適用）で、「職種、能力などに応じて2年目以降裁量労働制を適用」とあります。エンジニアは2年目から裁量労働制が適用されると書かれています。裁量労働制の場合の固定残業代の相当時間は時間外46.0時間/月・深夜46.0時間/月、月給制職種の場合は時間外80.0時間/月・深夜46.0時間/月で、超過分は別途支給です。",
  },
  {
    q: "サイバーエージェントの離職率はどのくらいですか？",
    a: "ESGデータの離職率（単体）はFY2023 7.9%、FY2024 9.8%、FY2025 9.2%、FY2026 8.0%です。有価証券報告書（第28期）の定義は「前年度末の人員数を基準にした当年度末１営業日前までの離職率の割合（当年度内での入退社を除く）」で、会社は数値目標を設定していないと記載しています。",
  },
  {
    q: "長時間労働への対策はありますか？",
    a: "公式サイトでは、カードキーのタイムスタンプやオンライン出勤簿で勤務時間を毎日モニタリングし、月間残業時間が一定時間を超えた場合は産業医との面談を設定するとしています。有価証券報告書では、月1回を目安とするコンディション調査「GEPPO」でオーバーワークなどのリスクを把握していると説明されています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "サイバーエージェント 新卒採用 採用概要（勤務時間・固定残業代・平均残業時間・休日）", url: "https://www.cyberagent.co.jp/careers/about/" },
  { label: "サイバーエージェント 2028年度 エンジニアコース 新卒採用", url: "https://www.cyberagent.co.jp/careers/special/students/tech/index.html" },
  { label: "サイバーエージェント ESGデータ（年間総労働時間・有給休暇取得率・離職率）", url: "https://www.cyberagent.co.jp/sustainability/ca_data/" },
  { label: "サイバーエージェント サステナビリティ 健康的な働き方（勤務時間のモニタリング・リモデイ）", url: "https://www.cyberagent.co.jp/sustainability/info/detail/id=24630" },
  { label: "サイバーエージェント 第28期 有価証券報告書（2025年12月24日提出）", url: "https://pdf.cyberagent.co.jp/C4751/hvir/mYMG/gNNf.pdf" },
  { label: "サイバーエージェント 第27期 有価証券報告書", url: "https://pdf.cyberagent.co.jp/C4751/jQ9P/jNrx/UAnx.pdf" },
  { label: "サイバーエージェント 第26期 有価証券報告書", url: "https://pdf.cyberagent.co.jp/C4751/FpHG/XQhi/InGR.pdf" },
  { label: "サイバーエージェント 2026年9月期 決算短信（有価証券報告書提出予定日）", url: "https://pdf.cyberagent.co.jp/C4751/xoA3/DnNg/R9oj/QgWY.pdf" },
  { label: "厚生労働省「女性の活躍推進企業データベース」株式会社サイバーエージェント", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=14640" },
  { label: "厚生労働省「労働基準関係法令違反に係る公表事案」（令和8年11月30日掲載）", url: "https://www.mhlw.go.jp/content/001725374.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "サイバーエージェントは激務か" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            サイバーエージェントの残業時間は月31時間｜激務かを公式データで確認（年間総労働1,932.7時間・離職率8.0%）
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "月31時間", l: "平均残業時間（新卒採用ページ・期間の記載なし）" },
              { v: "1,932.7時間", l: "年間総労働時間（一人当たり平均・単体・FY2026）" },
              { v: "8.0%", l: "離職率（単体・FY2026）" },
              { v: "52.2%", l: "有給休暇取得率（単体・FY2026）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            サイバーエージェントの新卒採用ページには<strong>「平均残業時間：31時間/月」</strong>（エンジニアコースは32.7時間/月）と書かれており、統計上の情報通信業の一般労働者の残業時間（月{INFO.ot}時間）の約2倍です。
            一方、ESGデータの<strong>年間総労働時間（単体・FY2026）は1,932.7時間</strong>で、月平均にすると約{caMonthly}時間と、情報通信業の一般労働者（月{INFO.total}時間）とほぼ同じ水準です。
            2年目以降は職種によって裁量労働制が適用され、固定残業代は時間外46.0時間/月分（裁量労働制の場合）です。数字の集計方法がそれぞれ異なるため、「激務かどうか」は部署や職種による差も含めて判断する必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            採用ページとESGデータは{RECHECKED}、有価証券報告書（第28期まで）は{CHECKED}に確認しました。口コミサイトの情報は使っていません。
          </p>
        </div>

        <h2>公式に出ている労働時間の数字</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">値</th>
                <th className="p-3 text-left rounded-tr-lg">出典・範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">平均残業時間</td>
                <td className="p-3 text-right whitespace-nowrap">31時間/月</td>
                <td className="p-3 font-normal text-text-secondary">新卒採用 採用概要（期間・対象者の記載なし）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">平均残業時間（エンジニアコース）</td>
                <td className="p-3 text-right whitespace-nowrap">32.7時間/月</td>
                <td className="p-3 text-text-secondary">2028年度エンジニアコース新卒採用（期間・対象者の記載なし）</td>
              </tr>
              {ESG.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">年間総労働時間（一人当たり平均）{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.hours)}時間</td>
                  <td className="p-3 text-text-secondary">ESGデータ（単体）</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100">
                <td className="p-3">平均残業時間（厚生労働省のデータベース）</td>
                <td className="p-3 text-right whitespace-nowrap">掲載なし</td>
                <td className="p-3 text-text-secondary">女性の活躍推進企業データベース・しょくばらぼとも空欄</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※採用ページとESGデータ（FY2024〜FY2026）は{RECHECKED}、FY2023と厚生労働省のデータベースは{CHECKED}に確認しました。
        </p>
        <p className="mb-10">
          年間総労働時間はFY2023の1,995.6時間からFY2024に1,919.8時間へ減り、FY2025は1,940.9時間、FY2026は1,932.7時間でした。
          採用ページの平均残業時間は、年間総労働時間と同じ範囲の数字かどうかが示されていないため、2つの数字を組み合わせて計算することはしていません。
        </p>

        <h2>統計の平均と比べると</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">比較</th>
                <th className="p-3 text-right">サイバーエージェント</th>
                <th className="p-3 text-right rounded-tr-lg">情報通信業（一般労働者）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">残業時間（月）</td>
                <td className="p-3 text-right whitespace-nowrap">31時間（採用ページ）</td>
                <td className="p-3 text-right whitespace-nowrap">{INFO.ot}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">総労働時間（月）</td>
                <td className="p-3 text-right whitespace-nowrap">約{caMonthly}時間（年1,932.7時間÷12）</td>
                <td className="p-3 text-right whitespace-nowrap">{INFO.total}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">総労働時間（年換算）</td>
                <td className="p-3 text-right whitespace-nowrap">1,932.7時間</td>
                <td className="p-3 text-right whitespace-nowrap">約{n(infoAnnual)}時間（月×12）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※統計：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html" target="_blank" rel="noopener noreferrer" className="hover:underline">厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」第2表</a>（事業所規模5人以上・一般労働者・2026年11月15日確認）。月平均・年換算は当サイト計算。会社の公表値と統計は集計方法が異なるため、目安としての比較です。
        </p>
        <p className="mb-10">
          残業時間だけを見ると、採用ページの月31時間は情報通信業の平均の約2倍です。ところが総労働時間で比べると、サイバーエージェント（単体）は情報通信業の一般労働者とほぼ同じ水準になります。
          採用ページの数字が新卒採用の対象職種に限った値なのか、裁量労働制の対象者をどう扱っているのかは記載がなく、この差の理由は公式資料からは確認できませんでした。
          残業時間の統計の詳細は<Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link>にまとめています。
        </p>

        <h2>勤務時間・固定残業代・休日の制度</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "勤務時間：10時〜19時（2年目以降は職種により裁量労働制）", d: "採用概要では「10時～19時(職種によっては裁量労働制適用)」「所定労働時間：08時間00分 休憩60分（残業：有）」とあり、「職種、能力などに応じて2年目以降裁量労働制を適用」と書かれています。エンジニアは2年目から裁量労働制の適用です。フレックスタイム制の記載は確認した公式ページにありませんでした。" },
            { t: "固定残業代の相当時間", d: "裁量労働制の場合は時間外46.0時間/月・深夜46.0時間/月、月給制職種の場合は時間外80.0時間/月・深夜46.0時間/月です。いずれも「固定残業代制超過分別途支給」とされています。固定残業代は、実際の残業がその時間に満たなくても支払われる手当です。" },
            { t: "休日・休暇", d: "完全週休2日制（土曜・日曜）・国民の祝日・夏期休暇（毎年3日間）・年末年始休暇（12月29日〜1月3日）・年次有給休暇（初年度10日間）などです。年間休日の合計日数は採用ページに記載がありませんでした。" },
            { t: "リモートワーク", d: "2020年6月から全従業員を対象に特定の曜日をリモートワークとする「リモデイ」を導入し、有価証券報告書（第28期）では「週２日特定曜日をリモートワーク」と説明されています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          公式サイトでは、カードキーのタイムスタンプやオンライン出勤簿で勤務時間を毎日モニタリングし、月間残業時間が一定時間を超えた場合は産業医との面談を設定するとしています。
          なお、厚生労働省「労働基準関係法令違反に係る公表事案」（令和8年11月30日掲載・令和7年11月1日〜令和8年10月31日の公表分）に、サイバーエージェントの名称は見当たりませんでした（{CHECKED}確認）。この資料は直近1年分の掲載です。
        </p>

        <h2>離職率・有給休暇・勤続年数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">離職率</th>
                <th className="p-3 text-right">有給休暇取得率</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {ESG.map((x, i) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}（{YUHO[i].y}）</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.turnover.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.leave}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{YUHO[i].tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(YUHO[i].salary)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※離職率・有給休暇取得率：ESGデータ（単体）。平均勤続年数・平均年間給与：FY2025までは有価証券報告書（提出会社・各期9月30日現在・{CHECKED}確認）、FY2026はESGデータ（単体・{RECHECKED}確認）。2026年9月期の有価証券報告書は、当サイトではまだ内容を確認していません。
        </p>
        <p className="mb-10">
          第28期の提出会社の従業員数は2,588人、平均年齢{YUHO[2].age}歳、平均勤続年数{YUHO[2].tenure}年です。離職率は8%〜10%の範囲で推移し、FY2026は8.0%でした。有給休暇取得率は5割強です。
          有価証券報告書では、離職率について「適切な従業員の入社・退職は必要と考えており、数値目標は設定しておりません」と記載されています。
          年収や選考の詳細は<Link href="/company/cyberagent/" className={link}>サイバーエージェントへの転職ガイド</Link>、社会人経験の浅い方の応募区分は<Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link>にまとめています。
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
          <li><Link href="/company/cyberagent/" className={link}>サイバーエージェントへの転職ガイド</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/deloitte-consulting-gekimu/" className={link}>デロイト トーマツ コンサルティングは激務か</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">採用ページとESGデータは{RECHECKED}、統計を除くその他の資料は{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
