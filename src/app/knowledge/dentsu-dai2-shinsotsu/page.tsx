import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/dentsu-dai2-shinsotsu/" },
  title: "電通に第二新卒で入れる？「オープンポジション（第二新卒採用）」は社会人経験2年以上〜4年目相当が対象・新卒採用も30歳未満なら既卒可【公式採用ページで確認】",
  description:
    "株式会社電通に第二新卒で応募できるかを、公式のキャリア採用・新卒採用ページで確認しました。第二新卒向けのオープンポジションの応募条件・配属・モデル年収580〜620万円、新卒採用の応募資格（30歳未満・既卒可）、新卒・中途の採用者数を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "電通に第二新卒で入れる？第二新卒採用の条件を公式採用ページで確認",
    description: "第二新卒採用は社会人経験2年以上〜4年目相当が対象です。新卒採用の応募資格と採用者数も掲載しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 電通グループ Non-financial Databook 2026「人財採用_（株）電通」（新卒は各年度4月1日入社）
const HIRES = [
  { y: "2021年度", newGrad: 115, career: 44 },
  { y: "2022年度", newGrad: 97, career: 78 },
  { y: "2023年度", newGrad: 120, career: 254 },
  { y: "2024年度", newGrad: 143, career: 87 },
  { y: "2025年度", newGrad: 148, career: 86 },
];
const share = (c: number, g: number) => `${((c / (c + g)) * 100).toFixed(1)}%`;

// キャリア採用 募集一覧（HRMOS）に掲載中の募集の必須経験（2026年12月7日時点・抜粋）
const JOBS = [
  { job: "オープンポジション（第二新卒採用）", req: "社会人経験2年以上～4年目相当の経験", pay: "580～620万円" },
  { job: "【東京】ビジネスプロデューサー（営業職）", req: "社会人として2年以上の実務経験", pay: "580～1,500万円" },
  { job: "【関西】ビジネスプロデューサー（営業職）", req: "社会人として2年以上の実務経験", pay: "580～1,500万円" },
  { job: "事業コンサルタント", req: "3年以上のコンサルティング業務経験、または事業会社での事業変革・事業創造の経験", pay: "580～1,500万円" },
  { job: "AIコンサルタント", req: "3年以上のコンサルティング業務経験とAI関連プロジェクトの経験", pay: "1,000万円～" },
  { job: "自社ECプランナー", req: "自社EC事業全般の基本的知識と導入・グロースの経験（年数の記載なし）", pay: "580～1,500万円" },
  { job: "データサイエンティスト", req: "SQL・Python/R・API連携・BIのいずれかの実務経験（年数の記載なし）", pay: "580～1,500万円" },
];

const faq = [
  {
    q: "電通に第二新卒の採用枠はありますか？",
    a: `あります。株式会社電通のキャリア採用では「オープンポジション（第二新卒採用）」を募集しており、必須の条件は「社会人経験2年以上～4年目相当のご経験」です（${CHECKED}確認）。電通のキャリア採用サイトのお知らせでは、2026年2月9日に応募を開始したと案内されています。`,
  },
  {
    q: "社会人1年目でも電通の第二新卒採用に応募できますか？",
    a: "オープンポジション（第二新卒採用）の必須条件は社会人経験2年以上のため、1年目の方は条件を満たしません。一方、新卒採用（2028年卒）の総合職の応募資格は「2028年4月1日入社時点で30歳未満の方（学歴不問・既卒可）」で、就業経験がないことは条件になっていません。",
  },
  {
    q: "第二新卒採用で入社するとどの部署に配属されますか？",
    a: "募集要項では、ビジネスプロデュース（営業職）またはメディア業務推進のいずれかに配属の可能性があるとされています。「クリエイティブ、マーケティング領域への初任配属は予定しておりません」と明記されているため、クリエイティブ職を希望する場合は、新卒採用のデジタルクリエイティブ枠・アート枠の応募資格を確認する必要があります。",
  },
  {
    q: "電通の第二新卒採用の年収はどのくらいですか？",
    a: "オープンポジション（第二新卒採用）の募集要項には「モデル年収：580～620万円」と記載されています。新卒の初任給（2026年4月入社の実績）は、基本給275,600円・リモートワーク手当5,200円・固定時間外手当（30時間分）75,225円の合計356,025円です。",
  },
  {
    q: "電通のキャリア採用に年齢制限はありますか？",
    a: "キャリア採用のよくある質問で「応募資格に年齢制限は設けておりません」と回答されています。選考では経験・専門性を考慮して総合的に判断するとされています。不合格となった職種に、選考から1年未満で再応募することはできません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "電通 採用情報（オープンポジション（第二新卒採用）の案内）", url: "https://www.dentsu.co.jp/careers/" },
  { label: "電通 キャリア採用サイト", url: "https://www.career.dentsu.jp/career/" },
  { label: "電通 キャリア採用 選考プロセス", url: "https://www.career.dentsu.jp/career/process.html" },
  { label: "電通 キャリア採用 よくある質問", url: "https://www.career.dentsu.jp/career/faq.html" },
  { label: "電通 キャリア採用 オープンポジション（第二新卒採用）募集要項（HRMOS）", url: "https://hrmos.co/pages/dentsu/jobs/2S_00001" },
  { label: "電通 キャリア採用 募集一覧（HRMOS）", url: "https://hrmos.co/pages/dentsu" },
  { label: "電通 新卒採用 エントリー・募集要項（2028年卒）", url: "https://www.career.dentsu.jp/recruit/2028/recruit/entry.html" },
  { label: "株式会社電通 会社概要", url: "https://www.dentsu.co.jp/aboutus/summary/" },
  { label: "電通グループ Non-financial Databook 2026（人財採用）", url: "https://www.group.dentsu.com/jp/sustainability/common/excel/databook2026.xlsx" },
  { label: "EDINET 株式会社電通グループ 第177期 有価証券報告書（S100XS0O）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XS0O.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "電通に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            電通に第二新卒で入れる？「オープンポジション（第二新卒採用）」は社会人経験2年以上〜4年目相当が対象・新卒採用も30歳未満なら既卒可【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "あり", l: "第二新卒採用の募集（オープンポジション）" },
              { v: "2年以上", l: "第二新卒採用の必須の社会人経験（〜4年目相当）" },
              { v: "580〜620万円", l: "第二新卒採用のモデル年収（募集要項）" },
              { v: "30歳未満", l: "新卒採用の応募資格（2028年4月1日時点・既卒可）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            株式会社電通には<strong>「オープンポジション（第二新卒採用）」という第二新卒向けの募集があり、必須の条件は社会人経験2年以上～4年目相当</strong>です。配属はビジネスプロデュース（営業職）またはメディア業務推進で、クリエイティブ・マーケティング領域への初任配属は予定されていません。
            社会人1年目で条件に届かない場合も、新卒採用の総合職は「2028年4月1日入社時点で30歳未満の方（学歴不問・既卒可）」が応募資格で、就業経験がないことは条件になっていません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            電通の採用サイト・キャリア採用の募集要項（HRMOS）・電通グループのデータブックと有価証券報告書は、いずれも{CHECKED}に確認しました。募集職種と応募条件は随時変わります。
          </p>
        </div>

        <h2>経験年数で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募できる区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">社会人1年目〜（2028年4月1日時点で30歳未満）</td>
                <td className="p-3 font-bold text-navy">新卒採用（総合職・デジタルクリエイティブ枠・アート枠）</td>
                <td className="p-3 text-text-secondary">「2028年4月1日⼊社時点で30歳未満の⽅（学歴不問・既卒可）」（2028年卒 募集要項）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社会人経験2年以上〜4年目相当</td>
                <td className="p-3 font-bold text-navy">オープンポジション（第二新卒採用）</td>
                <td className="p-3 text-text-secondary">「社会人経験2年以上～4年目相当のご経験」（募集要項の必須条件）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社会人経験2年以上で、職種の経験がある</td>
                <td className="p-3 font-bold text-navy">キャリア採用（ポジション別）</td>
                <td className="p-3 text-text-secondary">ビジネスプロデューサー（営業職）は「社会人として2年以上の実務経験」など、募集ごとに記載</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※電通 新卒採用 募集要項（2028年卒）・キャリア採用 募集要項（HRMOS）（{CHECKED}確認）。新卒採用では、エントリー開始時点で教育機関に在籍している方は2028年3月までに卒業・修了することが条件です。
        </p>
        <p className="mb-10">
          新卒採用の待遇は、2026年4月入社の実績で初任給の合計356,025円（基本給275,600円・リモートワーク手当5,200円・固定時間外手当30時間分75,225円）、入社人数は156名です。
          新卒採用の募集要項に就業経験についての制限は書かれていませんが、第二新卒の応募を想定した説明もありません。在職中に新卒採用に応募するかどうかは、選考時期と退職時期の調整も含めて検討が必要です。
        </p>

        <h2>オープンポジション（第二新卒採用）の募集内容</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { k: "必須条件", v: "社会人経験2年以上～4年目相当の経験" },
                { k: "配属", v: "ビジネスプロデュース（営業職）またはメディア業務推進。クリエイティブ、マーケティング領域への初任配属は予定なし" },
                { k: "雇用形態", v: "正社員（期間の定めなし）・試用期間6カ月" },
                { k: "給与", v: "当社規定による（モデル年収：580～620万円）" },
                { k: "選考の流れ", v: "書類選考 → カジュアル面談 → 適性検査（WEB 2種類） → 一次面談 → 二次面談 → 最終面談 → 内定。エントリーから内定まで目安2～3か月程度" },
                { k: "応募方法", v: "電通のキャリア採用サイトからHRMOSの募集ページで応募" },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <th className="bg-gray-50 text-left px-3 py-2 w-32 whitespace-nowrap">{x.k}</th>
                  <td className="px-3 py-2">{x.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※電通 キャリア採用 オープンポジション（第二新卒採用）募集要項・選考プロセス（{CHECKED}確認）。選考プロセスのページでは、オープンポジションは書類選考の後にキャリア採用担当者とのカジュアル面談があると案内されています。面談回数はポジションによって増減する可能性があります。
        </p>

        <h2>キャリア採用の募集と必須経験（掲載中の募集から7件）</h2>
        <p className="mb-4">
          {CHECKED}時点で、キャリア採用の募集一覧にはオープンポジションのほか23件の職種が掲載されていました（一部の領域は「現在ご応募いただける求人がございません」の表示）。第二新卒の方が条件を満たしやすい募集を中心に抜粋します。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">必須経験の記載（要約）</th>
                <th className="p-3 text-left rounded-tr-lg">モデル年収</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.job} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3">{x.req}</td>
                  <td className="p-3 whitespace-nowrap">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※電通 キャリア採用 募集一覧（HRMOS）の各募集要項（{CHECKED}確認）。募集は随時変わります。</p>

        <h2>新卒採用と中途採用の人数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>新卒採用者数</th>
                <th className={th}>中途採用者数</th>
                <th className="p-3 text-right rounded-tr-lg">採用者に占める中途の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newGrad}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.career}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{share(x.career, x.newGrad)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※電通グループ Non-financial Databook 2026「人財採用_（株）電通」（{CHECKED}確認）。新卒採用者数は各年度の4月1日入社の人数です。割合は「中途÷（新卒＋中途）」で当サイトが計算したもので、法令にもとづいて公表される「正規雇用労働者の中途採用比率」とは集計方法が異なる可能性があります。2023年度の中途採用者数が多い理由はデータブックに説明がありません。
        </p>
        <p className="mb-10">
          2024年度・2025年度の株式会社電通の採用は、新卒が140人台、中途が80人台でした。採用のおよそ3人に1人以上が中途採用で（当サイト計算）、オープンポジション（第二新卒採用）はその中途採用の枠のひとつです。
          なお、親会社の株式会社電通グループの有価証券報告書に掲載されている平均年間給与（約1,596万円・135名）は持株会社の従業員の数値で、株式会社電通の社員の平均ではありません。株式会社電通の従業員数は5,251人（2025年12月末日現在・会社概要）です。
        </p>

        <h2>第二新卒で電通を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "社会人2年目以降ならオープンポジションの条件を確認する", d: "第二新卒採用の必須条件は社会人経験2年以上～4年目相当です。業種・職種の指定はなく、配属はビジネスプロデュース（営業職）かメディア業務推進です。営業職として働くことを前提に、これまでの仕事で顧客と向き合った経験を整理しておくと準備が進めやすくなります。" },
            { t: "1年目で応募したい場合は新卒採用の応募資格と時期を確認する", d: "新卒採用は30歳未満・既卒可で、就業経験は条件になっていません。ただし選考は年度ごとの時期に限られ、入社は2028年4月です。在職中の応募になるため、内定から入社までの期間も含めて検討します。" },
            { t: "クリエイティブ職を希望するなら区分を分けて考える", d: "第二新卒採用ではクリエイティブ・マーケティング領域への初任配属は予定されていません。クリエイティブ職を目指す場合は、新卒採用のデジタルクリエイティブ枠・アート枠や、他の広告会社・制作会社の募集も比較対象になります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          同じ広告業界の比較は<Link href="/knowledge/hakuhodo-dai2-shinsotsu/" className={link}>博報堂に第二新卒で入れるか</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/knowledge/hakuhodo-dai2-shinsotsu/" className={link}>博報堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/web-marketing-agent/" className={link}>Webマーケティングの転職エージェント</Link></li>
          <li><Link href="/review/kotora/" className={link}>コトラの評判（コンサル・金融のハイクラス向け）</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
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
