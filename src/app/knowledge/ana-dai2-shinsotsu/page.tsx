import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ana-dai2-shinsotsu/" },
  title: "ANAに第二新卒で入れる？新卒採用は卒業後3年以内でも「他社に就業していない」ことが条件・就業経験ありで応募できるのは自社養成パイロットだけ【公式募集要項で確認】",
  description:
    "ANA（全日本空輸）に第二新卒で入れるかを、2027年度新卒採用の募集要項とキャリア採用のページ、有価証券報告書で確認しました。職種別の応募資格、客室乗務職のキャリア採用、初任給、キャリア採用比率、全日本空輸の平均年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ANAに第二新卒で入れる？職種別の応募資格を公式募集要項で確認",
    description: "新卒採用は卒業後3年以内でも就業中は不可。就業経験があっても応募できるのは自社養成パイロットです。",
  },
};

const CHECKED = "2026年12月10日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 全日本空輸 キャリア採用比率（正規雇用労働者・公表日 2026年4月1日）
const RATIO = [
  { y: "2023年度", v: 48.7 },
  { y: "2024年度", v: 32.6 },
  { y: "2025年度", v: 24.2 },
];

// ANAホールディングス 有価証券報告書（2026年3月期・2026年3月31日現在・主要会社）
const YUHO = [
  { k: "全日本空輸㈱", emp: 14983, age: 41.3, tenure: 14.9, salary: 11721, chg: 1.9 },
  { k: "ＡＮＡホールディングス㈱（提出会社）", emp: 286, age: 46.2, tenure: 2.9, salary: 7709, chg: 6.8 },
  { k: "ＡＮＡエアポートサービス㈱", emp: 3672, age: 31.1, tenure: 7.1, salary: 5359, chg: 6.5 },
];

const ROLES = [
  { role: "グローバルスタッフ職（セグメント別・専門採用）", cond: "「新卒II 2023年4月から2026年3月までの間に」大学・大学院を卒業（修了）。「※卒業後3年以内で、エントリー時に他社に就業されていない方がご応募いただけます。」", work: "就業中は不可", pay: "大卒 273,490円／院卒 286,155円（2026年度予定）", num: "計125名程度" },
  { role: "運航乗務職（自社養成パイロット）", cond: "新卒IIの期間は同じ。「※卒業後3年以内の方で、応募時に他社に就業経験がある方でもご応募いただけます。」職歴欄への記入が必須。過去に2回受験した方は不可", work: "就業経験ありでも可", pay: "大卒 267,770円／院卒 276,528円", num: "65名程度" },
  { role: "エキスパートスタッフ職（障がい者手帳をお持ちの方）", cond: "新卒IIあり。グローバルスタッフ職と同じく「エントリー時に他社に就業されていない方」", work: "就業中は不可", pay: "大卒 245,480円／院卒 251,327円／短大卒 231,733円", num: "10名程度" },
  { role: "客室乗務職", cond: "「2026年4月から2027年3月までの間に」卒業（修了）見込みの方。既卒の新卒IIの枠はなし。「※第二新卒も含めた2026年度キャリア採用を実施予定です。」", work: "新卒採用は対象外（キャリア採用で募集）", pay: "大卒 232,901円（別に変動手当 月額約50,000円・月80時間乗務想定）", num: "400名程度" },
];

const faq = [
  {
    q: "ANAの新卒採用に第二新卒は応募できますか？",
    a: "職種によって違います。全日本空輸の2027年度新卒採用では、グローバルスタッフ職は2023年4月〜2026年3月の卒業者（新卒II）も対象ですが、「エントリー時に他社に就業されていない方」が条件です。就業経験があっても応募できると明記しているのは、運航乗務職（自社養成パイロット）だけです（2026年12月10日確認）。",
  },
  {
    q: "社会人として働いている場合、ANAにはどう応募すればよいですか？",
    a: "グローバルスタッフ職は中途の「キャリア採用」で募集されます。2026年度は2026年6月22日〜7月22日に応募を受け付け、15ポジションはいずれも受付終了になっています。FAQでは「航空業界以外からの応募を歓迎いたします」とし、TOEIC700点以上を目安としています。次回の募集時期は公式に案内されていません。",
  },
  {
    q: "客室乗務職（CA）は第二新卒で応募できますか？",
    a: "新卒採用の募集要項に「第二新卒も含めた2026年度キャリア採用を実施予定です」と書かれ、2026年6月3日〜7月16日に客室乗務職のキャリア採用が行われました。応募資格は2026年5月末時点で専門学校・短大・大学などを卒業済みの方で、就業経験の条件はありませんでした（入社予定2027年2月1日・24名程度）。現在は受付終了です。",
  },
  {
    q: "ANAのグランドスタッフは新卒採用にありますか？",
    a: "全日本空輸の2027年度新卒採用の職種に、グランドスタッフ（空港旅客係員）はありません。空港の地上業務は、ANAエアポートサービスなどのグループ会社や空港業務の委託会社が採用しています。ANAグループの求人一覧には、既卒者を対象とする空港地上支援の求人も掲載されています。",
  },
  {
    q: "全日本空輸の平均年収はいくらですか？",
    a: `ANAホールディングスの有価証券報告書（2026年3月31日現在）では、全日本空輸株式会社の平均年間給与は${n(YUHO[0].salary)}千円（従業員${n(YUHO[0].emp)}人・平均年齢${YUHO[0].age}歳・平均勤続年数${YUHO[0].tenure}年）です。運航乗務職を含む全職種の平均で、グループ連結の職種別では地上職6,774千円、客室乗務職7,108千円です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "全日本空輸 2027年度新卒採用 募集要項", url: "https://www.ana.co.jp/group/recruit/ana-recruit/occupation/entry/" },
  { label: "全日本空輸 キャリア採用 グローバルスタッフ職 募集ポジション", url: "https://www.ana.co.jp/group/recruit/ana-recruit/career/globalstaff/proemployment/" },
  { label: "全日本空輸 キャリア採用 グローバルスタッフ職 よくあるご質問", url: "https://www.ana.co.jp/group/recruit/ana-recruit/career/globalstaff/qa/" },
  { label: "全日本空輸 キャリア採用比率", url: "https://www.ana.co.jp/group/recruit/ana-recruit/career/globalstaff/hiringratio/" },
  { label: "全日本空輸 2026年 客室乗務職 キャリア採用 募集要項（採用応募システム）", url: "https://ana-careerrecruit.snar.jp/jobboard/detail.aspx?id=iOlLmM2tg-IPG7uXc4bMqw" },
  { label: "ANAグループ 求人一覧", url: "https://www.ana.co.jp/group/recruit/job/" },
  { label: "ANAホールディングス 有価証券報告書 2026年3月期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YKL4.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ANAに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ANAに第二新卒で入れる？新卒採用は卒業後3年以内でも「他社に就業していない」ことが条件・就業経験ありで応募できるのは自社養成パイロットだけ【公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年以内", l: "新卒採用（新卒II）の対象になる卒業後の年数" },
              { v: "1職種", l: "就業経験があっても新卒採用に応募できる職種（自社養成パイロット）" },
              { v: "24.2%", l: "全日本空輸のキャリア採用比率（2025年度）" },
              { v: `${n(YUHO[0].salary)}千円`, l: "全日本空輸の平均年間給与（有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            全日本空輸（ANA）の2027年度新卒採用は、卒業後3年以内の既卒者（新卒II）も対象ですが、グローバルスタッフ職は<strong>「エントリー時に他社に就業されていない方」</strong>が条件です。今の会社に在籍したまま新卒採用に応募することはできません。
            就業経験があっても応募できると明記しているのは<strong>運航乗務職（自社養成パイロット）</strong>だけです。在職中の第二新卒の方は、グローバルスタッフ職・客室乗務職とも中途の「キャリア採用」が入口になりますが、{CHECKED}時点ではいずれも受付を終えています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            全日本空輸の採用ページ・採用応募システム・ANAホールディングスの有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>2027年度新卒採用の職種別の応募資格</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">応募資格（抜粋）</th>
                <th className="p-3 text-left">在職中・就業経験</th>
                <th className="p-3 text-left">初任給（月額）</th>
                <th className="p-3 text-left rounded-tr-lg">採用人数</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((x) => (
                <tr key={x.role} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.role}</td>
                  <td className="p-3 text-text-secondary">{x.cond}</td>
                  <td className="p-3">{x.work}</td>
                  <td className="p-3">{x.pay}</td>
                  <td className="p-3 whitespace-nowrap">{x.num}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※全日本空輸 2027年度新卒採用 募集要項（{CHECKED}確認）。グローバルスタッフ職の応募締切は2026年3月16日13:00と記載されています。</p>
        <p className="mb-10">
          グローバルスタッフ職の「新卒II」は、卒業後3年以内なら応募できる枠ですが、条件は「エントリー時に他社に就業されていない」ことです。退職して就職活動をしている方は対象になりますが、在職中の方は対象外です。
          一方、自社養成パイロットは「応募時に他社に就業経験がある方でもご応募いただけます」と書かれ、エントリーシートの職歴欄への記入を求めています。応募にはFCAT（適性検査）の受験が必要です。
          休日はグローバルスタッフ職・パイロットが年間121日、客室乗務職が年間126日です。
        </p>

        <h2>在職中の方が応募できるキャリア採用</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集</th>
                <th className="p-3 text-left">直近の募集期間</th>
                <th className="p-3 text-left rounded-tr-lg">応募資格・状況</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">グローバルスタッフ職 キャリア採用</td>
                <td className="p-3">2026年6月22日〜7月22日（入社 2026年11月以降予定）</td>
                <td className="p-3 text-text-secondary">オペレーション（航空業界未経験者）・DX・経理・法務など15ポジション。いずれも受付終了。TOEIC700点以上が目安。「航空業界以外からの応募を歓迎いたします」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">客室乗務職 キャリア採用</td>
                <td className="p-3">2026年6月3日〜7月16日（入社 2027年2月1日予定）</td>
                <td className="p-3 text-text-secondary">「2026年5月末時点で、専門学校・高等専門学校・短期大学・4年制大学または大学院…をすでに卒業または修了している方」。就業経験の条件なし。24名程度予定。受付終了</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">カムバック採用</td>
                <td className="p-3">エントリー締め切り 2026年12月11日</td>
                <td className="p-3 text-text-secondary">「退職前のANA在籍期間が１年以上、かつ退職後 5年以内」の方が対象。運航乗務職の募集はなし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※全日本空輸 キャリア採用 グローバルスタッフ職の募集ポジション・FAQ、採用応募システムの各募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          ANAの公式採用ページで「第二新卒」という言葉が出てくるのは、新卒採用の募集要項にある客室乗務職の注記「第二新卒も含めた2026年度キャリア採用を実施予定です」だけでした。グローバルスタッフ職のキャリア採用のページには、第二新卒向けの枠は書かれていません。
          キャリア採用は年に1回程度の募集期間に集中しているため、在職中に転職を考える場合は、募集要項の公開を待って準備しておくことが現実的です。
        </p>

        <h2>キャリア採用比率と平均年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right rounded-tr-lg">正規雇用労働者のキャリア採用比率</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※全日本空輸「労働施策総合推進法に基づくキャリア採用比率」（公表日：2026年4月1日）。2022年度はコロナ禍で新卒採用を中止したと注記されています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ANAホールディングス 有価証券報告書（2026年3月期・2026年3月31日現在）。平均年間給与は賞与及び基準外賃金を含みます。ANAホールディングスの従業員は主に全日本空輸からの出向社員のため、平均勤続年数が短くなっていると注記されています。</p>
        <p className="mb-10">
          キャリア採用比率は2023年度の48.7%から2025年度は24.2%に下がり、新卒採用の比重が高まっています。全日本空輸の平均年間給与は11,721千円ですが、運航乗務職を含む平均です。有価証券報告書の参考値（グループ連結）では、地上職6,774千円・運航乗務職23,355千円・客室乗務職7,108千円と、職種で大きく異なります。
          ANAグループ全体の中途採用は<Link href="/company/ana-hd/" className={link}>ANAホールディングスへの転職ガイド</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/ana-hd/" className={link}>ANAホールディングスへの転職ガイド</Link></li>
          <li><Link href="/knowledge/disco-dai2-shinsotsu/" className={link}>ディスコに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
