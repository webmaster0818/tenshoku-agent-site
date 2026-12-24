import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jr-central-dai2-shinsotsu/" },
  title: "JR東海に第二新卒で入れる？キャリア採用のポテンシャル採用は「経験を問わず」・初年度の想定年収560万〜800万円【公式で確認】",
  description:
    "JR東海に第二新卒で応募できるかを公式の募集要項で確認しました。キャリア採用のプロフェッショナル職（ポテンシャル採用）は高卒以上で社会人経験があれば職歴を問わず、4系統で初年度の想定年収は560万〜800万円です。新卒採用も過去3年度の卒業者が対象です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "JR東海に第二新卒で入れる？2つの応募窓口を公式で確認",
    description: "キャリア採用（ポテンシャル採用・即戦力採用）と新卒採用の応募資格、選考日程、想定年収を公式の募集要項で確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

// JR東海 キャリア採用 募集要項（2026年11月入社・i-note.jp/jr-central/ を2026年12月24日に確認）
const POTENTIAL = [
  { k: "運輸系統", work: "東海道新幹線の駅でのきっぷ販売・改札（入社後1年程度）→2年目以降は新幹線の車掌業務", until: "2026年6月14日", steps: "面接3回（2次で適性検査）", pay: "570万〜800万円" },
  { k: "車両・機械系統", work: "中央新幹線（超電導リニア）の機械設備の計画・施工管理など", until: "2026年6月14日", steps: "面接3回", pay: "570万〜800万円" },
  { k: "施設系統", work: "土木構造物・線路・建物の建設や保守（調査・計画・設計・工事監理）", until: "2026年6月28日", steps: "面接2回（1次で適性検査）", pay: "570万〜800万円" },
  { k: "電気・システム系統", work: "鉄道電気設備の保守・設備導入、技術開発、情報システム、超電導リニアの電気設備", until: "2026年6月14日", steps: "面接3回（2次で適性検査）", pay: "560万〜800万円" },
];

const faq = [
  { q: "JR東海に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月24日に確認した採用サイトには見当たりませんでした。職歴がある人は、キャリア採用のプロフェッショナル職（ポテンシャル採用）に応募できます。求める人材は「これまでのご経験を問わず社会人経験のある多様な方」で、応募資格は高等学校卒業以上です。" },
  { q: "JR東海のキャリア採用は今応募できますか？", a: "2026年12月24日時点では、ポテンシャル採用4系統と即戦力・経験者採用の車両・機械系統は「2026年11月入社のエントリーは締めきりました」と表示されています。受付中は即戦力・経験者採用の施設系統（随時）だけでした。2026年の募集は3月に受付を始めていたため、次回の募集はキャリア採用マイページへの登録で確認することをおすすめします。" },
  { q: "JR東海の新卒採用に、卒業後に応募できますか？", a: "応募できます。2027年4月採用の新卒募集要項では、総合職・プロフェッショナル職・アソシエイト職とも、卒業見込みの人に加えて「2023年4月から2026年3月までに」4年制大学・大学院などを卒業・修了した人が対象でした。新卒採用のよくある質問では、年齢制限は設けていないと回答しています。" },
  { q: "キャリア採用の年収はどのくらいですか？", a: "ポテンシャル採用の想定年収（初年度）は、運輸系統・車両・機械系統・施設系統が570万〜800万円、電気・システム系統が560万〜800万円です。賞与と20時間相当の超過勤務手当、各種手当を含むモデル年収です。即戦力・経験者採用は600万〜1,200万円（25時間相当の超過勤務手当を含む）です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "JR東海 キャリア採用 募集職種一覧", url: "https://saiyo.jr-central.co.jp/career/requirement/" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 運輸系統（ポテンシャル採用）", url: "https://www.i-note.jp/jr-central/potential_2026/transport_2026.html" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 車両・機械系統（ポテンシャル採用）", url: "https://www.i-note.jp/jr-central/potential_2026/vehicle_2026.html" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 施設系統（ポテンシャル採用）", url: "https://www.i-note.jp/jr-central/potential_2026/facility_2026.html" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 電気・システム系統（ポテンシャル採用）", url: "https://www.i-note.jp/jr-central/potential_2026/electricity_2026.html" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 車両・機械系統（即戦力・経験者採用）", url: "https://www.i-note.jp/jr-central/experience_2026/_vehicle_2026.html" },
  { label: "JR東海 キャリア採用 募集要項 プロフェッショナル職 施設系統（即戦力・経験者採用）", url: "https://www.i-note.jp/jr-central/experience_2026/_facility_2026.html" },
  { label: "JR東海 新卒採用 募集要項", url: "https://saiyo.jr-central.co.jp/data/recruitment.html" },
  { label: "JR東海 新卒採用 待遇", url: "https://saiyo.jr-central.co.jp/data/condition.html" },
  { label: "JR東海 採用情報 よくあるご質問", url: "https://saiyo.jr-central.co.jp/faq/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "JR東海に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">JR東海に第二新卒で入れる？キャリア採用のポテンシャル採用は「経験を問わず」・初年度の想定年収560万〜800万円【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "経験不問", l: "ポテンシャル採用の求める人材（社会人経験は必要）" },
              { v: "4系統", l: "ポテンシャル採用の募集系統" },
              { v: "560万〜800万円", l: "ポテンシャル採用の初年度の想定年収" },
              { v: "過去3年度", l: "新卒採用の対象になる卒業時期" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            JR東海には第二新卒でも応募できます。職歴がある人に合う窓口は<strong>キャリア採用のプロフェッショナル職（ポテンシャル採用）</strong>で、求める人材は「これまでのご経験を問わず社会人経験のある多様な方」、応募資格は高等学校卒業以上です。
            新卒採用も、2027年4月採用では<strong>2023年4月から2026年3月までに卒業した人</strong>を対象に含めていました。
            ただし、2026年12月24日時点ではポテンシャル採用の受付は終了しており（2026年11月入社分）、次の募集を待つ必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">JR東海の採用サイト・キャリア採用の募集要項を{CHECKED}に確認しました。募集する職種と日程は年度によって変わります。</p>
        </div>

        <h2>第二新卒が使える窓口の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[7rem]">採用の区分</th>
                <th className="p-3 text-left min-w-[9rem]">応募資格・求める人材</th>
                <th className="p-3 text-left min-w-[8rem]">第二新卒の応募</th>
                <th className="p-3 text-left min-w-[7rem]">12/24時点の受付</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">キャリア採用 ポテンシャル採用（4系統）</td>
                <td className="p-3">高等学校卒業以上。「これまでのご経験を問わず社会人経験のある多様な方」</td>
                <td className="p-3">応募できる（職種の経験は不要）</td>
                <td className="p-3">終了（2026年11月入社分）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">キャリア採用 即戦力・経験者採用</td>
                <td className="p-3">施工管理などの経験（概ね10年以上）や1級の資格など</td>
                <td className="p-3">経験年数の条件から現実的ではない</td>
                <td className="p-3">施設系統は随時受付中・車両・機械系統は終了</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">新卒採用（総合職・プロフェッショナル職・アソシエイト職）</td>
                <td className="p-3">卒業見込み、または過去3年度に4年制大学・大学院などを卒業・修了</td>
                <td className="p-3">卒業後3年度以内なら応募できる</td>
                <td className="p-3">2027年4月採用は締切済み</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※JR東海 キャリア採用 募集職種一覧・各募集要項、新卒採用 募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の募集要項には「就業経験がないこと」といった条件は書かれていません。社会人1〜3年目で、卒業時期の条件を満たす人は、新卒採用とキャリア採用のどちらも選択肢になります。
          新卒採用は総合職・アソシエイト職の事務系統が3月上旬〜下旬に締め切るため、在職中に応募する場合は日程に注意が必要です。
        </p>

        <h2>ポテンシャル採用4系統の仕事と条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[6rem]">系統</th>
                <th className="p-3 text-left min-w-[12rem]">主な業務</th>
                <th className="p-3 text-left min-w-[6rem]">応募締切（2026年）</th>
                <th className="p-3 text-left min-w-[6rem]">選考</th>
                <th className="p-3 text-left min-w-[7rem]">想定年収（初年度）</th>
              </tr>
            </thead>
            <tbody>
              {POTENTIAL.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold">{x.k}</td>
                  <td className="p-3">{x.work}</td>
                  <td className="p-3 whitespace-nowrap">{x.until}</td>
                  <td className="p-3">{x.steps}</td>
                  <td className="p-3">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各系統の募集要項（2026年11月入社）。想定年収は経歴・経験、賞与、20時間相当の超過勤務手当、各種手当を含むモデル年収です。入社日はいずれも2026年11月1日、応募受付は2026年3月からでした。
        </p>
        <ul className="mb-4 space-y-1">
          <li>運輸系統は、接客業のお客さまサービス経験や対人折衝力・コミュニケーション能力のある人を歓迎しています。泊まり勤務（例：9時〜翌9時）や列車ダイヤに基づくローテーション勤務があります。</li>
          <li>車両・機械系統と電気・システム系統は、機械・電気・情報系の学位や、技術士・電気主任技術者などの資格、施工管理や設備保守の実務経験を「歓迎するご経験」に挙げています。</li>
          <li>施設系統は、土木・建築の専門家以外に、データサイエンスやBIM/CIM・ドローンなどの新技術、気象・防災工学などの経験も歓迎しています。</li>
        </ul>
        <p className="mb-10">
          どの系統も「歓迎するご経験」は必須条件ではなく、応募資格は高等学校卒業以上だけです。技術系の3系統は、学生時代の専攻や資格がある人ほど業務内容と結びつけて志望理由を説明しやすくなります。
        </p>

        <h2>即戦力・経験者採用の条件（参考）</h2>
        <p className="mb-4">
          即戦力・経験者採用は、中央新幹線の建設に関わる業務が中心です。施設系統（土木（建設）・用地・協議・建築）は「概ね10年以上」の経験が条件で、土木（建設）は1級土木施工管理技士、建築は一級建築士の保有が必須です。
          車両・機械系統は、施工管理の経験（概ね10年以上）と1級の施工管理技士資格、または制御設計の経験（概ね5年以上）が条件でした。想定年収は600万〜1,200万円（25時間相当の超過勤務手当を含む）です。
        </p>
        <p className="mb-10">
          募集要項には「経験年数を満たさない方はポテンシャル採用での応募も検討ください」と書かれており、社会人経験の浅い人はポテンシャル採用が想定された窓口です。
        </p>

        <h2>新卒採用の初任給と働き方</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">職種</th>
                <th className="p-3 text-right">大学卒・高専専攻科卒</th>
                <th className="p-3 text-right">修士了</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">総合職</td><td className="p-3 text-right">276,000円</td><td className="p-3 text-right">286,100円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">プロフェッショナル職</td><td className="p-3 text-right">251,000円</td><td className="p-3 text-right">282,500円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">アソシエイト職</td><td className="p-3 text-right">251,000円</td><td className="p-3 text-right">282,500円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※JR東海 新卒採用「待遇」（2027年4月採用に関する待遇として掲載されている2025年4月初任給実績）。</p>
        <p className="mb-10">
          待遇のページでは、年間休日120日、2024年度の平均的な時間外労働は月17.6時間と案内されています。
          厚生労働省の女性の活躍推進企業データベース（2026年4月時点のデータ）では、月の平均残業時間は総合職35時間・アソシエイト職16時間・プロフェッショナル職18時間、年次有給休暇の取得率は全社員で92.2%です。
          総合職は他の職種より残業が長い点も、職種を選ぶときの判断材料になります。
        </p>

        <h2>中途採用の人数</h2>
        <p className="mb-10">
          同データベースでは、2025年度の中途採用の実績は51人（男性38人・女性13人）、非正社員から正社員への転換は33人（男性21人・女性12人）です。
          競争倍率は男女別のデータがないとして公表されていません。会社全体の平均年収や事業の概要は<Link href="/company/jr-central/" className={link}>JR東海の企業ページ</Link>にまとめています。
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
          <li><Link href="/company/jr-central/" className={link}>JR東海の企業ページ</Link></li>
          <li><Link href="/knowledge/jr-east-dai2-shinsotsu/" className={link}>JR東日本に第二新卒で入れるか</Link></li>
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
