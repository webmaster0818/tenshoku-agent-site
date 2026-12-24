import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shueisha-dai2-shinsotsu/" },
  title: "集英社に第二新卒で入れる？2028年度定期採用は2002年4月2日以降生まれなら在職中でも応募可・締切は2027年2月8日【公式で確認】",
  description:
    "集英社に第二新卒で応募できるかを公式の募集要項で確認しました。2028年度定期採用は2002年4月2日以降生まれで4年制大学を卒業（見込み）なら、社会人も同じ試験で応募できます。経験者採用は募集なしです。締切、選考日程、採用人数の推移、初任給を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "集英社に第二新卒で入れる？定期採用の応募資格と日程を公式で確認",
    description: "2028年度定期採用の応募資格（生年月日・卒業）、締切と選考日程、採用人数、待遇を公式の採用サイトで確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

// 集英社 2028年度定期採用 募集要項「採用実績」（2027年は予定）
const HIRES = [
  { y: "2023年", n: 24, m: 14, f: 10 },
  { y: "2024年", n: 25, m: 14, f: 11 },
  { y: "2025年", n: 19, m: 11, f: 8 },
  { y: "2026年", n: 22, m: 12, f: 10 },
  { y: "2027年（予定）", n: 23, m: 13, f: 10 },
];

const faq = [
  { q: "集英社に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠はありません。2028年度定期採用の募集要項は、2002年4月2日以降生まれで4年制大学を2028年3月までに卒業見込み、またはすでに卒業している人を対象にしており、「すでに社会に出て働いている方」にも受けてほしいと明記しています。特例枠や別日程はなく、全員が同じ試験を受けます。" },
  { q: "他社に在職中でも集英社の定期採用を受けられますか？", a: "受けられます。採用サイトのよくある質問では、応募資格を満たしていればどなたでも受験でき、「社会人経験があることが不利にはなりません」と回答しています。" },
  { q: "集英社の経験者採用は今募集していますか？", a: "2026年12月24日時点の採用ページでは、経験者採用は「現在募集は行なっておりません」と表示されています。第二新卒で応募できる窓口は定期採用です。" },
  { q: "集英社の定期採用の締切はいつですか？", a: "2028年度定期採用は、入社志望書の入力と課題のPDFアップロードの締切が2027年2月8日（月）午前11時です。書類選考の結果は2月19日（金）頃、第1次面接（オンライン）は3月2日〜4日のいずれか1日の予定です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "集英社 2028年度定期採用 募集要項", url: "https://www.shueisha.co.jp/saiyo/requirements/" },
  { label: "集英社 2028年度定期採用 よくある質問", url: "https://www.shueisha.co.jp/saiyo/faq/" },
  { label: "集英社 2028年度定期採用 会社概要（待遇・労働諸条件）", url: "https://www.shueisha.co.jp/saiyo/overview/" },
  { label: "集英社 採用情報（定期採用・経験者採用・アルバイト採用）", url: "https://www.shueisha.co.jp/recruitment/" },
  { label: "集英社 経験者採用", url: "https://www.shueisha.co.jp/career/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "集英社に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">集英社に第二新卒で入れる？2028年度定期採用は2002年4月2日以降生まれなら在職中でも応募可・締切は2027年2月8日【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2002/4/2以降", l: "定期採用の応募資格（生年月日）" },
              { v: "2027/2/8", l: "入社志望書・課題の締切（午前11時）" },
              { v: "23名", l: "2027年の採用予定数" },
              { v: "募集なし", l: "経験者採用（12/24時点）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            集英社には第二新卒でも応募できます。窓口は<strong>2028年度定期採用</strong>で、応募資格は「2002年（平成14年）4月2日以降生まれ」「4年制大学を2028年3月までに卒業見込み、またはすでに卒業」の2つです。
            募集要項は「すでに社会に出て働いている方」にも受けてほしいと明記しており、特例枠や別日程はなく新卒と同じ試験を受けます。
            経験者採用は2026年12月24日時点で募集していません。
          </p>
          <p className="text-xs text-text-muted mt-3">集英社の採用情報ページと2028年度定期採用サイトを{CHECKED}に確認しました。</p>
        </div>

        <h2>第二新卒が使える窓口</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[7rem]">採用の区分</th>
                <th className="p-3 text-left min-w-[10rem]">応募資格・状況</th>
                <th className="p-3 text-left min-w-[8rem]">第二新卒の応募</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">2028年度定期採用</td>
                <td className="p-3">2002年4月2日以降生まれ、4年制大学を2028年3月までに卒業見込み、またはすでに卒業（学部・学科不問）。本エントリー受付中</td>
                <td className="p-3">生年月日の条件を満たせば応募できる（在職中も可）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">経験者採用</td>
                <td className="p-3">「現在募集は行なっておりません」</td>
                <td className="p-3">募集なし</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">アルバイト採用</td>
                <td className="p-3">募集中（学生不可）</td>
                <td className="p-3">正社員の採用ではない</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※集英社 採用情報・2028年度定期採用 募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          生年月日の条件から、2002年4月2日生まれの人は2028年4月の入社時点で25歳です。大学を22歳で卒業した人なら、社会人3年目の途中までが応募できる範囲の目安になります（浪人・留年などで卒業年齢が違う場合は生年月日で判断してください）。
          4年制大学卒業と同等の資格（学士）を取得している人、2028年3月までに取得見込みの人も応募できます。6年制大学も対象です。
        </p>

        <h2>2028年度定期採用の日程と選考</h2>
        <ul className="mb-4 space-y-1">
          <li>応募方法：エントリー後、マイページで「入社志望書の入力」と「課題のPDFアップロード」（郵送・持参は不可）</li>
          <li>締切：2027年2月8日（月）午前11時</li>
          <li>書類選考の結果：2月19日（金）頃にマイページで連絡</li>
          <li>Webテスト：書類選考の通過者が受検（日程未定）</li>
          <li>第1次面接：3月2日（火）・3日（水）・4日（木）のいずれか1日（オンライン）。第2次面接以降は対面の予定</li>
          <li>入社志望書の提出締切から内定まで：おおよそ3か月</li>
        </ul>
        <p className="mb-10">
          採用は編集・ビジネス・デジタルといった職種別ではなく一括採用で、入社志望書には志望ジャンルを第3志望まで書きます。入社後は約2か月の研修を経て仮配属となり、配属は本人の志望・業務適性・人員配置計画で決まります。
          在職中に受ける場合、第1次面接は平日のオンライン実施です。
        </p>

        <h2>採用人数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">入社年</th>
                <th className="p-3 text-right">採用人数</th>
                <th className="p-3 text-right">男性</th>
                <th className="p-3 text-right">女性</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right font-bold text-navy">{x.n}名</td>
                  <td className="p-3 text-right">{x.m}名</td>
                  <td className="p-3 text-right">{x.f}名</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※集英社 2028年度定期採用 募集要項「採用実績」。社会人経験者の内訳は公表されていません。</p>
        <p className="mb-10">
          定期採用は毎年20名前後です。社員数は750名（2026年10月1日現在）で、1回の採用人数が少ない会社です。採用人数のうち既卒・社会人が何人かは公表されていないため、第二新卒が有利か不利かは公式情報からは判断できません。
          よくある質問では、社会人経験があることは選考で不利にならないと回答しています。
        </p>

        <h2>待遇と働き方</h2>
        <p className="mb-4">
          会社概要（待遇・労働諸条件）では、新卒・22歳の本給は286,230円（2026年度実績、6か月の試用期間中は272,000円）です。諸手当として家族手当・住宅手当・時間外勤務手当などがあり、賞与は年2回（6月・12月）です。
          勤務はフレックスタイム制（コアタイム11時〜15時）、休日は完全週休2日制（土・日）・祝日・5月1日・年末年始（12月29日〜1月4日）、年次有給休暇は15〜30日です。
        </p>
        <p className="mb-10">
          ジョブローテーション制度はなく、部署間の異動は会社の経営戦略や人材活用計画に基づいて行われます。異動の希望は「自己申告カード」で会社に伝えられます。
          集英社と同じく生年月日で応募資格を決めている出版社に<Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社</Link>があります。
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
          <li><Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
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
