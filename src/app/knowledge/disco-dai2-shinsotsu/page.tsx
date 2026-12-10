import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/disco-dai2-shinsotsu/" },
  title: "ディスコに第二新卒で入れる？卒業後3年以内なら「第二新卒採用」の募集要項あり・キャリア採用136件中10件に「第二新卒歓迎」【公式採用ページで確認】",
  description:
    "ディスコに第二新卒で入れるかを、公式の第二新卒採用・新卒採用の募集要項とキャリア採用の求人一覧、有価証券報告書で確認しました。応募資格・初任給・入社時期と、「第二新卒歓迎」の求人の必須経験を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ディスコに第二新卒で入れる？第二新卒採用の応募資格とキャリア採用の求人を公式採用ページで確認",
    description: "卒業後3年以内で職務経歴がある方向けの第二新卒採用があります。初任給・入社時期と「第二新卒歓迎」の求人10件を掲載しています。",
  },
};

const CHECKED = "2026年12月10日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// ディスコ 有価証券報告書（提出会社）
const YUHO = [
  { y: "2025年3月31日現在（第86期）", emp: 3486, age: 37.3, tenure: 10.7, salary: 16718921 },
  { y: "2026年3月31日現在（第87期）", emp: 3687, age: 37.2, tenure: 10.6, salary: 18795641 },
];
const Y = YUHO[1];

// キャリア採用 求人一覧（2026年12月10日に当サイトで集計）
const JOBS_ALL = 179;
const JOBS_CLOSED = 43;
const JOBS_OPEN = JOBS_ALL - JOBS_CLOSED;
const TAG_ALL = 12;
const TAG_OPEN = 10;

// 第二新卒採用・新卒採用 共通の初任給（都市手当・コミット手当を含む／残業代は別途）
const PAY = [
  { k: "総合職", v: "博士修了 419,610円／修士修了 393,420円／大学卒 379,900円" },
  { k: "事務職", v: "大学卒 351,740円／短大・専門学校卒 341,420円" },
  { k: "技能職", v: "修士 374,300円／大学卒 364,900円／高専卒 350,180円（現在、東京での技能職採用は行っていないと記載）" },
];

const TAGGED = [
  { job: "メカエンジニア（半導体製造装置）", place: "東京", req: "必須要件「機構設計を含めたメカ設計業務経験 (3年以上目安)」" },
  { job: "電気設計エンジニア（半導体製造装置）", place: "東京", req: "必須要件「何らかの電気回路設計経験」" },
  { job: "制御ソフト開発エンジニア（半導体製造装置）", place: "東京", req: "必須要件「CもしくはC＋＋での開発業務経験」。「組み込み／制御系の開発実務経験がなくとも、ものづくりへの意欲が高い方であれば歓迎します」" },
  { job: "アプリケーション開発エンジニア", place: "東京", req: "必須要件「上記業務に強い興味、関心をお持ちの方」。応募時に志望動機書の提出が必須" },
  { job: "国内営業", place: "東京", req: "メーカーまたは商社でのBtoB製品・部品の営業経験、英語力（TOEIC600点以上目安）" },
  { job: "アジア営業（中国/韓国/台湾担当）", place: "東京", req: "メーカーまたは商社でのBtoB製品・部品の営業経験、海外顧客と直接折衝した経験、海外駐在・出張を厭わない方" },
  { job: "情報システム部社内SE（インフラ/クライアントPC）", place: "東京", req: "「歓迎要件のうち、いずれか1つ以上得意なことがある方」" },
  { job: "【事務職】人財部メンバー", place: "東京", req: "人事・サポート業務経験（3年以上目安）。一覧では「未経験OK」の表示もあり" },
  { job: "ポジションサーチ（第二新卒）", place: "広島", req: "最終学歴卒業後3年以内の方が対象。ポテンシャル重視" },
  { job: "ポジションサーチ（第二新卒）", place: "長野", req: "最終学歴卒業後3年以内の方が対象。ポテンシャル重視" },
];

const faq = [
  {
    q: "ディスコは第二新卒でも応募できますか？",
    a: "応募できます。東京本社の「第二新卒採用」の募集要項に、応募資格として「応募時点で、最終学歴卒業後3年以内で職務経歴があり新卒入社を希望される方」と書かれています。選考期間は随時、入社時期は毎年4月または10月です（2026年12月10日確認）。",
  },
  {
    q: "卒業後3年を過ぎている場合はどうなりますか？",
    a: "第二新卒採用・新卒採用の対象は卒業後3年以内のため、キャリア採用（中途採用）への応募になります。キャリア採用の求人一覧には「第二新卒歓迎」の表示がある求人もありますが、多くは設計・営業・人事などの実務経験を必須要件にしています。",
  },
  {
    q: "第二新卒採用の初任給はいくらですか？",
    a: "新卒採用と同じ表が掲載されており、総合職の大学卒は379,900円です。この金額には都市手当とコミット手当（全正社員に一律10万円）が含まれ、残業代は別途支給です。コミット手当を除いた参考額は279,900円と書かれています。",
  },
  {
    q: "第二新卒採用はどこから応募しますか？",
    a: "募集要項によると、採用サイトで「新卒採用」を選んだ後に「第二新卒採用」にエントリーし、履歴書・職務経歴書を提出します。選考は書類選考・複数回の面接・適性検査などです。採用サイトから直接応募して正社員で入社した場合、入社6か月後に入社祝い金20万円が支給されると記載されています。",
  },
  {
    q: "ディスコの平均年収はいくらですか？",
    a: `有価証券報告書（第87期・2026年3月31日現在）では、株式会社ディスコ（提出会社）の平均年間給与は${n(Y.salary)}円（平均年齢${Y.age}歳・平均勤続年数${Y.tenure}年・${n(Y.emp)}名）です。賞与と基準外賃金を含みます。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ディスコ 第二新卒採用 募集要項（東京本社）", url: "https://www.disco.co.jp/recruit/information/tokyo/daini_new.html" },
  { label: "ディスコ 新卒採用 募集要項（東京本社）", url: "https://www.disco.co.jp/recruit/information/tokyo/new.html" },
  { label: "ディスコ 新卒採用 募集要項（広島）", url: "https://www.disco.co.jp/recruit/information/hiroshima/new.html" },
  { label: "ディスコ 新卒採用 募集要項（長野）", url: "https://www.disco.co.jp/recruit/information/nagano/new.html" },
  { label: "ディスコ キャリア採用 求人一覧", url: "https://www.disco.co.jp/recruit/information/kyujin/" },
  { label: "ディスコ 採用 FAQ", url: "https://www.disco.co.jp/recruit/information/faq/" },
  { label: "ディスコ 有価証券報告書 第87期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YC6I.pdf" },
  { label: "ディスコ 有価証券報告書 第86期", url: "https://www.disco.co.jp/jp/ir/library/doc/fs/fs86.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ディスコに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ディスコに第二新卒で入れる？卒業後3年以内なら「第二新卒採用」の募集要項あり・キャリア採用136件中10件に「第二新卒歓迎」【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年以内", l: "第二新卒採用の対象（最終学歴の卒業後・職務経歴あり）" },
              { v: "4月・10月", l: "第二新卒採用の入社時期（選考は随時）" },
              { v: `${TAG_OPEN}件`, l: `「第二新卒歓迎」表示の募集中求人（キャリア採用${JOBS_OPEN}件中・${CHECKED}）` },
              { v: `${Math.round(Y.salary / 10000)}万円`, l: "平均年間給与（有価証券報告書・第87期）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ディスコは東京本社で<strong>「第二新卒採用」</strong>の募集要項を公開しており、応募資格は「応募時点で、最終学歴卒業後3年以内で職務経歴があり新卒入社を希望される方」です。選考は随時で、入社は毎年4月か10月、初任給は新卒と同じ表が使われています。
            卒業後3年を過ぎた方はキャリア採用への応募になります。{CHECKED}時点の募集中の求人{JOBS_OPEN}件のうち「第二新卒歓迎」の表示があるものは{TAG_OPEN}件でしたが、その多くは実務経験を必須要件にしています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            ディスコの採用サイト・キャリア採用の求人一覧・有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>卒業後の年数で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以内・職務経歴あり（東京勤務を希望）</td>
                <td className="p-3 font-bold text-navy">第二新卒採用（東京本社）</td>
                <td className="p-3 text-text-secondary">「応募時点で、最終学歴卒業後3年以内で職務経歴があり新卒入社を希望される方」。選考期間「随時」、入社時期「毎年4月、10月のいずれか」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以内（2027年4月以降の入社）</td>
                <td className="p-3 font-bold text-navy">新卒採用（東京・広島・長野）</td>
                <td className="p-3 text-text-secondary">東京は「最終学歴卒業後3年以内で新卒入社を希望される方」。広島・長野の募集要項には「職務経歴のある方も応募可能です」と明記。選考は期間中1度（1拠点）のみ</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以内（広島・長野勤務を希望）</td>
                <td className="p-3 font-bold text-navy">キャリア採用「ポジションサーチ（第二新卒）」</td>
                <td className="p-3 text-text-secondary">「新卒として翌年入社者と共に新人研修を受けることもできますし、中途入社者として特定の業務からスタートすることもできます」。1年以内に他拠点を含めて応募歴がある方は不可</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年を過ぎている</td>
                <td className="p-3 font-bold text-navy">キャリア採用（求人別）</td>
                <td className="p-3 text-text-secondary">求人ごとに必須要件を設定。「第二新卒歓迎」の表示がある求人もある</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ディスコ 第二新卒採用・新卒採用（東京・広島・長野）の募集要項、キャリア採用の求人（{CHECKED}確認）。</p>
        <p className="mb-10">
          ディスコの場合、第二新卒を受け入れる条件は「第二新卒」という言葉ではなく、<strong>最終学歴の卒業後3年以内</strong>という年数で示されています。新卒採用と第二新卒採用の違いは、第二新卒採用が随時選考で、4月だけでなく10月の入社もある点です。
          応募の際は、採用サイトで「新卒採用」を選んだ後に「第二新卒採用」にエントリーし、履歴書・職務経歴書を提出すると案内されています。
        </p>

        <h2>第二新卒採用の初任給・休日・選考</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left rounded-tr-lg">初任給（月額）</th>
              </tr>
            </thead>
            <tbody>
              {PAY.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.k}</td>
                  <td className="p-3">{x.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ディスコ 第二新卒採用 募集要項（東京本社・{CHECKED}確認）。いずれも都市手当・コミット手当を含み、残業代は別途支給。コミット手当は「全力で働くことや周囲との信頼関係構築を約束した全ての正社員に一律10万円支給」と説明されています。</p>
        <p className="mb-4">
          総合職の大学卒は379,900円で、このうち10万円がコミット手当です。募集要項にはコミット手当を除いた参考額として279,900円も載っています。前職の給与と比べるときは、どちらの金額で比べているかに注意が必要です。
        </p>
        <ul className="mb-10">
          <li>昇給：年1回（昇給率5.46%／2025年7月実績）</li>
          <li>賞与：年4回（2024年度実績 17.50ヶ月／過去10年平均 14.67ヶ月）</li>
          <li>休日：完全週休2日制（土・日・祝）・年間休日125日・大型連休年3回</li>
          <li>選考：履歴書・職務経歴書の提出 → 書類選考・複数回の面接・適性検査など</li>
          <li>入社祝い金：採用サイトから直接応募し正社員で入社した場合、入社6か月経過時に20万円</li>
        </ul>

        <h2>キャリア採用で「第二新卒歓迎」と表示された{TAG_OPEN}件の求人</h2>
        <p className="mb-4">
          キャリア採用の求人一覧には全{JOBS_ALL}件が掲載され、そのうち{JOBS_CLOSED}件は「終了」の表示でした（募集中{JOBS_OPEN}件）。「第二新卒歓迎」の表示がある求人は{TAG_ALL}件で、募集中は次の{TAG_OPEN}件です（{CHECKED}に当サイトで集計）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人</th>
                <th className="p-3 text-left">勤務地</th>
                <th className="p-3 text-left rounded-tr-lg">求人に書かれた条件（抜粋）</th>
              </tr>
            </thead>
            <tbody>
              {TAGGED.map((x, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3 whitespace-nowrap">{x.place}</td>
                  <td className="p-3 text-text-secondary">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ディスコ キャリア採用の求人一覧・各求人の詳細（{CHECKED}確認）。求人は随時入れ替わります。</p>
        <p className="mb-10">
          「第二新卒歓迎」の表示は、経験がなくても応募できるという意味ではありません。メカ設計や人事の求人は経験3年以上を目安にしており、実務経験を問わない書き方になっているのは制御ソフト開発（C/C++の開発経験は必須）・アプリケーション開発・広島と長野のポジションサーチなどに限られます。
          各求人には「想定残業時間 50h/月(全社平均)」「原則出社勤務」と書かれている点も、応募前に確認しておきたい条件です。
        </p>

        <h2>平均年収と若手の定着</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">時点</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}名</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ディスコ 有価証券報告書 第86期・第87期（提出会社）。平均年間給与は賞与及び基準外賃金を含みます。第87期の対前事業年度増減率は12.4%です。</p>
        <p className="mb-10">
          採用FAQには「新卒3年目以内の離職率は5.9％」（2023年3月31日時点）と書かれています。新卒採用の採用人数は2025年度132名（総合職120名・事務職12名）、2024年度92名、2023年度101名です。
          中途採用比率は、採用サイト・有価証券報告書・厚生労働省のしょくばらぼのいずれでも公表値を確認できなかったため掲載していません。
          ディスコへの中途採用全般は<Link href="/company/disco/" className={link}>ディスコへの転職ガイド</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/disco/" className={link}>ディスコへの転職ガイド</Link></li>
          <li><Link href="/knowledge/ana-dai2-shinsotsu/" className={link}>ANAに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタに第二新卒で入れるか</Link></li>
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
