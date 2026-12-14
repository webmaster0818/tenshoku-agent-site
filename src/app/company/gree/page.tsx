import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/gree/" },
  title: "グリーへの転職は難しい？グループ6社の公開求人112件・必須経験・年収を公式採用ページと有価証券報告書で確認【2026年12月】",
  description:
    "グリー（グリーホールディングス）への転職を、グループ各社の公式採用ページの公開求人112件、有価証券報告書（2026年6月期）、人事データで確認しました。2025年1月の持株会社化で応募先は会社ごとに分かれています。最大人員会社WFSの平均年間給与は723万円です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "グリーへの転職は難しい？グループ6社の公開求人・年収を公式情報で確認【2026年12月】",
    description: "持株会社化後のグリーグループの応募先、公開求人の件数と給与、有価証券報告書の平均年間給与を整理しています。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const pdf = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;

// グループ各社の公式採用ページ（HRMOS・Talentio）に掲載の公開求人（2026年12月14日時点・当サイト集計）
const JOBS = [
  { co: "株式会社WFS（ゲーム）", n: 38, kind: "クリエイティブ16・ビジネス9・ゲームデザイン6・エンジニアリング6・キャリア相談窓口1", pay: "年収提示7件（エンジニア職 500万〜1,000万円など）・ほかは応相談" },
  { co: "株式会社REALITY（ライブエンターテインメント）", n: 31, kind: "エンジニア9・デザイナー/アート7・企画7・ビジネス6・その他2", pay: "年収提示15件（エンジニア職 500万〜1,200万円など）" },
  { co: "グリーホールディングス", n: 20, kind: "法務・経理・人事・広報・内部監査・セキュリティなどコーポレート系", pay: "20件すべて応相談" },
  { co: "株式会社グリー（AI・GREE Platform）", n: 9, kind: "エンジニアリング3・プランナー/ディレクター3・デザイナー1・PM1・ビジネス1", pay: "年収提示8件（380万〜1,000万円）" },
  { co: "グリーエンターテインメント（アニメ・マンガ・MD）", n: 8, kind: "アニメ制作・プロデューサー系7・コーポレート責任者1", pay: "—" },
  { co: "グリーエックス株式会社（DX）", n: 6, kind: "正社員4・アルバイト1・派遣1", pay: "年収提示4件（400万〜800万円）" },
];
const JOBS_TOTAL = JOBS.reduce((a, b) => a + b.n, 0);

// 有価証券報告書「従業員の状況」
const YUHO = [
  { ki: "第20期（2024年6月30日現在）", doc: "S100UFY3", co: "グリー株式会社（持株会社化の前）", n: "328名", age: "38.6歳", ten: "6.9年", pay: "8,123千円" },
  { ki: "第21期（2025年6月30日現在）", doc: "S100WQWX", co: "グリーホールディングス", n: "123名", age: "40.2歳", ten: "6.9年", pay: "8,653千円" },
  { ki: "第22期（2026年6月30日現在）", doc: "S100Z3F1", co: "グリーホールディングス", n: "122名", age: "41.8歳", ten: "6.9年", pay: "9,054千円" },
];
const BIG = [
  { co: "グリーホールディングス（提出会社・全員が全社共通部門）", n: "122名", age: "41.8歳", ten: "6.9年", pay: "9,054千円" },
  { co: "株式会社WFS（最大人員会社）", n: "666名", age: "38.3歳", ten: "5.0年", pay: "7,231千円" },
  { co: "グリーエックス株式会社（2番目）", n: "205名", age: "34.8歳", ten: "4.4年", pay: "6,566千円" },
];

// グループ人事データ（グリーホールディングス及び連結子会社の正社員・契約社員・6月期）
const HR = [
  { y: "2024年", grad: 28, mid: 247, quit: "13.0%", mgr: "10.8%" },
  { y: "2025年", grad: 29, mid: 209, quit: "16.6%", mgr: "13.8%" },
  { y: "2026年", grad: 22, mid: 190, quit: "11.5%", mgr: "17.2%" },
];
const midShare = (x: { grad: number; mid: number }) => `${((x.mid / (x.grad + x.mid)) * 100).toFixed(1)}%`;

const faq = [
  {
    q: "グリーへの転職は難しいですか？",
    a: `難しさを示す公式の数値（応募倍率など）は公表されていません。確認できる事実として、グループの中途入社者は2026年6月期に190人で、新卒入社者22人を大きく上回っています（グリーホールディングス 人事関連データ）。一方、公開求人の多くは職種ごとの実務経験を求めており、たとえばREALITYのサーバーエンジニアは開発経験3年以上、グリーホールディングスの事業法務スタッフは企業法務の実務経験（目安5年以上）が必須です（${CHECKED}確認）。`,
  },
  {
    q: "グリーの平均年収はいくらですか？",
    a: "第22期 有価証券報告書（2026年6月30日現在）では、持株会社グリーホールディングスの平均年間給与は9,054千円（122名・平均41.8歳）です。ただし122名は全員が全社共通（管理部門）の所属です。ゲーム事業の株式会社WFSは7,231千円（666名・38.3歳）、DX事業のグリーエックスは6,566千円（205名・34.8歳）と記載されています。",
  },
  {
    q: "グリーの中途採用はどこから応募しますか？",
    a: "2025年1月1日の持株会社化により、グリー株式会社はグリーホールディングスに社名を変え、事業はグループ会社に分かれました。キャリア採用はグループ各社の採用ページ（HRMOS・Talentio）から会社ごとに応募します。2026年12月14日時点で、WFS 38件、REALITY 31件、グリーホールディングス 20件、株式会社グリー 9件、グリーエンターテインメント 8件、グリーエックス 6件の公開求人がありました（当サイト集計）。",
  },
  {
    q: "グリーに未経験や第二新卒で応募できる求人はありますか？",
    a: "REALITYに職種名で第二新卒を対象とする求人が2件ありました（2026年12月14日時点）。コンテンツディレクター（未経験歓迎／第二新卒枠）は求めるスキルに職務経験年数の記載がありません。ビジネス職オープンポジション（未経験/第二新卒歓迎・ポテンシャル採用）は年収400万〜800万円で、求めるスキルに営業経験2年以上が含まれます。",
  },
  {
    q: "グリーの選考フローはどうなっていますか？",
    a: "求人票に書かれた標準的な流れは、REALITYが「書類選考 + 面接3回程度 + （合格の場合）オファー面談」、株式会社グリーが「書類選考 + 面接3回程度 + 適性検査 + （合格の場合）オファー面談」、グリーエックスが書類選考・一次面接・二次面接・最終面接です。WFSとグリーホールディングスの求人票にはほとんど記載がありません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "グリーホールディングス 会社概要", url: "https://hd.gree.net/jp/ja/corporate/summary/" },
  { label: "グリーホールディングス 沿革", url: "https://hd.gree.net/jp/ja/corporate/origin/" },
  { label: "グリーホールディングス グループ会社", url: "https://hd.gree.net/jp/ja/corporate/group/" },
  { label: "グリーホールディングス キャリア採用", url: "https://hd.gree.net/jp/ja/recruit/career/" },
  { label: "グリーホールディングス 新卒採用 募集職種", url: "https://hd.gree.net/jp/ja/recruit/position/" },
  { label: "グリーホールディングス 求人一覧（HRMOS）", url: "https://hrmos.co/pages/gree/jobs" },
  { label: "株式会社WFS 求人一覧（HRMOS）", url: "https://hrmos.co/pages/wfs/jobs" },
  { label: "株式会社REALITY 求人一覧（HRMOS）", url: "https://hrmos.co/pages/1218800560317673472/jobs" },
  { label: "株式会社グリー 求人一覧（HRMOS）", url: "https://hrmos.co/pages/greeinc/jobs" },
  { label: "グリーエックス 求人一覧（HRMOS）", url: "https://hrmos.co/pages/gree-x/jobs" },
  { label: "グリーホールディングス サステナビリティ 人事関連データ", url: "https://hd.gree.net/jp/ja/sustainability/social/employee/" },
  { label: "グリーホールディングス サステナビリティ ダイバーシティ", url: "https://hd.gree.net/jp/ja/sustainability/social/diversity/" },
  { label: "グリーホールディングス 2027年6月期 第1四半期決算短信（2026年11月11日）", url: "https://ssl4.eir-parts.net/doc/3632/tdnet/2911344/00.pdf" },
  { label: "グリーホールディングス 第22期 有価証券報告書（EDINET・S100Z3F1）", url: pdf("S100Z3F1") },
  { label: "グリーホールディングス 第21期 有価証券報告書（EDINET・S100WQWX）", url: pdf("S100WQWX") },
  { label: "グリー 第20期 有価証券報告書（EDINET・S100UFY3）", url: pdf("S100UFY3") },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "グリーへの転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            グリーへの転職は難しい？グループ6社の公開求人{JOBS_TOTAL}件・必須経験・年収を公式採用ページと有価証券報告書で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${JOBS_TOTAL}件`, l: "グループ6社の公開求人（2026年12月14日）" },
              { v: "190人", l: "グループの中途入社者（2026年6月期）" },
              { v: "723万円", l: "最大人員会社WFSの平均年間給与" },
              { v: "905万円", l: "持株会社の平均年間給与（管理部門122名）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            グリーは<strong>2025年1月1日に持株会社体制へ移行</strong>し、グリー株式会社はグリーホールディングスに社名を変えました。ゲームはWFS、ライブ配信アプリはREALITYなど、事業ごとに会社が分かれており、中途採用も会社ごとに応募します。
            グループの中途入社者は2026年6月期に190人で、新卒入社者（22人）の約8.6倍です。公開求人の多くは職種ごとの実務経験を必須としていますが、REALITYには第二新卒を対象とする求人もあります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、グリーホールディングスと各社の公式採用ページ、有価証券報告書、人事関連データで確認した内容です。口コミや選考の体験談は掲載していません。
          </p>
        </div>

        <h2>グループ会社別の公開求人（{CHECKED}時点）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（事業）</th>
                <th className={thc}>公開求人</th>
                <th className="p-3 text-left">内訳</th>
                <th className="p-3 text-left rounded-tr-lg">給与の表示</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.co} className="border-b border-gray-100">
                  <td className="p-3">{x.co}</td>
                  <td className={thc}>{x.n}件</td>
                  <td className="p-3">{x.kind}</td>
                  <td className="p-3">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※グリーホールディングス キャリア採用ページから案内されている各社の求人一覧（HRMOS・Talentio）を{CHECKED}に取得し、当サイトで集計しました。契約社員・アルバイト・派遣・業務委託を含みます。REALITY Studios・DADAN・ExPlayは公開求人0件、グリービジネスオペレーションズは「現在、採用募集は行っておりません」でした。非公開の求人は含みません。
        </p>
        <p className="mb-10">
          HRMOSに掲載された104件のうち、年収の範囲を書いているのは34件でした。多くの求人で月額は「45時間分の時間外手当相当額を含み支給。※超過分支給有」とされ、給与改定と賞与は年2回（2月・8月）です。
          必須条件の例として、REALITYのサーバーエンジニアは「toC向けアプリケーションの開発経験（3年以上）」、株式会社グリーのWeb Gameサーバーサイドは「LAMP環境」での経験3年以上に加えて生成AIを業務に活用した経験、グリーホールディングスの事業法務スタッフは「企業法務に関する実務経験（目安５年以上）」を挙げています（法務の求人を扱うサービスは<Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link>で比較しています）。
          ほかのゲーム会社の年収は<Link href="/company/capcom/" className={link}>カプコンへの転職</Link>、<Link href="/company/nintendo/" className={link}>任天堂への転職</Link>でも整理しています。
        </p>

        <h3>第二新卒を対象とするREALITYの2件</h3>
        <p className="mb-10">
          REALITYの「【未経験歓迎／第二新卒枠】コンテンツディレクター」は、求めるスキルが「社会人としての基礎的なマナー・就業意識をお持ちの方」「週3日以上のオフィス出社を前提とした勤務が可能な方」などで、職務経験年数の条件がありません（給与は応相談）。
          「【未経験/第二新卒歓迎】ビジネス職 オープンポジション（ポテンシャル採用）」は年収4,000,000円〜8,000,000円で、求めるスキルに「営業経験2年以上（顧客折衝、KPIを追ってきた経験）」が含まれます。一次面接までにREALITYアプリの利用を求めています。
          第二新卒の転職の進め方は<Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link>にまとめています。
        </p>

        <h2>平均年間給与（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">期・会社</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.doc} className="border-b border-gray-100">
                  <td className="p-3">{x.ki}<span className="block text-xs text-text-muted">{x.co}・EDINET {x.doc}</span></td>
                  <td className={thc}>{x.n}</td>
                  <td className={thc}>{x.age}</td>
                  <td className={thc}>{x.ten}</td>
                  <td className={thc}>{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          提出会社の従業員は、第20期の328名から第21期は123名に減りました。有価証券報告書は「持株会社体制へ移行したことに伴い、GREE Platform事業、開発共通部門の一部及びそれらに従事する従業員を新設した事業子会社へ承継させたため」と説明しています。
          第22期の提出会社122名はすべて全社（共通）の所属のため、9,054千円は管理部門の平均です。同じ報告書には、従業員の多い会社の値も記載されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（第22期 有価証券報告書）</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {BIG.map((x) => (
                <tr key={x.co} className="border-b border-gray-100">
                  <td className="p-3">{x.co}</td>
                  <td className={thc}>{x.n}</td>
                  <td className={thc}>{x.age}</td>
                  <td className={thc}>{x.ten}</td>
                  <td className={thc}>{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※グリーホールディングス 第22期 有価証券報告書（2026年6月30日現在）。WFSは前期比1.6%増、グリーエックスは4.8%増と記載されています。従業員数は就業人員です。{CHECKED}確認。
        </p>

        <h2>中途入社者数・離職率（グループ人事データ）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度（6月期）</th>
                <th className={thc}>新入社員</th>
                <th className={thc}>中途入社者</th>
                <th className={thc}>入社者に占める中途の割合</th>
                <th className={thc}>正社員の離職率</th>
                <th className="p-3 text-right rounded-tr-lg">女性管理職比率</th>
              </tr>
            </thead>
            <tbody>
              {HR.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.grad}人</td>
                  <td className={thc}>{x.mid}人</td>
                  <td className={thc}>{midShare(x)}</td>
                  <td className={thc}>{x.quit}</td>
                  <td className={thc}>{x.mgr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※グリーホールディングス 人事関連データ（グリーホールディングス及び連結子会社の正社員・契約社員・{CHECKED}確認）。「入社者に占める中途の割合」は中途入社者÷（新入社員＋中途入社者）で当サイトが計算した値で、会社の公表値ではありません。
        </p>
        <p className="mb-10">
          入社者の約9割が中途入社です。ダイバーシティのページでは「中途採用者については、毎年積極的な採用活動を行っていることもあり、管理職全体の85.3%を占めています」と説明されています。
          グループの連結従業員数は2023年6月期の1,610名から2026年6月期は1,474名に減っており、連結売上高も75,440百万円から51,324百万円に減少しています（第22期 有価証券報告書）。
          2026年11月の第1四半期決算短信では、投資事業からの撤退と、セグメント名の変更（VTuber事業→ライブエンターテインメント事業など）が発表されました。応募の前に、志望する会社の事業の状況を決算資料で確認しておくと安心です。
        </p>

        <h2>新卒採用の給与（参考）</h2>
        <p className="mb-10">
          グループの新卒採用（2028年卒）は、エンジニア職が学部卒で想定年収4,800,000円～（月額400,000円・45時間相当分のみなし時間外手当を含む）、エンタメ総合職・ゲームプランナー職・デザイナー職が学部卒で想定年収4,200,000円〜（月額350,000円）です（新卒採用 募集職種ページ）。
          中途採用の年収の範囲（380万〜1,200万円）と比べる際の目安になります。年収840万円（月収70万円）の手取りは<Link href="/knowledge/gesshu-70man-tedori/" className={link}>月収70万円の手取り</Link>で試算しています。ほかのゲーム・IT企業の年収は<Link href="/company/dena/" className={link}>DeNAへの転職</Link>、<Link href="/company/mixi/" className={link}>MIXIへの転職</Link>でも整理しています。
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
          <li><Link href="/company/" className={link}>企業別転職ガイド一覧</Link></li>
          <li><Link href="/company/dena/" className={link}>DeNAへの転職</Link></li>
          <li><Link href="/knowledge/dena-dai2-shinsotsu/" className={link}>DeNAに第二新卒で入れるか</Link></li>
          <li><Link href="/company/mixi/" className={link}>MIXIへの転職</Link></li>
          <li><Link href="/company/cyberagent/" className={link}>サイバーエージェントへの転職</Link></li>
          <li><Link href="/company/capcom/" className={link}>カプコンへの転職</Link></li>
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
