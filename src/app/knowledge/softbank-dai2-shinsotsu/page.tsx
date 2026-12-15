import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/softbank-dai2-shinsotsu/" },
  title: "ソフトバンクに第二新卒で入れる？新卒採用は「入社時30歳未満の新卒・既卒・就業者」が対象・キャリア採用251件の必須経験年数【公式で確認】",
  description:
    "ソフトバンク株式会社に第二新卒で入れるかを、公式採用サイトと公開求人251件で確認しました。新卒採用は入社時30歳未満なら就業者も対象で、大卒の月給は306,000円からです。2027年度の受付は終了しています。キャリア採用の必須経験年数と採用人数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ソフトバンクに第二新卒で入れる？新卒採用は入社時30歳未満なら就業者も対象",
    description: "新卒採用の応募資格と受付状況、キャリア採用251件の必須経験年数、採用人数、平均年収を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";

const COMPARE = [
  { k: "対象", a: "入社時30歳未満の新卒・既卒・就業者", b: "職種ごとに求められる能力・スキルを有する方" },
  { k: "位置づけ", a: "ポテンシャル採用", b: "即戦力採用" },
  { k: "入社時期", a: "4月・10月", b: "随時" },
  { k: "給与", a: "大卒 月給306,000円〜、修士 327,900円〜", b: "想定理論年収の下限は612.5万〜927.8万円" },
  { k: "募集状況", a: "2027年度は受付終了", b: "251件を掲載中" },
];

// キャリア採用の公開求人251件 必須欄の経験年数（複数ある求人は最も長い年数・幅は下限）
const YEARS = [
  { k: "年数の記載なし", v: 177 },
  { k: "1年以上", v: 0 },
  { k: "2年以上", v: 9 },
  { k: "3年以上", v: 43 },
  { k: "5年以上", v: 20 },
  { k: "7年以上", v: 2 },
];
const TOTAL = YEARS.reduce((s, x) => s + x.v, 0);

// 統合報告書 実績一覧（ソフトバンク株式会社単体）
const HIRES = [
  { y: "2024年度", f: 405, m: 363 },
  { y: "2025年度", f: 482, m: 361 },
];

const faq = [
  {
    q: "ソフトバンクの新卒採用に社会人は応募できますか？",
    a: "応募できます。公式のユニバーサル採用のページでは、新卒採用の対象を「入社時30歳未満の新卒/既卒/就業者」とし、「一度就職をした方でも、再度挑戦することが可能です」と説明しています。大学・大学院・高等専門学校の卒業（見込み）も条件です。ただし、2027年度の総合職は各コースの受付が終了しています。",
  },
  {
    q: "ソフトバンクのキャリア採用に第二新卒の枠はありますか？",
    a: "「第二新卒」という名前の枠は見当たりませんでした。公式の求人データ260件（うち一覧に掲載251件）の本文に「第二新卒」の語はなく、キャリア採用は「即戦力採用」と位置づけられています（2026年12月16日確認）。",
  },
  {
    q: "未経験でもソフトバンクのキャリア採用に応募できますか？",
    a: "職種の経験を問わない求人は一部にあります。確認時点では、モバイル通信設備の構築・運用と、業務改革・AI活用推進の2件が「社会人経験3年以上（業界・職種不問）」を必須条件としていました。そのほかの求人は、年数の記載がない場合でも、ほとんどが関連する経験を必須としています。",
  },
  {
    q: "一度不採用になっても再応募できますか？",
    a: "キャリア採用の公式FAQでは、基本的に応募可能で、不合格になった職種への応募は選考から1年以上経過していることが条件とされています。新卒採用の翌年度以降の再応募については、確認した公式ページに記載が見当たりませんでした。",
  },
  {
    q: "ソフトバンクの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書では、提出会社（単体）の平均年間給与は8,713千円（約871万円）、平均年齢42.0歳、平均勤続年数14.8年です。第二新卒の年代の年収を示すものではありません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ソフトバンク 新卒採用 募集要項", url: "https://www.softbank.jp/recruit/graduate/recruit/guideline/" },
  { label: "ソフトバンク ユニバーサル採用", url: "https://www.softbank.jp/recruit/graduate/recruit/universal/" },
  { label: "ソフトバンク 新卒採用 選考フロー（受付状況）", url: "https://www.softbank.jp/recruit/graduate/recruit/flow/" },
  { label: "ソフトバンク 新卒採用 よくあるご質問", url: "https://www.softbank.jp/recruit/graduate/recruit/faq/" },
  { label: "ソフトバンク キャリア採用 よくあるご質問", url: "https://www.softbank.jp/recruit/career/recruit/faq/" },
  { label: "ソフトバンク 統合報告書2026 実績一覧", url: "https://www.softbank.jp/corp/set/data/ir/documents/integrated_reports/pdf/sbkk_integrated_report_2026_04.pdf" },
  { label: "ソフトバンク ESGデータブック2026", url: "https://www.softbank.jp/corp/set/data/sustainability/documents/esg-data/pdf/sbkk_esg_databook_2026.pdf" },
  { label: "ソフトバンク株式会社 第40期 有価証券報告書（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE76.pdf" },
];
const td = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ソフトバンクに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ソフトバンクに第二新卒で入れる？新卒採用は入社時30歳未満なら就業者も対象・キャリア採用は即戦力が中心
          </h1>
          <p className="text-text-secondary leading-relaxed">
            ソフトバンク株式会社の<strong>新卒採用は「入社時30歳未満の新卒/既卒/就業者」が対象</strong>で、社会人経験のある第二新卒の方も応募できます。
            ただし、<strong>2027年度の総合職は各コースの受付が終了</strong>しており、2028年度の募集要項は{CHECKED}時点で掲載されていません。キャリア採用は「即戦力採用」で、第二新卒という名前の枠はありませんでした。
          </p>
          <p className="text-xs text-text-muted mt-3">このページは通信会社のソフトバンク株式会社（証券コード9434）の情報です。持株会社のソフトバンクグループ株式会社（9984）とは別の会社です。</p>
        </div>

        <h2>新卒採用とキャリア採用の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">新卒採用</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア採用</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3">{x.a}</td>
                  <td className="p-3">{x.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※新卒採用の給与は総合職の2026年度見込みの額です。キャリア採用の想定理論年収には賞与・特別加算賞与が含まれます。</p>
        <p className="mb-10">
          新卒採用の条件は、年齢と学歴（大学院・大学・高等専門学校の卒業、または卒業見込み）で、卒業後の年数の上限は書かれていません。
          入社時の年齢で判断されるため、29歳で応募しても入社日までに30歳になる場合は対象外です。総合コース・エンジニアコースのほか、営業、財務、データサイエンティストなど初期配属の業務を選べるJOB-MATCH選考が9コースありました。複数の職種に同時に応募することはできません。
        </p>

        <h2>キャリア採用251件の必須の経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須の経験年数</th>
                <th className={td}>件数</th>
                <th className={`${td} rounded-tr-lg`}>割合</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={td}>{x.v}件</td>
                  <td className={td}>{((x.v / TOTAL) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※公式の募集一覧に掲載されている{TOTAL}件の必須欄を当サイトで集計しました（{CHECKED}時点）。複数の年数がある求人は最も長い年数、「3〜5年」のような幅は短いほうで数えています。</p>
        <p className="mb-4">
          年数の記載がない求人が7割を占めますが、未経験で応募できるという意味ではありません。177件のうち176件は、必須欄で何らかの経験に触れています。
          経験の浅い第二新卒の方が検討しやすいのは、次の2件です。いずれも必須条件が「社会人経験3年以上（業界・職種不問）」とパソコンの基本操作などでした。
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>国内モバイル通信インフラの設備構築・運用保守・品質改善（想定理論年収 約679万〜941万円）</li>
          <li>業務改革・AI活用推進（想定理論年収 約679万〜1,073万円）</li>
        </ul>

        <h2>採用人数と定着率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={td}>新卒採用</th>
                <th className={td}>中途採用</th>
                <th className={`${td} rounded-tr-lg`}>中途の割合</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={td}>{x.f}人</td>
                  <td className={td}>{x.m}人</td>
                  <td className={td}>{((x.m / (x.f + x.m)) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※統合報告書の実績一覧（ソフトバンク株式会社単体）。中途の割合は人数から当サイトが計算した値で、会社が公表する中途採用比率とは一致しないことがあります。</p>
        <p className="mb-10">
          新卒入社者の3年間定着率は、2022年度の81.0%から2025年度の90.3%へ上がっています。2025年度の単体の退職率は3.6%、月平均の時間外労働は24.9時間、年次有給休暇の取得率は77.0%です（ESGデータブック2026）。
          中途採用の人数のうち、第二新卒にあたる人数は公表資料で確認できませんでした。平均年収や事業の詳細は<Link href="/company/softbank/" className={link}>ソフトバンクへの転職</Link>で確認できます。
        </p>

        <h2>応募する前の確認点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>新卒採用で入社すると給与は新卒の基準になります。今の年収と月給・賞与を比べてから判断することをおすすめします。</li>
          <li>新卒採用の勤務地には全国・海外への転勤があります。</li>
          <li>キャリア採用で希望の職種がない場合は、経歴を登録しておく「キャリア登録」があります（有効期限は3か月）。</li>
          <li>キャリア採用は複数の職種に同時に応募できません。不合格になった職種に再応募できるのは1年以上たってからのため、応募する職種は慎重に選ぶ必要があります。</li>
          <li>店舗の販売職「ソフトバンク クルー」は別の採用です。入社時は6か月更新の契約社員で、正社員への登用制度があります。</li>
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
          <li><Link href="/company/softbank/" className={link}>ソフトバンクへの転職</Link></li>
          <li><Link href="/knowledge/kddi-dai2-shinsotsu/" className={link}>KDDIに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/jtb-dai2-shinsotsu/" className={link}>JTBに第二新卒で入れるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。キャリア採用の求人は公式の募集一覧で確認しました。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
