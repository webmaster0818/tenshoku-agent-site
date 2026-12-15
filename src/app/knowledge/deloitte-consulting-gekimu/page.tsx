import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/deloitte-consulting-gekimu/" },
  title: "デロイト トーマツ コンサルティングは激務？公表されている平均残業は月11.5時間・初任給は固定残業40時間分を含む【厚労省データベース・公式募集要項で確認】",
  description:
    "デロイト トーマツ コンサルティングが激務かを、厚生労働省の女性の活躍推進企業データベースと公式の募集要項で確認しました。2025年12月の合併後の合同会社デロイト トーマツの平均残業時間は月11.5時間（コンサルタント職11.7時間）です。数字の範囲と限界も説明しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デロイト トーマツ コンサルティングは激務？公表データの平均残業は月11.5時間",
    description: "厚生労働省のデータベースと公式募集要項から、残業時間・勤続年数・勤務制度を確認しています。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省「女性の活躍推進企業データベース」オープンデータ（合同会社デロイト トーマツ・法人番号3010001076738）
// ※令和8年度（直近事業年度）5月末時点。企業のデータ更新日 2026年8月28日
const OT = { all: 11.5, cs: 11.7, os: 0.5 };
const TENURE = [
  { k: "CS（クライアントサービス）", m: 3.2, f: 3.1 },
  { k: "OS（管理部門など）", m: 2.9, f: 2.1 },
];
// 厚生労働省「毎月勤労統計調査 2025年分結果確報」第2表（事業所規模5人以上・一般労働者・所定外労働時間）
const MAIKIN = { all: 13.2, gakujutsu: 14.2, info: 16.5 };

const faq = [
  {
    q: "デロイト トーマツ コンサルティングの残業時間は公表されていますか？",
    a: `デロイト トーマツ コンサルティング合同会社は2025年12月1日に合併し、現在は合同会社デロイト トーマツの一部です。厚生労働省「女性の活躍推進企業データベース」で合同会社デロイト トーマツが公表している一月当たりの平均残業時間は、対象正社員で${OT.all}時間、コンサルタントなどの雇用管理区分「CS」で${OT.cs}時間です（令和8年度5月末時点）。コンサルティング部門だけの数字は公表されていません。`,
  },
  {
    q: "平均残業11.5時間は多いですか、少ないですか？",
    a: `厚生労働省「毎月勤労統計調査 2025年分」の一般労働者の所定外労働時間は月${MAIKIN.all}時間、学術研究・専門・技術サービス業は月${MAIKIN.gakujutsu}時間で、公表値はこれを下回ります。ただし、データベースには残業時間の定義（法定時間外か、管理職や裁量労働の対象者を含むか）が書かれておらず、統計と同じ条件で比べられるとは限りません。`,
  },
  {
    q: "給与に固定残業代は含まれていますか？",
    a: "公式の新卒募集要項（2028年入社）では、基準給与年額（学士卒5,803,200円・修士卒6,001,200円）に「固定時間外手当（月40時間分）を含みます」とあり、月40時間を超えた時間外勤務・深夜勤務・休日勤務の割増賃金は別途支給と書かれています。",
  },
  {
    q: "勤務時間や休日はどうなっていますか？",
    a: "同じ募集要項では、勤務時間は「フレックスタイム制（コアタイムなし、標準労働時間7時間）」、休日は土曜・日曜・祝日・年末年始です。グループの中途採用FAQでは、リモートワークは可能で、出社頻度は各社・各ポジションにより異なるとされています。",
  },
  {
    q: "長時間労働を減らす目標はありますか？",
    a: "次世代育成支援対策推進法に基づく行動計画（令和4年6月1日〜令和9年5月31日）で、フルタイム労働者一人当たりの各月の法定時間外労働と法定休日労働の合計を30時間未満とする目標を掲げ、令和8年1月から月次で労働時間をモニタリングするとしています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「女性の活躍推進企業データベース」オープンデータ（合同会社デロイト トーマツ）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/download_nb.html?w=99" },
  { label: "厚生労働省「しょくばらぼ」（職場情報総合サイト）", url: "https://shokuba.mhlw.go.jp/" },
  { label: "厚生労働省「両立支援のひろば」合同会社デロイト トーマツ（従業員数・育児休業取得率）", url: "https://ryouritsu.mhlw.go.jp/hiroba/search_dtl.php?cn=149960" },
  { label: "合同会社デロイト トーマツ 次世代育成支援対策推進法に基づく一般事業主行動計画", url: "https://ryouritsu.mhlw.go.jp/hiroba/planfile2/2026/202607061010253295987_1.pdf" },
  { label: "合同会社デロイト トーマツ 女性活躍推進法に基づく一般事業主行動計画（2026年6月1日〜2028年5月31日）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/planfile2/2026/20260706808144161264_1.pdf" },
  { label: "デロイト トーマツ コンサルティング 新卒採用 募集要項（勤務時間・給与・休日）", url: "https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-consulting-students.html" },
  { label: "デロイト トーマツ グループ 中途採用 FAQ（リモートワーク）", url: "https://www.deloitte.com/jp/ja/careers/experienced.html" },
  { label: "デロイト トーマツ グループ ニュースリリース（2025年12月1日付合併の正式決定）", url: "https://www.deloitte.com/jp/ja/about/press-room/nr20251010.html" },
  { label: "国税庁 法人番号公表サイト 合同会社デロイト トーマツ（変更履歴）", url: "https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=3010001076738" },
  { label: "厚生労働省「労働基準関係法令違反に係る公表事案」（令和8年11月30日掲載）", url: "https://www.mhlw.go.jp/content/001725374.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "デロイト トーマツ コンサルティングは激務か" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            デロイト トーマツ コンサルティングは激務？公表されている平均残業は月11.5時間・初任給は固定残業40時間分を含む【厚労省データベース・公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${OT.all}時間`, l: "一月当たりの平均残業時間（対象正社員・令和8年度5月末時点）" },
              { v: `${OT.cs}時間`, l: "同・雇用管理区分CS（クライアントサービス）" },
              { v: "月40時間分", l: "新卒の基準給与に含まれる固定時間外手当" },
              { v: "9,973人", l: "合同会社デロイト トーマツの従業員数（2026年6月1日）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            デロイト トーマツ コンサルティング合同会社は<strong>2025年12月1日に合併し、現在は合同会社デロイト トーマツ</strong>の一部です。合併後の会社が厚生労働省のデータベースで公表している一月当たりの平均残業時間は<strong>対象正社員で{OT.all}時間、クライアントサービス（CS）区分で{OT.cs}時間</strong>で、全産業の一般労働者の平均（月{MAIKIN.all}時間）を下回ります。
            一方、新卒の基準給与には固定時間外手当（月40時間分）が含まれています。公表値は全社の平均で、定義も示されていないため、プロジェクトや時期による忙しさの差は数字からは分かりません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            データベース・募集要項・行動計画は、いずれも{CHECKED}に確認しました。口コミサイトの情報は使っていません。
          </p>
        </div>

        <h2>会社の範囲：コンサルティング単独の数字はない</h2>
        <p className="mb-4">
          国税庁の法人番号公表サイトでは、合同会社デロイト トーマツ（法人番号3010001076738）が令和7年12月1日にデロイト トーマツ コンサルティング合同会社とデロイト トーマツ リスクアドバイザリー合同会社を合併したと記録されています。
          グループのニュースリリースでも、コンサルティング・ファイナンシャルアドバイザリー・リスクアドバイザリーの3社が2025年12月1日付で合併し、名称を「合同会社デロイト トーマツ」とすると発表されています。
        </p>
        <p className="mb-10">
          現在、厚生労働省の「女性の活躍推進企業データベース」「しょくばらぼ」「両立支援のひろば」に載っているのは合併後の合同会社デロイト トーマツの数字で、旧デロイト トーマツ コンサルティングの登録はありません。
          このページの数字は、コンサルティングに加えてファイナンシャルアドバイザリー・リスクアドバイザリーの業務も含む会社全体（単体・従業員9,973人）の値です。
        </p>

        <h2>公表されている残業時間と勤続年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right rounded-tr-lg">合同会社デロイト トーマツ</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">一月当たりの平均残業時間（対象正社員）</td>
                <td className="p-3 text-right whitespace-nowrap">{OT.all}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">同・CS（クライアントサービス）</td>
                <td className="p-3 text-right whitespace-nowrap">{OT.cs}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">同・OS（管理部門など）</td>
                <td className="p-3 text-right whitespace-nowrap">{OT.os}時間</td>
              </tr>
              {TENURE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">平均継続勤務年数・{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">男性{x.m}年／女性{x.f}年</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100">
                <td className="p-3">採用の競争倍率・CS</td>
                <td className="p-3 text-right whitespace-nowrap">男性36.8倍／女性37.8倍</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">育児休業取得率（2025年6月〜2026年5月）</td>
                <td className="p-3 text-right whitespace-nowrap">男性89%／女性91%</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">有給休暇取得率・離職率</td>
                <td className="p-3 text-right whitespace-nowrap">公表なし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※残業時間・勤続年数・競争倍率：厚生労働省「女性の活躍推進企業データベース」オープンデータ（令和8年度（直近事業年度）5月末時点・企業のデータ更新日2026年8月28日）。育児休業取得率・従業員数：厚生労働省「両立支援のひろば」。{CHECKED}確認。CS・OSは会社が定めた雇用管理区分の名称で、当サイトでは一般的な呼び方を補っています。
        </p>
        <p className="mb-10">
          平均残業時間はCS区分でも月{OT.cs}時間で、OS区分（月{OT.os}時間）との差はありますが、公表値の上では長時間とはいえない水準です。
          ただし、データベースには残業時間の集計方法（法定時間外労働か、管理職や裁量労働の対象者を含むか）が示されていません。また、平均継続勤務年数はCS・OSとも男女で2〜3年台です。合併後の会社の数字のため、旧会社からの通算かどうかも記載からは確認できませんでした。
        </p>

        <h2>統計の平均残業時間と比べると</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">比較対象</th>
                <th className="p-3 text-right rounded-tr-lg">月の残業時間</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">合同会社デロイト トーマツ（CS区分）</td>
                <td className="p-3 text-right whitespace-nowrap">{OT.cs}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">学術研究，専門・技術サービス業（一般労働者）</td>
                <td className="p-3 text-right whitespace-nowrap">{MAIKIN.gakujutsu}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">情報通信業（一般労働者）</td>
                <td className="p-3 text-right whitespace-nowrap">{MAIKIN.info}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">調査産業計（一般労働者）</td>
                <td className="p-3 text-right whitespace-nowrap">{MAIKIN.all}時間</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒の基準給与に含まれる固定時間外手当</td>
                <td className="p-3 text-right whitespace-nowrap">40時間分</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">次世代法の行動計画の目標（法定時間外＋法定休日労働）</td>
                <td className="p-3 text-right whitespace-nowrap">各月30時間未満</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※統計：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html" target="_blank" rel="noopener noreferrer" className="hover:underline">厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」第2表</a>（事業所規模5人以上・一般労働者の所定外労働時間・2026年11月15日確認）。会社の公表値と統計は集計方法が異なるため、目安としての比較です。
        </p>
        <p className="mb-10">
          公表値は業種の平均を下回る一方で、給与には月40時間分の固定時間外手当が含まれ、行動計画では「各月30時間未満」を目標にしています。固定時間外手当は実際の残業が40時間に満たなくても支払われる手当で、40時間の残業を前提とするものではありません。
          行動計画の措置として令和8年1月から月次の労働時間モニタリングを始めるとしており、長時間労働の抑制が会社の課題として扱われていることは読み取れます。業務量はプロジェクトや繁忙期によって変わるため、選考では配属予定の領域の働き方を直接確認するのが確実です。
          残業時間の統計の詳細は<Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link>にまとめています。
        </p>

        <h2>勤務時間・休日・リモートワークの制度</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "勤務時間：フレックスタイム制（コアタイムなし）", d: "新卒募集要項（2028年入社）では「フレックスタイム制（コアタイムなし、標準労働時間7時間）」です。裁量労働制の適用については、確認した公式ページに記載がありませんでした。" },
            { t: "給与：固定時間外手当（月40時間分）込み", d: "基準給与年額は学士卒5,803,200円・修士卒6,001,200円で、月40時間を超える時間外勤務・深夜勤務・休日勤務の割増賃金は別途支給されます。" },
            { t: "休日・休暇", d: "休日は土曜・日曜・祝日・年末年始です。休暇は年次有給休暇・特別有給休暇・慶弔休暇・育児参加奨励休暇・配偶者出産休暇などが挙げられています。" },
            { t: "リモートワーク", d: "グループの中途採用FAQでは「リモートワークはできますか？ 可能です。出社頻度は各社、各ポジションにより異なります。」とされています。女性活躍推進法の行動計画では、フレックスタイム制・在宅勤務・FWP勤務制度の充実を取組に挙げています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          なお、厚生労働省「労働基準関係法令違反に係る公表事案」（令和8年11月30日掲載・令和7年11月1日〜令和8年10月31日の公表分）に、デロイト トーマツの名称は見当たりませんでした（{CHECKED}確認）。この資料は直近1年分の掲載で、過去のすべての事案を示すものではありません。
        </p>

        <h2>「激務かどうか」を転職前に確かめる方法</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "配属予定の領域とプロジェクトの稼働状況を聞く", d: "公表値は約1万人の会社全体の平均です。コンサルティングの中でも領域や案件によって業務量が変わるため、面接では配属予定のチームの直近の残業時間や繁忙期を具体的に質問するのが確実です。" },
            { t: "固定時間外手当の時間数と超過分の扱いを確認する", d: "提示年収に何時間分の固定時間外手当が含まれているか、超過分がどう支払われるかは、中途採用の条件通知でも確認できます。新卒の募集要項では月40時間分で、超過分は別途支給です。" },
            { t: "コンサル業界に詳しい転職エージェントを使う", d: "コンサル特化の転職エージェントは、ファームごとの選考や配属の情報を持っている場合があります。比較は下のページにまとめています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          コンサル業界の転職エージェントは<Link href="/industry/consulting/" className={link}>コンサル転職エージェントの比較</Link>、社会人経験が浅い方は<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>もあわせてご覧ください。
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
          <li><Link href="/knowledge/deloitte-tenshoku/" className={link}>デロイトへの転職</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/it-consul-yametoke/" className={link}>ITコンサルはやめとけと言われる理由</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/cyberagent-gekimu/" className={link}>サイバーエージェントは激務か</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">統計を除き、いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
