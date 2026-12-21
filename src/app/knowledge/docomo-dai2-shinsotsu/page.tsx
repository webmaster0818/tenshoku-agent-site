import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/docomo-dai2-shinsotsu/" },
  title: "NTTドコモに第二新卒で入れる？新卒採用は年齢・就業経験不問・キャリア採用209件の必須経験年数を集計【公式で確認】",
  description:
    "NTTドコモに第二新卒で応募する方法を公式採用サイトで確認しました。新卒採用は既卒・就業経験のある人も応募でき、年齢も問いません。キャリア採用209件の必須経験年数の集計、初任給、採用倍率、残業時間も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "NTTドコモに第二新卒で入れる？新卒採用は年齢・就業経験不問",
    description: "新卒採用の応募資格、キャリア採用209件の必須経験年数の集計、初任給、採用の競争倍率を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "NTTドコモに第二新卒の採用枠はありますか？",
    a: "「第二新卒」という名称の採用枠は、2026年12月22日時点の新卒採用・キャリア採用のページでは確認できませんでした。新卒採用は就業経験を問わないため、卒業後に働いた経験がある人も応募できます。",
  },
  {
    q: "新卒採用に年齢制限はありますか？",
    a: "ありません。新卒採用FAQで、既卒者について「学部・学科、年齢・就業経験は不問です」と案内しています。",
  },
  {
    q: "キャリア採用はホームページから応募できますか？",
    a: "できません。キャリア採用FAQでは、各エージェントサイト経由での応募を案内しています。希望する職種の募集がない場合の簡易登録は、採用サイトから行えます。",
  },
  {
    q: "ドコモショップの店員も同じ採用ですか？",
    a: "別の採用です。新卒採用FAQによると、NTTドコモではドコモショップスタッフの採用を行っていません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "NTTドコモ 新卒採用FAQ（既卒・年齢・就業経験）", url: "https://information.nttdocomo-fresh.jp/fresh/recruit/faq/" },
  { label: "NTTドコモ 新卒採用 募集要項（応募資格・初任給）", url: "https://information.nttdocomo-fresh.jp/fresh/recruit/outline/" },
  { label: "NTTドコモ キャリア採用 募集職種一覧", url: "https://information.nttdocomo-fresh.jp/career/position/" },
  { label: "NTTドコモ キャリア採用 よくある質問（応募方法・中途採用比率）", url: "https://information.nttdocomo-fresh.jp/career/qa/" },
  { label: "NTTドコモ キャリア採用エントリー（簡易登録）", url: "https://information.nttdocomo-fresh.jp/career/entry/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "NTTドコモに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NTTドコモに第二新卒で入れる？新卒採用は年齢・就業経験不問・キャリア採用209件の必須経験年数を集計【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">応募できる</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">就業経験がある既卒者の新卒採用への応募</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">0件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">キャリア採用209件のうち「第二新卒」と書かれた求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">79件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">必須の経験年数が1〜2年以上の求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">342,000円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">大学卒の初任給（住宅補助を含む）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">NTTドコモの新卒採用は、<strong>卒業済みの人も応募でき、年齢・就業経験を問いません</strong>。社会人経験の浅い人は、新卒と同じ条件で応募する方法と、キャリア採用で応募する方法の2つがあります。「第二新卒」という名称の採用枠は確認できませんでした。キャリア採用の求人209件では、必須の経験年数が3年以上のものが最も多く、1〜2年以上のものは79件です。</p>
          <p className="text-xs text-text-muted mt-3">NTTドコモの新卒採用・キャリア採用の公式ページを2026年12月22日に確認しました。2027年卒向けの新卒採用は募集を終了しており、2028年卒向けの情報は順次公開予定とされています。</p>
        </div>

        <h2>新卒採用とキャリア採用の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">項目</th>
                <th className="p-3 text-left">新卒採用</th>
                <th className="p-3 text-left">キャリア採用</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会人経験がある人</td><td className="p-3 text-text-secondary">応募できる（「就業経験を問わない」）</td><td className="p-3 text-text-secondary">応募できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年齢</td><td className="p-3 text-text-secondary">不問</td><td className="p-3 text-text-secondary">制限なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">対象</td><td className="p-3 text-text-secondary">2027年3月までに大学・大学院・専門・高専・短大・高校を卒業見込み、または卒業済みの人（2027年卒向けの要項）</td><td className="p-3 text-text-secondary">求人ごとの必須スキルを満たす人。他業界からの応募も可</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">応募の窓口</td><td className="p-3 text-text-secondary">採用サイトのマイページ</td><td className="p-3 text-text-secondary">転職エージェントのサイト経由（ホームページからの応募は不可）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">時期</td><td className="p-3 text-text-secondary">年度ごとの日程</td><td className="p-3 text-text-secondary">通年</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">併願</td><td className="p-3 text-text-secondary">コースの併願は不可</td><td className="p-3 text-text-secondary">複数の求人への同時応募は不可</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※NTTドコモ 新卒採用FAQ・募集要項（2026年4月1日時点の内容）、キャリア採用FAQから当サイトが整理。</p>
        <p className="mb-10">新卒採用のFAQでは、既卒者について「新規卒業予定者と同等の条件での採用を希望される方は、新卒採用でご応募いただけます」と回答し、「学部・学科、年齢・就業経験は不問です」と補足しています。新卒と同じ初任給・育成の枠組みで入り直す形になるため、前職の経験を処遇に反映してほしい人はキャリア採用のほうが合っています。</p>
        <p className="mb-10">通信業界では、<Link href="/knowledge/kddi-dai2-shinsotsu/" className={link}>KDDI</Link>や<Link href="/knowledge/softbank-dai2-shinsotsu/" className={link}>ソフトバンク</Link>の応募条件も確認しています。</p>
        <h2>キャリア採用209件の必須経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">必須欄に書かれた最も長い年数</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1年以上</td><td className="p-3 text-right whitespace-nowrap">30件</td><td className="p-3 text-right whitespace-nowrap">14%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2年以上</td><td className="p-3 text-right whitespace-nowrap">49件</td><td className="p-3 text-right whitespace-nowrap">23%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3年以上</td><td className="p-3 text-right whitespace-nowrap">82件</td><td className="p-3 text-right whitespace-nowrap">39%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">4年以上</td><td className="p-3 text-right whitespace-nowrap">1件</td><td className="p-3 text-right whitespace-nowrap">0.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年以上</td><td className="p-3 text-right whitespace-nowrap">26件</td><td className="p-3 text-right whitespace-nowrap">12%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">8年以上</td><td className="p-3 text-right whitespace-nowrap">1件</td><td className="p-3 text-right whitespace-nowrap">0.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の記載なし</td><td className="p-3 text-right whitespace-nowrap">20件</td><td className="p-3 text-right whitespace-nowrap">10%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※募集ポジション一覧に掲載された209件（2026年12月22日時点）の必須スキル欄から年数を機械的に抽出し、最も長いものを当サイトで集計した目安です。「いずれかの経験」のように、短い年数で条件を満たせる求人もあります。歓迎条件の年数は含めていません。</p>
        <p className="mb-10">1〜2年以上の求人は合計79件で、全体の約38%です。このうち役職の区分が「メンバー」のものは40件あり、大手法人への営業・コンサルティング経験2年以上、自治体向けの観光・DX関連の営業経験2年以上などの例があります。社会人2〜3年目で前職の経験を生かしたい人は、「メンバー」で1〜2年以上の求人から確認すると探しやすくなります。</p>
        <p className="mb-10">年数の記載がない20件も未経験者向けではなく、実務経験や専門スキルを必須としているものが中心です。勤務地は東京都が大半で、東京都だけを勤務地とする求人が195件です。事業領域では金融が66件、通信が59件と多くなっています。</p>
        <h2>採用の競争倍率と中途採用の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">区分</th>
                <th className="p-3 text-right">男性</th>
                <th className="p-3 text-right">女性</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用（事務）</td><td className="p-3 text-right whitespace-nowrap">18.3倍</td><td className="p-3 text-right whitespace-nowrap">10.3倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用（技術）</td><td className="p-3 text-right whitespace-nowrap">8.3倍</td><td className="p-3 text-right whitespace-nowrap">5.3倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用（事務）</td><td className="p-3 text-right whitespace-nowrap">22.1倍</td><td className="p-3 text-right whitespace-nowrap">23.9倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用（技術）</td><td className="p-3 text-right whitespace-nowrap">19.0倍</td><td className="p-3 text-right whitespace-nowrap">19.5倍</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」のNTTドコモの登録値（2026年3月時点・最終更新2026年8月28日）。</p>
        <p className="mb-10">新卒採用も中途採用も、事務系より技術系のほうが倍率は低くなっています。技術系では、新卒採用が5.3〜8.3倍、中途採用が19.0〜19.5倍です。同じデータベースでは、中途採用の実績は男性207人・女性85人の計292人です。</p>
        <p className="mb-10">採用サイトが公表している中途採用比率は、2019年度22%、2020年度35%、2021年度39%、2022年度44%、2023年度33%です（2024年7月1日公表）。2024年度以降の値は、確認時点では同じページに掲載されていません。</p>
        <h2>初任給と働き方</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">学歴</th>
                <th className="p-3 text-right">初任給（住宅補助を含む）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">高校卒</td><td className="p-3 text-right whitespace-nowrap">318,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">短大・専門・高専卒</td><td className="p-3 text-right whitespace-nowrap">324,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">大学卒</td><td className="p-3 text-right whitespace-nowrap">342,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">修士了</td><td className="p-3 text-right whitespace-nowrap">354,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">博士了</td><td className="p-3 text-right whitespace-nowrap">415,660円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2026年4月以降入社の金額。独身・首都圏で住宅を借りて住む場合の住宅補助費42,000円を含みます。</p>
        <p className="mb-10">住宅補助費を除くと、大学卒は300,000円です（当サイト計算）。対象者の月平均残業時間は22.3時間、社員の有給休暇取得率は85%です（同データベース・2026年3月時点）。キャリア採用の求人票に書かれた残業時間は、209件の中央値で月25時間でした（当サイト集計。幅で書かれた求人は短いほうの値を使用）。</p>
        <h2>第二新卒で応募するときの進め方</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">新卒と同じ条件で入り直すかを決める</h3>
            <p className="text-sm text-text-secondary leading-relaxed">職種を変えたい人や実務経験が1年未満の人は、新卒採用が候補になります。2028年卒向けの日程は公開前のため、採用サイトの更新を確認してください。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">経験を生かす場合は求人の必須欄を確認する</h3>
            <p className="text-sm text-text-secondary leading-relaxed">「いずれかの経験」と「すべての経験」では難易度が異なります。年数だけでなく、条件の組み合わせを確認してください。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">転職エージェント経由で応募する</h3>
            <p className="text-sm text-text-secondary leading-relaxed">キャリア採用はホームページから直接応募できません。希望する職種の募集がない場合は、採用サイトから簡易登録をすると、合うポジションがあるときに連絡を受けられます。</p>
          </div>
        </div>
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
          <li><Link href="/knowledge/kddi-dai2-shinsotsu/" className={link}>KDDIに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/softbank-dai2-shinsotsu/" className={link}>ソフトバンクに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ntt-docomo-business-nenshu/" className={link}>NTTドコモビジネスの年収</Link></li>
          <li><Link href="/company/ntt/" className={link}>NTTへの転職ガイド</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも2026年12月22日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
