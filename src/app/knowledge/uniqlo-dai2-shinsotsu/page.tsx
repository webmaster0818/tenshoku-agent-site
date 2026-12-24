import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/uniqlo-dai2-shinsotsu/" },
  title: "ユニクロに第二新卒で入れる？新卒採用は「卒業して3年以内（目安）」が対象・初任給はグローバルリーダー候補37万円【公式で確認】",
  description:
    "ユニクロに第二新卒で応募できるかを公式の募集要項で確認しました。ファーストリテイリングの新卒採用は卒業後3年以内（目安）が対象で、通年採用で締切はありません。グローバルリーダー候補と地域正社員の初任給・入社日、中途採用の地域正社員の案内、働き方のデータを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ユニクロに第二新卒で入れる？新卒採用・地域正社員の応募条件を公式で確認",
    description: "ファーストリテイリングの新卒採用（通年採用）とユニクロの地域正社員の応募条件、初任給、選考の流れを公式で確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "ユニクロに第二新卒の採用枠はありますか？", a: "ユニクロの地域正社員（中途採用）の採用FAQでは、「新卒・第2新卒の方は選考フローが異なります」として、新卒採用のページを案内しています。ファーストリテイリングの新卒採用の応募資格には「上記学校を卒業して3年以内の方（目安）」が含まれており、第二新卒は新卒採用の枠で応募する形です。" },
  { q: "ユニクロの新卒採用に締切はありますか？", a: "グローバルリーダー候補は通年採用のため、応募開始や締切は設けていないと案内されています。ただし入社日が3月1日と9月1日に決まっているため、入社時期ごとのエントリー期限があります（例：2028年3月1日入社は2027年9月が目安）。" },
  { q: "ユニクロの新卒の初任給はいくらですか？", a: "新卒採用の募集要項では、グローバルリーダー候補が月額370,000円、地域正社員が月額280,000円です。グローバルリーダー候補は全国転勤（将来的に海外勤務の可能性あり）、地域正社員は転居を伴わない異動の範囲で働きます。" },
  { q: "接客・販売が未経験でもユニクロの正社員になれますか？", a: "ユニクロの地域正社員の中途採用ページでは、「中途入社の約半数は接客・販売未経験からのスタート」と案内しています。入社後は研修と、トレーナーによるマンツーマンのOJTで仕事を覚えます。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ファーストリテイリング 新卒採用 募集要項", url: "https://www.fastretailing.com/employment/ja/fastretailing/jp/graduate/recruit/" },
  { label: "ファーストリテイリング 新卒採用 通年採用・FRパスポート", url: "https://www.fastretailing.com/employment/ja/fastretailing/jp/graduate/recruit/year_round_recruitment.html" },
  { label: "ファーストリテイリング 新卒採用 ワークライフバランス", url: "https://www.fastretailing.com/employment/ja/fastretailing/jp/graduate/career/workstyle.html" },
  { label: "ユニクロ 地域正社員（フルタイマー）中途採用 採用FAQ", url: "https://www.fastretailing.com/employment/ja/uniqlo/jp/career/regional/faq.html" },
  { label: "ユニクロ 地域正社員（フルタイマー）中途採用 販売未経験者の方へ", url: "https://www.fastretailing.com/employment/ja/uniqlo/jp/career/regional/inexperience.html" },
  { label: "ファーストリテイリング 中途採用 募集職種一覧（コーポレート）", url: "https://www.fastretailing.com/careers/ja/mid-career/corporate/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ユニクロに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ユニクロに第二新卒で入れる？新卒採用は「卒業して3年以内（目安）」が対象・初任給はグローバルリーダー候補37万円【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "卒業後3年以内", l: "新卒採用の応募資格（目安）" },
              { v: "締切なし", l: "グローバルリーダー候補の通年採用" },
              { v: "370,000円", l: "グローバルリーダー候補の初任給（月額）" },
              { v: "280,000円", l: "地域正社員の初任給（月額）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ユニクロには第二新卒でも応募できます。ファーストリテイリングの新卒採用（ユニクロ・ジーユー・プラステ・リンク・セオリー・ジャパンの共通選考）は、応募資格に<strong>「卒業して3年以内の方（目安）」</strong>を含めています。
            ユニクロの地域正社員（中途採用）のFAQでも、<strong>「新卒・第2新卒の方は選考フローが異なります」</strong>として新卒採用のページへ案内しています。
            グローバルリーダー候補は通年採用で、応募の締切はありません。
          </p>
          <p className="text-xs text-text-muted mt-3">ファーストリテイリングの新卒採用サイトとユニクロの地域正社員採用サイトを{CHECKED}に確認しました。</p>
        </div>

        <h2>第二新卒が使える窓口の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[7rem]">採用の区分</th>
                <th className="p-3 text-left min-w-[10rem]">応募資格・特徴</th>
                <th className="p-3 text-left min-w-[8rem]">第二新卒の応募</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">新卒採用 グローバルリーダー候補</td>
                <td className="p-3">4年制大学・大学院・短大・高専・専門学校に在籍中、または卒業して3年以内（目安）。日本語ビジネスレベル以上。全国勤務（海外転勤の可能性あり）</td>
                <td className="p-3">卒業後3年以内（目安）なら応募できる</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">新卒採用 地域正社員</td>
                <td className="p-3">応募資格はグローバルリーダー候補と同じ。店長代行候補として店舗運営スタッフからスタート。転居を伴わない異動の範囲</td>
                <td className="p-3">卒業後3年以内（目安）なら応募できる</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">ユニクロ 地域正社員（中途採用）</td>
                <td className="p-3">店舗ごとの募集に応募。中途入社の約半数は接客・販売未経験</td>
                <td className="p-3">FAQで「新卒・第2新卒」は新卒採用の選考フローを案内</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">ファーストリテイリング 中途採用（本部職種）</td>
                <td className="p-3">人事・ファイナンス・出店・法務などの職種別募集</td>
                <td className="p-3">職種ごとの経験が前提。個別の求人で確認</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ファーストリテイリング 新卒採用 募集要項、ユニクロ 地域正社員（フルタイマー）中途採用の採用FAQ・販売未経験者の方へ（{CHECKED}確認）。</p>
        <p className="mb-10">
          「卒業して3年以内」には「（目安）」と付いており、厳密な期限ではないと読めます。また、通年採用のページでは「学年、新卒・中途、国籍を問わないオープンな採用方法」と説明しています（グローバルリーダー候補職のみの制度）。
          卒業から3年を少し過ぎている人は、応募前に採用窓口へ確認することをおすすめします。
        </p>

        <h2>新卒採用の2つの職種の条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[6rem]">項目</th>
                <th className="p-3 text-left min-w-[10rem]">グローバルリーダー候補</th>
                <th className="p-3 text-left min-w-[10rem]">地域正社員</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">初任給（月額）</td><td className="p-3">370,000円</td><td className="p-3">280,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">入社日（ユニクロ）</td><td className="p-3">3月1日・9月1日</td><td className="p-3">3月1日</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">勤務地</td><td className="p-3">全国の直営店舗（全国転勤あり、将来的に海外勤務の可能性あり）</td><td className="p-3">国内直営店舗（転居を伴わない異動あり）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">業務内容の変更の範囲</td><td className="p-3">部署異動により商品本部・SCM・IT・コーポレートなどへ変わる可能性あり</td><td className="p-3">変更なし（店舗運営関連業務）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">選考の流れ</td><td className="p-3">会社説明会→適性検査→面接→キャリアセッション（動画視聴）→面接（複数回）→内定</td><td className="p-3">会社説明会→適性検査→面接→キャリアセッション（動画視聴）→面接→キャリア面談→面接→内定</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold">勤務時間</td><td className="p-3" colSpan={2}>実働8時間、休憩1.5時間/日。週休2日制、前期・後期休暇（各8日、年間16日）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ファーストリテイリング 新卒採用 募集要項（{CHECKED}確認）。雇用主はブランド各社（株式会社ユニクロ／ジーユー／プラステ／リンク・セオリー・ジャパン）で、選考はブランド共通です。適性検査の結果によって参加できるブランド・職種が異なります。</p>
        <p className="mb-10">
          初任給の差は月9万円です。グローバルリーダー候補は全国転勤と業務の変更があるかわりに初任給が高く、地域正社員は転居を伴う転勤がない働き方です。
          地域正社員から、本人の希望と資格取得によりグローバルリーダー（総合職）へ進むキャリアも案内されています。
        </p>

        <h2>通年採用と「FRパスポート」</h2>
        <ul className="mb-4 space-y-1">
          <li>応募の開始・締切はなく、入社時期ごとにエントリー期限があります（2028年3月1日入社は2027年9月、2028年9月1日入社は2026年8月が目安）。</li>
          <li>不合格でも、選考年度が変われば1年に1度再チャレンジできます。</li>
          <li>人事面接を通過すると「FRパスポート」が発行され、発行から3年以内はいつでも最終面接を受けられます。</li>
          <li>9月入社はユニクロ・ジーユーのグローバルリーダー候補職のみです。</li>
        </ul>
        <p className="mb-10">
          在職中の第二新卒にとっては、締切に合わせて退職や転職活動の時期を決める必要がない点が特徴です。入社日は3月1日か9月1日のどちらかになるため、現在の勤務先の退職時期と合わせて逆算してください。
        </p>

        <h2>働き方のデータ</h2>
        <p className="mb-4">
          ファーストリテイリングの新卒採用サイト（ワークライフバランス）では、平均時間外労働時間は12.6時間、年間休日日数は135日、平均有休休暇取得日数は16日と掲載されています。
          店舗はシフト制、本部はフレックス制度と在宅勤務制度です。育休・産休の活用は合計475名（女性311名・男性164名、2026年8月末時点）、管理職に占める女性の比率は41.2%（2,305名中949名、2025年8月末時点）です。
        </p>
        <p className="mb-10">
          厚生労働省の女性の活躍推進企業データベースでは、株式会社ユニクロの正社員の平均継続勤務年数は男性12.7年・女性13.5年です（2025年8月時点）。同データベースのユニクロの行には、残業時間や中途採用の人数は掲載されていませんでした。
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
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/nitori-white/" className={link}>ニトリの残業と有休（公式データ）</Link></li>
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
