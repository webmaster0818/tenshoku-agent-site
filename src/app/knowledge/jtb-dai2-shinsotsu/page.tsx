import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jtb-dai2-shinsotsu/" },
  title: "JTBに第二新卒で入れる？「第二新卒求人」は年度末に26歳まで・営業職2件を公開中、想定年収300万〜700万円【公式採用ページで確認】",
  description:
    "JTBに第二新卒で入れるかを、公式採用ページと公開求人27件で確認しました。年度終了時に26歳までの方を対象にした第二新卒求人があり、営業職2件を公開しています。2027年新卒採用は職歴のある方が対象外です。キャリア枠との給与の違い、中途採用比率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "JTBに第二新卒で入れる？「第二新卒求人」は年度末に26歳まで",
    description: "第二新卒枠とキャリア枠の条件と想定年収の違い、新卒採用の応募資格、グループ会社の扱いを公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";

const COMPARE = [
  { k: "対象", a: "応募時点の年度終了時に26歳まで", b: "応募時点の年度終了時に27歳以上" },
  { k: "必須条件（営業職）", a: "学歴と「就業経験がある方」", b: "学歴と「就業経験がある方」" },
  { k: "想定年収（法人営業）", a: "400万〜700万円", b: "450万〜1,000万円" },
  { k: "想定年収（個人営業）", a: "300万〜600万円", b: "350万〜600万円" },
  { k: "職務給・貢献給", a: "それぞれ2,000円〜", b: "それぞれ5,000円〜" },
  { k: "公開求人", a: "2件", b: "22件" },
];

// 公開求人27件（キャリア22・第二新卒2・障害者3）の必須の経験年数
const YEARS = [
  { k: "「就業経験がある方」のみで年数の記載なし", v: 20, d: "営業職17件、障害者求人3件" },
  { k: "専門分野の経験が必須で年数の記載なし", v: 5, d: "AI・DX関連、アルゴリズム、人事データ分析など" },
  { k: "3年以上", v: 1, d: "データアーキテクト" },
  { k: "5年以上（上位の職位は7年以上）", v: 1, d: "新規事業の立ち上げ" },
];

const PAY = [
  { k: "総合職（法人・デジタル）", v: "252,000円" },
  { k: "エリア総合職（エリア内の転居あり）", v: "237,000円" },
  { k: "エリア総合職（転居なし）", v: "227,000円" },
  { k: "個人専門職（エリア内の転居あり）", v: "222,000円" },
  { k: "個人専門職（転居なし）", v: "212,000円" },
];

const faq = [
  {
    q: "JTBの第二新卒は何歳まで応募できますか？",
    a: "公式採用ページでは、第二新卒求人の対象を「応募時点の年度終了時に26歳までの方」としています。応募日の年齢ではなく、年度が終わる時点の年齢で判断する点に注意が必要です。27歳以上の方はキャリア求人の対象です。",
  },
  {
    q: "職歴のない既卒でも第二新卒求人に応募できますか？",
    a: "公開中の第二新卒求人2件は、いずれも必須条件に「就業経験がある方」を挙げています。職歴のない既卒の方は、新卒採用の対象になります。2027年新卒採用では、2023年4月以降に卒業した職歴のない方が応募できました（募集は終了しています）。",
  },
  {
    q: "JTBの新卒採用に社会人経験者は応募できますか？",
    a: "株式会社JTBの2027年新卒採用は「職歴のない方（アルバイト等は職歴から除く）」が条件のため、正社員などの職歴がある方は対象外です。グループ会社では、JTBパブリッシングとJTBアジア・パシフィックが「既卒3年以内・職歴の有無は問いません」としていました。",
  },
  {
    q: "旅行業界が未経験でもJTBに転職できますか？",
    a: "キャリア採用のページに「業界・業種未経験の方も大歓迎です。」とあります。営業職の求人は、必須条件が学歴と就業経験だけで、旅行業界や営業の経験年数は求められていません。",
  },
  {
    q: "JTBの平均年収は公表されていますか？",
    a: "当サイトが確認した範囲では公表されていません。JTBは有価証券報告書の提出会社の一覧（EDINET・2026年12月15日現在）に掲載がなく、会社概要やサステナビリティレポート2026にも平均年収の記載は見当たりませんでした。このページでは、求人票に書かれた想定年収を掲載しています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "JTBグループ採用サイト 株式会社JTB キャリア採用", url: "https://www.jtbcorp.jp/jp/job_offer/recruit/career/jtb/" },
  { label: "株式会社JTB 公開求人一覧", url: "https://clubjtb-career.snar.jp/index.aspx" },
  { label: "株式会社JTB 第二新卒求人の一覧", url: "https://clubjtb-career.snar.jp/index.aspx?id=HNXmYR1_Tmw" },
  { label: "株式会社JTB 新卒採用 募集要項（2027年新卒）", url: "https://www.jtbcorp.jp/jp/job_offer/recruit/newgraduate/recruit/jtb/" },
  { label: "JTBグループ 新卒採用 よくあるご質問", url: "https://www.jtbcorp.jp/jp/job_offer/recruit/newgraduate/recruit/faq/" },
  { label: "株式会社JTB 正規雇用労働者の中途採用比率について（2026年4月1日）", url: "https://www.jtbcorp.jp/jp/company/pdf/percentage_of_mid_career.pdf" },
  { label: "厚生労働省 女性の活躍推進企業データベース 株式会社JTB", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=15314" },
  { label: "株式会社JTB 会社概要", url: "https://www.jtbcorp.jp/jp/company/profile/" },
];
const td = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "JTBに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            JTBに第二新卒で入れる？「第二新卒求人」は年度末に26歳まで・営業職2件を公開中
          </h1>
          <p className="text-text-secondary leading-relaxed">
            株式会社JTBには<strong>「第二新卒求人」という専用の応募枠があり、応募時点の年度終了時に26歳までの方</strong>が対象です。{CHECKED}時点の公開求人は、法人営業と個人営業の2件です。
            必須条件は学歴と就業経験だけで、旅行業界の経験は求められていません。一方、新卒採用は職歴のある方が対象外のため、社会人経験のある方の応募先は第二新卒枠かキャリア枠になります。
          </p>
          <p className="text-xs text-text-muted mt-3">求人の件数と募集状況は変わります。応募の前に公式採用ページで最新の内容をご確認ください。</p>
        </div>

        <h2>第二新卒枠とキャリア枠の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">第二新卒求人</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア求人</th>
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
        <p className="text-xs text-text-muted mb-4">※給与は、勤務地を限定しない全国募集の営業職どうしを比べたものです。ほかに障害者求人が3件あります。</p>
        <p className="mb-10">
          2つの枠は年齢で分かれており、営業職では必須条件も基本給の表も同じです。差が出るのは、個別に決まる職務給と貢献給の下限、そして想定年収の上限です。
          第二新卒求人の2件は、時間外勤務が月平均10〜30時間程度、年間休日が116日以上と書かれています。学歴の条件は、法人営業が四年制大学卒以上、個人営業は短期大学・専門学校卒も対象です。
        </p>

        <h2>公開求人27件の必須の経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須の経験</th>
                <th className={td}>件数</th>
                <th className="p-3 text-left rounded-tr-lg">主な求人</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className={td}>{x.v}件</td>
                  <td className="p-3">{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※公開求人27件すべての本文を当サイトで確認して集計しました（{CHECKED}時点）。</p>
        <p className="mb-10">
          27件のうち26件が正社員の求人です。経験年数の下限を明記しているのは2件だけで、営業職は年数の条件がありません。AIやデータ分析などの専門職は想定年収が500万〜2,000万円と高い求人がある一方、専門分野の実務経験が必須です。
        </p>

        <h2>新卒採用は職歴のある方が対象外</h2>
        <p className="mb-4">
          株式会社JTBの2027年新卒採用の応募資格は、2023年4月から2027年3月までに大学・大学院を卒業した方、または卒業見込みの方で、「※既卒の方含め、職歴のない方（アルバイト等は職歴から除く）」と書かれています。この募集はすでに終了しています。
          次の表は2027年新卒採用の初任給です。公開中の営業職の求人でも、同じ区分の基本給は新卒の初任給と同額でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">コース（四年制大学・大学院卒）</th>
                <th className={`${td} rounded-tr-lg`}>初任給（月額）</th>
              </tr>
            </thead>
            <tbody>
              {PAY.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={td}>{x.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※このほか、地域間調整給として首都圏20,000円、関西15,000円、中部8,000円が加算されます。</p>
        <p className="mb-10">
          グループ会社では条件が異なります。2027年新卒採用の募集要項を掲載しているグループ16社のうち、職歴があっても応募できると明記していたのは、JTBパブリッシングとJTBアジア・パシフィックの2社（既卒3年以内）でした。JTBアジア・パシフィックには、海外経験とTOEIC750点以上などの条件もあります。
        </p>

        <h2>選考の流れと中途採用の割合</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>選考は、書類選考、1次面接（オンライン）、最終面接（原則対面）、オファー面談（原則対面）の順で、書類選考から内定までは約1か月程度です。</li>
          <li>募集は職種別に通年で行われ、毎月1日付の入社が可能です。</li>
          <li>正社員の中途採用比率は、2023年度9.3%、2024年度29.2%、2025年度18.3%です。年度による差が大きく、募集の多い時期かどうかで入りやすさが変わると考えられます。</li>
          <li>正社員の平均継続勤務年数は男性20.7年・女性16.1年、月平均の残業は19.9時間、有給休暇の取得率は83.1%です（厚生労働省のデータベース・2026年4月時点）。</li>
          <li>管理職に占める女性の割合は38.0%です。ほかの企業の水準は<Link href="/knowledge/josei-hatarakiyasui-ranking/" className={link}>女性が働きやすい会社ランキング</Link>で比べられます。</li>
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
          <li><Link href="/knowledge/ana-dai2-shinsotsu/" className={link}>ANAに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/jal-dai2-shinsotsu/" className={link}>JALに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/olc-dai2-shinsotsu/" className={link}>オリエンタルランドに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/softbank-dai2-shinsotsu/" className={link}>ソフトバンクに第二新卒で入れるか</Link></li>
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
