import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/starbucks-dai2-shinsotsu/" },
  title: "スターバックスに第二新卒で入れる？第二新卒の枠・新卒の募集要項は公式に掲載なし、本社の中途4件は経験3〜5年以上が目安【公式で確認】",
  description:
    "スターバックス コーヒー ジャパンに第二新卒で応募できるかを、公式の採用サイトと応募ページで確認しました。第二新卒の採用枠の記載はなく、店舗の中途採用は募集停止中、本社の中途採用4件はいずれも実務経験を求めています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "スターバックスに第二新卒で入れる？採用区分を公式で確認",
    description: "新卒・店舗中途・本社中途の各区分で、第二新卒の人が応募できる入口があるかを公式の採用サイトで整理しています。",
  },
};

const CHECKED = "2026年12月29日";
const link = "text-teal font-bold hover:underline";

// スターバックス 応募ページ（starbucks-newgraduate.snar.jp）サポートセンター中途採用 全4件 2026年12月29日確認
const JOBS: [string, string, string][] = [
  ["スターバックステクノロジー本部 コーポレートインフラ アドバンスドスペシャリスト", "IT／テクノロジー", "ID管理領域の導入・運用経験、コーポレートインフラのITサービス・システムの運用経験など。TOEIC 600点以上が目安"],
  ["マーケティング本部 Creative Director／シニアスペシャリスト", "マーケティング", "広告会社・制作会社等または事業会社でのブランド・コミュニケーション開発の経験5年以上"],
  ["人事本部 レイバーリレーションズチーム シニアスペシャリスト（管理職相当）", "人事", "個別の労務問題への対応・施策の企画の経験、従業員1,000人以上のリテイル・労働集約型企業での人事経験"],
  ["マーケティング本部 企業広報・ソーシャルインパクト 業務担当", "マーケティング", "ソーシャルセクターでの活動実施、または企業広報・サステナビリティ活動の経験（目安3年以上）"],
];

const faq = [
  { q: "スターバックスに第二新卒の採用枠はありますか？", a: "公式の採用サイトと応募ページ（2026年12月29日確認）には、「第二新卒」という採用区分の記載はありませんでした。採用区分は、アルバイト採用・新卒採用・サポートセンター（本社）中途採用・店舗中途採用の4つです。" },
  { q: "新卒採用には既卒や社会人経験者も応募できますか？", a: "当サイトが確認した時点では、新卒採用のページから「採用情報」に進んでも、応募ページには中途採用の求人だけが表示され、新卒採用の募集要項（卒業年次や職歴の条件）は掲載されていませんでした。既卒・職歴ありの人が新卒採用に応募できるかは、公式の情報からは判断できません。" },
  { q: "店舗の正社員（ストアマネージャー候補）に中途で応募できますか？", a: "応募ページの「【正社員】ストアマネージャー候補／キャリア登録」は、「現在、募集を行っておりません」と表示され、受付終了になっていました。募集を行う場合は同じページで案内するとしています。" },
  { q: "本社の中途採用は社会人1〜2年目でも応募できますか？", a: "公開中の4件はいずれも、特定の分野での実務経験を応募資格にしています。年数が書かれているものは「5年以上」と「目安3年以上」で、社会人1〜2年目の人を想定した求人は確認時点ではありませんでした。" },
  { q: "アルバイトから新卒採用につながる仕組みはありますか？", a: "新卒採用のページでは、学年別のインターンシップへの応募方法を「学生パートナー（アルバイト）の方にご案内しています」としており、まずアルバイトに応募するよう案内しています。卒業後の人がアルバイトから正社員になる制度は、確認した範囲の採用サイトには書かれていませんでした。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "スターバックス コーヒー ジャパン 採用サイト", url: "https://www.starbucks.co.jp/recruit/" },
  { label: "スターバックス 新卒採用", url: "https://www.starbucks.co.jp/recruit/newgraduate/" },
  { label: "スターバックス 新卒採用 挑戦を育む、スターバックスの仕組み", url: "https://www.starbucks.co.jp/recruit/newgraduate/work/" },
  { label: "スターバックス サポートセンター（本社）中途採用", url: "https://www.starbucks.co.jp/recruit/sc_career/" },
  { label: "スターバックス 店舗中途採用", url: "https://www.starbucks.co.jp/recruit/store_career/" },
  { label: "Starbucks Coffee Japan Recruitment（応募ページ）", url: "https://starbucks-newgraduate.snar.jp/index.aspx" },
  { label: "【正社員】ストアマネージャー候補／キャリア登録（応募ページ）", url: "https://starbucks-newgraduate.snar.jp/index.aspx?id=SaDG6xNucU0" },
];

const th = "p-3 text-left min-w-[7rem]";
const td = "p-3 text-text-secondary";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "スターバックスに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">スターバックスに第二新卒で入れる？第二新卒の枠・新卒の募集要項は公式に掲載なし、本社の中途4件は経験3〜5年以上が目安【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "記載なし", l: "「第二新卒」の採用区分" },
              { v: "募集停止中", l: "店舗の正社員（ストアマネージャー候補）" },
              { v: "4件", l: "本社（サポートセンター）の中途求人" },
              { v: "3〜5年以上", l: "本社求人で年数が書かれた応募資格" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">スターバックス コーヒー ジャパンの採用サイトには、<strong>「第二新卒」という採用区分はありません</strong>。確認時点では、<strong>店舗の正社員（ストアマネージャー候補）の中途採用は「現在、募集を行っておりません」</strong>と表示され、<strong>本社（サポートセンター）の中途採用4件はいずれも特定分野の実務経験</strong>（年数が書かれたものは5年以上・目安3年以上）を求めていました。新卒採用の募集要項も応募ページには掲載されておらず、社会人1〜2年目の人がすぐに応募できる正社員の求人は見当たりませんでした。</p>
          <p className="text-xs text-text-muted mt-3">公式の採用サイト（新卒採用・本社中途採用・店舗中途採用の各ページ）と応募ページの全求人を{CHECKED}に確認しました。募集の内容は時期によって変わります。</p>
        </div>

        <h2>採用区分ごとの第二新卒の入口</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>採用区分</th>
                <th className={th}>確認時点の状況</th>
                <th className={`${th} rounded-tr-lg`}>第二新卒の人の応募</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用</td><td className={td}>「採用情報」から進む応募ページに新卒の求人・募集要項の掲載なし</td><td className={td}>卒業後の人が対象になるかは公式の情報からは判断できない</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">店舗中途採用（ストアマネージャー候補）</td><td className={td}>「現在、募集を行っておりません」（受付終了）</td><td className={td}>募集が再開されるまで応募できない</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">サポートセンター（本社）中途採用</td><td className={td}>4件を募集中</td><td className={td}>いずれも実務経験が必要。年数の記載は5年以上・目安3年以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">アルバイト採用</td><td className={td}>専用の求人検索サイトで募集</td><td className={td}>応募できる。正社員への登用制度は、確認した範囲の採用サイトに記載なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※スターバックス コーヒー ジャパンの採用サイトと応募ページ（starbucks-newgraduate.snar.jp）をもとにした当サイトの整理です（{CHECKED}確認）。</p>
        <p className="mb-10">
          応募ページの上部には、2026年7月1日付で「キャリア登録制度」の案内があります。経歴を登録しておくと、スキルや経験に合う職種がある場合に案内が届く仕組みです。店舗のストアマネージャー候補のページも「キャリア登録」を兼ねており、募集を行う場合は同じページで案内するとしています。
        </p>

        <h2>新卒採用のページで確認できること</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li><strong>入社後の配属</strong>：新卒社員は営業本部に配属され、店舗のアシスタントストアマネージャー（ASM）からキャリアを始めます</li>
          <li><strong>研修</strong>：入社後に5日程度の新卒入社時研修があり、入社半年後と1年後にフォローアップ研修があります</li>
          <li><strong>本社への異動</strong>：本社の各部署が社内から人を募る制度があり、選考に合格すると店舗から本社の部署へ異動します</li>
          <li><strong>インターンシップ</strong>：学年別のプログラムがあり、応募方法は学生のアルバイトパートナーに案内するとしています</li>
        </ul>
        <p className="text-xs text-text-muted mb-10">※スターバックス 新卒採用・「挑戦を育む、スターバックスの仕組み」（{CHECKED}確認）。新卒採用のページには卒業年次・既卒の扱い・職歴の条件は書かれていませんでした。</p>

        <h2>本社（サポートセンター）の中途求人4件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>求人名</th>
                <th className={th}>分野</th>
                <th className={`${th} rounded-tr-lg`}>主な応募資格</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map(([a, b, c]) => (
                <tr key={a} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{a}</td><td className={td}>{b}</td><td className={td}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※スターバックス 応募ページのサポートセンター中途採用の全4件（{CHECKED}確認）。応募資格は各求人の「求める経験」を当サイトで要約しました。4件とも雇用形態は正社員、勤務地は東京都品川区のサポートセンター（本社）です。</p>
        <p className="mb-10">
          4件のうち、経験年数を数字で書いているのはマーケティングの2件（5年以上・目安3年以上）です。IT と人事の求人は年数を書いていませんが、ID管理の導入・運用や労務問題への対応など、特定の業務の経験を求めています。給与はいずれも「能力・経験等を十分に考慮の上、弊社規定により決定」としています。
        </p>

        <h2>第二新卒の人が確認しておきたいこと</h2>
        <p className="mb-4">
          スターバックスは、採用サイトで「全国2,000を超えた店舗で約5万人が働き」と紹介していますが、正社員の入口は時期によって大きく変わります。確認時点では、第二新卒の人がそのまま応募できる正社員の求人はありませんでした。応募を考えている場合は、店舗のストアマネージャー候補のページとキャリア登録の案内を定期的に確認するのが確実です。
        </p>
        <p className="mb-10">
          ほかの大手企業の第二新卒の扱いは<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>、サービス業の例は<Link href="/knowledge/olc-dai2-shinsotsu/" className={link}>オリエンタルランドに第二新卒で入れるか</Link>で確認できます。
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
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/olc-dai2-shinsotsu/" className={link}>オリエンタルランドに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/uniqlo-dai2-shinsotsu/" className={link}>ユニクロに第二新卒で入れるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/" className={link}>活用ガイド一覧</Link></li>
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
