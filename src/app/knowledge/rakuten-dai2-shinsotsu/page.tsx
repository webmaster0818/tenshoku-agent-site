import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/rakuten-dai2-shinsotsu/" },
  title: "楽天に第二新卒で入れる？新卒採用は「就業経験3年未満」も対象・キャリア採用でも「第二新卒」と書いた求人が14件【公式採用ページで確認】",
  description:
    "楽天グループに第二新卒で入れるかを、公式の新卒採用・キャリア採用ページと有価証券報告書で確認しました。ビジネス総合職の新卒採用は新卒・既卒不問で就業経験3年未満も対象です。キャリア採用737件のうち「第二新卒」と書かれた求人、初任給、TOEICの条件、中途採用比率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "楽天に第二新卒で入れる？新卒採用・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は就業経験3年未満なら対象です。キャリア採用の第二新卒の求人と初任給・TOEICの条件も掲載しています。",
  },
};

const CHECKED = "2026年12月9日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 楽天グループ 有価証券報告書（提出会社）
const YUHO = [
  { y: "2024年12月末（第28期）", emp: 9885, age: 35.3, tenure: 5.8, salary: 8208366 },
  { y: "2025年12月末（第29期）", emp: 9989, age: 36.0, tenure: 6.3, salary: 8508495 },
];
const Y = YUHO[1];

// 採用情報ページ「中途採用比率」（正規雇用労働者・1月〜12月・公表日 2026年4月1日）
const RATIO = [
  { y: "2023年", v: 56 },
  { y: "2024年", v: 80 },
  { y: "2025年", v: 80 },
];

// キャリア採用の求人検索（2026年12月9日に当サイトで確認）
const JOBS_ALL = 737;
const JOBS_KW = 42; // 検索キーワード「第二新卒」の表示件数
const JOBS_TEXT = 14; // 求人本文に「第二新卒」の文字がある求人（検索結果を全件開いて確認）

const faq = [
  {
    q: "楽天は第二新卒でも新卒採用に応募できますか？",
    a: "ビジネス総合職の新卒採用の募集要項に「新卒/既卒不問。就業経験（3年未満）がある方も対象となります。」と書かれています。新卒採用FAQでも「職務経歴3年未満の場合は、新卒採用での応募が可能」とされています（2026年12月9日確認）。",
  },
  {
    q: "楽天のキャリア採用に第二新卒向けの求人はありますか？",
    a: `${CHECKED}時点のキャリア採用の求人${JOBS_ALL}件のうち、求人の本文に「第二新卒」と書かれたものは${JOBS_TEXT}件でした（当サイトで確認）。「第二新卒（社会人経験概ね3年以内）の方も歓迎します」「社会人経験2年以上（第二新卒歓迎）」などの記載があり、条件は求人ごとに違います。`,
  },
  {
    q: "楽天の新卒の初任給はいくらですか？",
    a: "ビジネス総合職は学部卒が月給35万円、院卒が月給36万円です。月給には40時間相当の固定時間外手当が含まれ、学部卒の場合は基本給265,823円＋固定残業代84,177円です。エンジニア職は月額37万円からで、専門知識や経験に応じて決まります。",
  },
  {
    q: "楽天の選考にTOEICは必要ですか？",
    a: "新卒採用はスコアがなくてもエントリーでき、TOEICのスコアだけで合否を判断しないとFAQに書かれています。ただし内定者は入社前にTOEIC800点（または同等の資格）の取得が必要です。キャリア採用は求人により、800点以上や600点以上などの条件があります。",
  },
  {
    q: "楽天の平均年収はいくらですか？",
    a: `有価証券報告書（第29期・2025年12月31日現在）では、楽天グループ株式会社（提出会社）の平均年間給与は${n(Y.salary)}円（平均年齢${Y.age}歳・平均勤続年数${Y.tenure}年・${n(Y.emp)}人）です。賞与と基準外賃金を含みます。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "楽天グループ 新卒採用 ビジネス総合職 募集要項（応募資格・初任給・TOEIC）", url: "https://corp.rakuten.co.jp/careers/graduates/recruit_business/business.html" },
  { label: "楽天グループ 新卒採用 エンジニア職", url: "https://corp.rakuten.co.jp/careers/graduates/recruit_engineer/" },
  { label: "楽天グループ 新卒採用 FAQ", url: "https://corp.rakuten.co.jp/careers/graduates/faq/" },
  { label: "楽天グループ 採用情報（中途採用の給与・中途採用比率）", url: "https://corp.rakuten.co.jp/careers/information/" },
  { label: "楽天グループ 中途採用 FAQ", url: "https://corp.rakuten.co.jp/careers/faq/" },
  { label: "楽天グループ キャリア採用 求人検索", url: "https://japan-job-jp.rakuten.careers/" },
  { label: "楽天グループ 有価証券報告書 第29期（2025年12月期）", url: "https://corp.rakuten.co.jp/investors/assets/doc/documents/dai29_yuho.pdf" },
  { label: "楽天グループ 有価証券報告書 第28期（2024年12月期）", url: "https://corp.rakuten.co.jp/investors/assets/doc/documents/dai28_yuho.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "楽天に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            楽天に第二新卒で入れる？新卒採用は「就業経験3年未満」も対象・キャリア採用でも「第二新卒」と書いた求人が14件【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年未満", l: "新卒採用（ビジネス総合職）で対象になる就業経験" },
              { v: `${JOBS_TEXT}件`, l: `本文に「第二新卒」とあるキャリア採用の求人（全${JOBS_ALL}件中・${CHECKED}）` },
              { v: "80%", l: "正規雇用の中途採用比率（2025年）" },
              { v: `${Math.round(Y.salary / 10000)}万円`, l: "平均年間給与（有価証券報告書・提出会社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            楽天グループのビジネス総合職の新卒採用は、募集要項に<strong>「新卒/既卒不問。就業経験（3年未満）がある方も対象となります。」</strong>と明記しています。社会人経験が3年未満の第二新卒は、新卒採用に応募できます。
            3年以上の方はキャリア採用への応募になり、{CHECKED}時点の求人{JOBS_ALL}件のうち、本文に「第二新卒」と書かれた求人は{JOBS_TEXT}件でした。新卒・キャリアとも、入社までにTOEIC800点程度の英語力を求める条件がある点に注意が必要です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            楽天グループの採用サイト・キャリア採用の求人検索・有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>社会人経験の年数で決まる応募区分</h2>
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
                <td className="p-3">就業経験3年未満（ビジネス職を希望）</td>
                <td className="p-3 font-bold text-navy">新卒採用 ビジネス総合職</td>
                <td className="p-3 text-text-secondary">「新卒/既卒不問。就業経験（3年未満）がある方も対象となります。」入社時期は2027年10月または2028年4月</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">実務未経験でエンジニア職を希望</td>
                <td className="p-3 font-bold text-navy">新卒採用 エンジニア職（エントリーレベル）</td>
                <td className="p-3 text-text-secondary">「2028年入社が可能な学士・修士・博士を取得予定または、取得済みの方」。FAQでは「エントリーの制限はございません」が、中途採用ではより実務経験や専門知識を問うとしています</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">就業経験3年以上、または経験を生かしたい</td>
                <td className="p-3 font-bold text-navy">キャリア採用（求人別）</td>
                <td className="p-3 text-text-secondary">中途FAQ「未経験（または異業種から）でも応募可能なポジションもございます」。選考期間は「2週間〜1ヶ月程度」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※楽天グループ 新卒採用の募集要項・新卒採用FAQ・中途採用FAQ（{CHECKED}確認）。ビジネス総合職の募集要項に卒業後の年数の上限は書かれておらず、条件は就業経験の年数です。</p>
        <p className="mb-10">
          新卒採用FAQによると、同じ年度内の再選考は受け付けておらず、10月入社と翌4月入社は同じ年度として扱われます。ビジネス総合職のエントリー締め切りは2027年1月5日 8:59（日本時間）と案内されています。
          楽天の採用ページで「第二新卒」という言葉を使っているのはキャリア採用の個別の求人だけで、新卒採用・中途採用のトップページやFAQにはこの言葉は出てきません。新卒採用では「就業経験3年未満」という条件で第二新卒を受け入れている、と読むのが正確です。
        </p>

        <h2>キャリア採用で「第二新卒」と書かれた{JOBS_TEXT}件の求人</h2>
        <p className="mb-4">
          キャリア採用の求人検索で「第二新卒」と入力すると{JOBS_KW}件が表示されますが、この検索は関連語も拾います。当サイトで検索結果をすべて開いて確認したところ、本文に「第二新卒」の文字があるのは{JOBS_TEXT}件でした（全{JOBS_ALL}件・{CHECKED}時点）。
          検索に出なかった求人までは開いていないため、{JOBS_TEXT}件は少なくともこの件数ある、という意味の数字です。多くはグループセールスディビジョン（楽天モバイルショップ・法人営業）と経営企画管理部の求人でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人の記載（抜粋）</th>
                <th className="p-3 text-left rounded-tr-lg">読み取れる条件</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">「意欲・ポテンシャルを重視し、第二新卒（社会人経験概ね3年以内）の方も歓迎します。」</td><td className="p-3">経験3年以内を目安に歓迎</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">「社会人経験2年以上（第二新卒歓迎）」</td><td className="p-3">必須条件は社会人経験2年以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">「第二新卒歓迎：経験よりも意欲と適性を重視します。」</td><td className="p-3">業界未経験も想定</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">「経験目安1〜3年程度…新卒・第二新卒候補者も検討可。」（法務）</td><td className="p-3">専門職でも経験1〜3年を目安に検討</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人名に「（第二新卒歓迎）」（オペレーション企画）</td><td className="p-3">求人名の段階で明示</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※楽天グループ キャリア採用の求人検索（{CHECKED}確認）。求人は随時入れ替わります。</p>
        <p className="mb-10">
          英語の条件は求人ごとに違い、「TOEIC 800点以上（もしくは同程度の英語力を保有している資格の証明）内定通知のタイミングまでには資格の証明が必要」とする求人が多い一方、TOEIC600点以上を必須とする求人もありました。スコアがない場合は選考の過程で同社主催のTOEIC IPテストを案内すると書かれた求人もあります。
          キャリア採用の正社員の給与は「月給 283,000円～（内訳：基本給 214,937円＋40時間分の固定残業代 68,063円）」と採用情報ページに記載されています。
        </p>

        <h2>新卒採用の初任給・選考・英語の条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">ビジネス総合職</th>
                <th className="p-3 text-left rounded-tr-lg">エンジニア職</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">初任給（月給）</td><td className="p-3">学部卒 350,000円／院卒 360,000円（40時間分の固定時間外手当を含む。学部卒は基本給265,823円＋84,177円）</td><td className="p-3">370,000円〜（例：月額給与281,013円＋40時間分の固定残業代88,987円）。専門知識や経験・実力に応じて決定</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">選考</td><td className="p-3">Personal Page登録 → Application Form提出・Web Test・履修データ提出 → オンライン面接（2〜3か月） → 内定（最短で2月以降）</td><td className="p-3">書類選考の後、約1時間のオンラインのプログラミングテスト</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">英語</td><td className="p-3" colSpan={2}>スコアがなくてもエントリー可。TOEIC800点未満の場合は選考中に受験を案内することがある。内定者は入社前にTOEIC800点（または同等の資格）の取得が必要</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※楽天グループ 新卒採用 ビジネス総合職・エンジニア職の募集要項、新卒採用FAQ（{CHECKED}確認）。給与の見直しは1月と7月、賞与は6月と12月です（ビジネス総合職）。</p>
        <p className="mb-10">
          新卒採用FAQによると、社内公用語は英語で、全従業員の約20%、開発部門の約50%が外国籍の社員です。第二新卒で新卒採用に応募する場合も、内定後に入社までのTOEIC800点の取得が条件になります。
          前職の給与と比べる場合は、学部卒の月給35万円に40時間分の固定残業代が含まれている点に注意してください。基本給だけで比べると265,823円です。
        </p>

        <h2>中途採用比率と平均年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年（1月〜12月）</th>
                <th className="p-3 text-right rounded-tr-lg">正規雇用労働者の中途採用比率</th>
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
        <p className="text-xs text-text-muted mb-4">※楽天グループ 採用情報ページ「中途採用比率」（公表日：2026年4月1日）。</p>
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
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※楽天グループ 有価証券報告書 第28期・第29期（提出会社）。平均年間給与は賞与と基準外賃金を含みます。</p>
        <p className="mb-10">
          2024年・2025年は正規雇用の採用の8割が中途採用で、採用の中心はキャリア採用です。平均勤続年数は6.3年と短く、平均年齢は36.0歳です。第二新卒でキャリア採用を目指す場合は、求人ごとに必須の経験と英語の条件を確認し、条件に合う求人を選ぶことが近道になります。
          楽天への中途採用全般は<Link href="/company/rakuten/" className={link}>楽天グループへの転職ガイド</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/rakuten/" className={link}>楽天グループへの転職ガイド</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/bizreach-premium-stage/" className={link}>ビズリーチのプレミアムステージとは</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
          <li><Link href="/type/freeter/" className={link}>フリーターにおすすめの就職エージェント</Link></li>
          <li><Link href="/knowledge/kpmg-consulting-nenshu/" className={link}>KPMGコンサルティングの年収</Link></li>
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
