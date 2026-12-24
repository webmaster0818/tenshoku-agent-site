import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kodansha-dai2-shinsotsu/" },
  title: "講談社に第二新卒で入れる？2028年度定期採用は1998年4月2日以降生まれなら就業中でも応募可・選考の通過率【公式で確認】",
  description:
    "講談社に第二新卒で入れるかを公式採用サイトで確認しました。2028年度の定期採用は1998年4月2日以降生まれの大卒なら就業中でも応募でき、締切は2027年1月29日正午です。2027年度選考の段階別の通過率とキャリア採用との違いも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "講談社に第二新卒で入れる？定期採用は就業中でも応募可",
    description: "2028年度定期採用の応募資格と日程、選考の段階別の通過率、キャリア採用との違いを公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";
const R = "https://recruit.kodansha.co.jp";

const COMPARE = [
  { k: "応募できる人", a: "1998年4月2日以降生まれの大卒・大卒見込み（就業中も可）", b: "職種ごとの経験・スキルを持つ方（未経験可の職種が出ることもある）" },
  { k: "職種", a: "総合職。配属は入社後の研修を経て決定", b: "編集・契約法務・経理・DX推進・ライツなど職種別" },
  { k: "経験", a: "不問", b: "職種により出版業界の経験が必須" },
  { k: "今回の応募期間", a: "2027年1月29日 正午まで（受付中）", b: "2026年5月25日〜7月1日 正午（終了）" },
  { k: "入社時期", a: "2028年4月", b: "2026年11月1日または2027年4月1日" },
];

// 公式「選考の流れ」2027年度入社 定期採用の実績（2026年1〜4月実施）
const STEPS = [
  { k: "書類選考（エントリーシート）", n: 3298, p: 1658 },
  { k: "筆記試験", n: 1658, p: 621 },
  { k: "第一次面接（オンライン・約20分）", n: 621, p: 241 },
  { k: "第二次面接（対面・面接官3人）", n: 241, p: 97 },
  { k: "第三次面接（対面・役員など5名）", n: 97, p: 30 },
  { k: "総務面談（オンライン）", n: 30, p: 30 },
  { k: "第四次面接（社長を含む幹部4人）", n: 30, p: 26 },
];

const SCHEDULE = [
  ["2027年1月29日（金）正午", "エントリー締切"],
  ["2月15日（月）", "書類審査の結果発表・WEB試験開始（〜2月22日）"],
  ["3月3日〜5日", "第一次面接（オンライン）"],
  ["3月15日〜17日", "第二次面接"],
  ["3月26日・27日", "第三次面接"],
  ["4月7日・8日", "総務面談（オンライン）"],
  ["4月14日・15日", "第四次（最終）面接"],
];
const n = (v: number) => v.toLocaleString("ja-JP");

const faq = [
  {
    q: "講談社の定期採用に社会人は応募できますか？",
    a: "応募できます。公式FAQは「1998年4月2日以降生まれで四年制大学を卒業している方であれば、社会人の方も受験ができます」とし、経験も不問です。過去にも社会人が定期採用で入社した例が複数あるとしています。入社後の研修や配属は新卒の同期と同じ扱いです。",
  },
  {
    q: "講談社の定期採用の倍率は何倍ですか？",
    a: `2027年度入社の選考では、応募者${n(3298)}人に対して最終面接の通過者は26人、入社予定は23人でした（公式「選考の流れ」）。応募者を入社予定者で割ると約${Math.round(3298 / 23)}倍です（当サイト計算）。第二新卒だけの倍率は公表されていません。`,
  },
  {
    q: "一度不採用になっても再応募できますか？",
    a: "応募資格を満たしていれば可能です。公式FAQでは、過去の選考結果は考慮されないと説明しています。",
  },
  {
    q: "講談社の給与はいくらですか？",
    a: "採用サイトの記載では、4年制大学卒・22歳の初任給は本給月額281,260円、モデルケースは30歳で本給月額38万1,650円、35歳で44万7,400円です。これに時間外勤務手当または裁量労働手当と、年4回の賞与が加わります。平均年収は、確認した採用サイトのページには記載がありませんでした。",
  },
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "講談社に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            講談社に第二新卒で入れる？定期採用は就業中でも応募可・選考の通過率を公式で確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>講談社には第二新卒でも応募できます。</strong>新卒と同じ「定期採用」の対象に社会人が含まれており、2028年4月入社の応募資格は「1998年4月2日以降生まれ」で、2028年3月までに4年制大学を卒業見込みの方、またはすでに卒業した方です。他の企業に就業中の方も応募できます。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            エントリーの締切は<strong>2027年1月29日（金）正午</strong>です。一方、経験者向けのキャリア採用は2026年度の受付を7月1日に締め切っています。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、講談社の採用ポータルサイトとキャリア採用サイトで確認した内容です。日程は変更される場合があるため、応募前に公式サイトをご確認ください。</p>
        </div>

        <h2>定期採用とキャリア採用の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">定期採用（新卒・第二新卒）</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア採用</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.k}</td>
                  <td className="p-3">{x.a}</td>
                  <td className="p-3">{x.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          キャリア採用サイトは、定期採用を「新卒・第二新卒」向けと案内し、未経験者を中心とした総合職採用と説明しています。社会人経験が浅く、編集や営業などの経験がない方は定期採用、募集職種の実務経験がある方はキャリア採用が主な入口になります。
          定期採用で入社した場合は「中途」「経験者」の枠としては扱われず、研修や配属は新卒の同期と同じです。前職の経験が処遇に反映されるとは案内されていない点に注意してください。
        </p>

        <h2>選考の段階別の通過率（2027年度入社の実績）</h2>
        <p>講談社は、前年度の選考の受験者数と通過者数を段階ごとに公開しています。社会人と学生の内訳は公表されていません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">選考</th>
                <th className="p-3 text-right">受験者</th>
                <th className="p-3 text-right">通過者</th>
                <th className="p-3 text-right">通過率</th>
                <th className="p-3 text-right rounded-tr-lg">応募者に対する残存率</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.n)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.p)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.p / x.n) * 100).toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.p / 3298) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※出典：<a href={`${R}/graduates/process/`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">講談社 選考の流れ</a>。残存率は当サイト計算です。入社予定者は23人です。</p>
        <p className="mb-10">
          書類選考と筆記試験で応募者の約8割が絞られます。通過率が最も低いのは第三次面接（30.9%）で、筆記試験（37.5%）と第一次面接（38.8%）も4割を下回りました。
          筆記試験は外部のWEBテスト（英語・言語・計数）と適性検査で、公式は市販の問題集での対策を案内しています。在職中の方は、エントリーシートの手書き書類と筆記試験の準備時間を早めに確保する必要があります。
        </p>

        <h2>2028年度定期採用の日程</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {SCHEDULE.map(([a, b]) => (
                <tr key={a} className="border-b border-gray-100">
                  <th className="p-3 text-left whitespace-nowrap bg-gray-50">{a}</th>
                  <td className="p-3">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          面接は平日が中心で、公式FAQは原則として日時の変更を認めていません。第二次面接以降は講談社の本社（東京都文京区）での対面が予定されているため、在職中の方は3月中旬から4月中旬の休暇を調整しておくと安心です。面接の交通費は、距離などに応じて支給されます。
        </p>

        <h2>採用人数と中途採用比率</h2>
        <p className="mb-10">
          定期採用の採用予定人数は「若干名」で、実績は2024年度22名・2025年度28名・2026年度26名です。2026年度の26名の配属は編集16名・営業8名・校閲2名でした。
          会社全体の中途採用比率は2023年度31%、2024年度53%、2025年度44%で、キャリア採用での入社も少なくありません。従業員数は956名、平均年齢は42歳です（2026年11月現在）。
        </p>

        <h2>給与と働き方</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                ["初任給", "本給月額281,260円（4年制大学卒・22歳）"],
                ["モデルケース", "30歳 本給月額38万1,650円／35歳 本給月額44万7,400円"],
                ["賞与・手当", "賞与は年4回。時間外勤務手当または裁量労働手当、通勤手当、扶養親族手当など"],
                ["勤務時間", "部門によりフレックスタイム制または裁量労働制（就業時間 平日9:30〜17:30）"],
                ["在宅勤務", "月70時間まで"],
                ["試用期間", "2か月。期間中の給与は新卒が本給月額245,000円、経験者が初任本給の95%"],
              ].map(([a, b]) => (
                <tr key={a} className="border-b border-gray-100">
                  <th className="p-3 text-left whitespace-nowrap bg-gray-50">{a}</th>
                  <td className="p-3">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※出典：<a href={`${R}/corporate/`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">講談社 会社概要・待遇</a>。</p>

        <h2>応募前に確認したい3つの点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>生年月日</strong>：1998年4月1日以前に生まれた方は、2028年度の定期採用の対象外です。キャリア採用の次回の募集を待つことになります。</li>
          <li><strong>入社時期</strong>：定期採用の入社は2028年4月で、応募から1年以上先です。早く転職したい方は、他社の第二新卒枠との併願も検討してください。</li>
          <li><strong>配属</strong>：総合職採用のため、編集職を希望しても営業や校閲に配属される場合があります。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に入る方法</Link></li>
          <li><Link href="/knowledge/shakaijin-2nenme-tenshoku/" className={link}>社会人2年目の転職</Link></li>
          <li><Link href="/knowledge/kao-dai2-shinsotsu/" className={link}>花王に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/shueisha-dai2-shinsotsu/" className={link}>集英社に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dentsu-dai2-shinsotsu/" className={link}>電通に第二新卒で入れるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link></li>
          <li><Link href="/company/game-uriage/" className={link}>ゲーム会社の売上高ランキング</Link></li>
        </ul>

        <h2>出典</h2>
        <ul className="text-xs text-text-muted space-y-1">
          {[
            ["講談社 定期採用 応募要項（2028年4月入社）", `${R}/graduates/guideline/`],
            ["講談社 定期採用 必読！FAQ", `${R}/graduates/faq/`],
            ["講談社 選考の流れ（2027年度入社の実績）", `${R}/graduates/process/`],
            ["講談社 データでみる講談社（配属先職種）", `${R}/feature/data/`],
            ["講談社 会社概要・待遇・勤務制度", `${R}/corporate/`],
            ["講談社 キャリア採用 採用情報・よくある質問", "https://career.recruit.kodansha.co.jp/information"],
          ].map(([a, u]) => (
            <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="hover:underline">{a}</a>（{CHECKED}確認）</li>
          ))}
        </ul>
      </article>
    </>
  );
}
