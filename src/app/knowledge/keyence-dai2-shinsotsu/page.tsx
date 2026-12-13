import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/keyence-dai2-shinsotsu/" },
  title: "キーエンスに第二新卒で入れる？新卒採用は卒業見込みの方が対象・キャリア採用35件のうち職務経験を必須としない求人は2件【公式採用ページで確認】",
  description:
    "キーエンスに第二新卒で入れるかを、公式の新卒採用・キャリア採用ページ、有価証券報告書、厚生労働省のデータベースで確認しました。新卒採用の応募資格は卒業・修了見込みの方で、既卒者の扱いは記載がありません。キャリア採用35件のうち、職務経験を必須条件にしていない2件の条件と想定年収、中途採用比率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キーエンスに第二新卒で入れる？新卒・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用の応募資格、職務経験を必須としないキャリア採用求人の条件と想定年収を公式情報で掲載しています。",
  },
};

const CHECKED = "2026年12月13日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const JOB = (id: string) => `https://axol.jp/zw/c/keyence/public/job/detail/${id}`;

// キャリア採用 募集一覧（2026年12月13日時点 35件）のうち、必須条件に職務経験を挙げていない2件
const JOBS = [
  {
    id: "qJNZdoEiKHn6LEsrS",
    title: "フィールドエンジニア【S職】",
    req: "【必須（MUST）】普通自動車運転免許・コミュニケーション能力／【歓迎（WANT）】何らかの装置、機械のメンテナンス経験者",
    pay: "780万円～800万円",
  },
  {
    id: "Z2koREvYyKE03N-QS",
    title: "カスタマーサポート【S職】",
    req: "【必要要件】電話対応における高いコミュニケーション能力・制御機器の仕組みを理解し、説明できる論理的思考力／【歓迎要件】PLCの使用経験など",
    pay: "630万円～650万円",
  },
];

// 有価証券報告書（提出会社・各期3月20日現在）
const YUHO = [
  { ki: "第55期（2024年3月期）", doc: "S100TM1W", n: "3,042人", age: "35.2歳", ten: "11.5年", pay: "20,670,730円" },
  { ki: "第56期（2025年3月期）", doc: "S100VWNU", n: "3,205人", age: "34.8歳", ten: "11.1年", pay: "20,391,138円" },
  { ki: "第57期（2026年3月期）", doc: "S100YAHE", n: "3,306人", age: "35.0歳", ten: "11.3年", pay: "21,783,259円" },
];

const faqData = [
  {
    q: "キーエンスは第二新卒でも新卒採用に応募できますか？",
    a: "公式の新卒採用ページでは確認できません。応募資格は「2027年4月～2028年3月に四年制大学を卒業見込み、もしくは大学院を修了見込みの方」と書かれており、既に卒業した方や職歴のある方の扱いは募集要項・よくある質問に記載がありません（2026年12月13日確認）。既卒で応募を考える場合は、採用担当に直接確認する必要があります。",
  },
  {
    q: "キーエンスに第二新卒向けの採用枠はありますか？",
    a: "「第二新卒採用」といった専用の採用区分は、新卒採用・キャリア採用のページには見当たりません。キャリア採用の募集35件のうち、本文に「第二新卒」「未経験」と書かれた求人もありませんでした（2026年12月13日時点）。",
  },
  {
    q: "社会人経験が短くても応募できるキャリア採用の求人はありますか？",
    a: "35件のうち、必須条件に職務経験を挙げていないのは「フィールドエンジニア【S職】」（必須：普通自動車運転免許・コミュニケーション能力）と「カスタマーサポート【S職】」（必要要件：電話対応の高いコミュニケーション能力・論理的思考力）の2件です。そのほかの求人は、開発経験1年以上・実務経験3年以上など、職種ごとの経験を必須にしています。キャリア採用の共通の応募資格は「四年制大学を卒業もしくは大学院を修了していること」です。",
  },
  {
    q: "キーエンスの初任給とキャリア採用の年収はいくらですか？",
    a: "新卒採用の初任給は学部卒280,000円、修士了300,000円（博士了を含む）で、大阪勤務・独身の場合の地域住宅補助3万円を含む金額です。キャリア採用の初年度の想定年収は、35件中26件が1,200万円～2,000万円で、職務経験を必須としない2件はフィールドエンジニア780万円～800万円、カスタマーサポート630万円～650万円です。",
  },
  {
    q: "キーエンスはキャリア採用をどのくらい行っていますか？",
    a: "厚生労働省「しょくばらぼ」に公表されている正規雇用労働者の中途採用比率は、前年度13%、2年度前10%、3年度前16%です（公表日 2026年6月12日）。新卒採用のよくある質問では「直近10年以内に新卒採用で入社された方の比率が約50％」と説明されており、新卒採用が中心の会社です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "キーエンス 新卒採用 募集要項（応募資格・初任給・年間休日・平均年収）", url: "https://www.keyence-jobs.jp/recruit/guideline/" },
  { label: "キーエンス 新卒採用 よくある質問（離職率・新卒入社の比率）", url: "https://www.keyence-jobs.jp/recruit/faq/" },
  { label: "キーエンス キャリア採用 募集一覧", url: "https://axol.jp/zw/c/keyence/public/job/list" },
  { label: "キーエンス キャリア採用 応募資格", url: "https://axol.jp/zw/c/keyence/public/job/koza/2" },
  { label: "キーエンス サステナビリティ 社会（従業員データ）", url: "https://www.keyence.co.jp/sustainability/social/" },
  { label: "厚生労働省 しょくばらぼ（キーエンスの中途採用比率）", url: "https://shokuba.mhlw.go.jp/shokuba/" },
  { label: "厚生労働省 女性の活躍推進企業データベース（キーエンス）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=5084" },
  { label: "キーエンス 第57期 有価証券報告書（EDINET・S100YAHE）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YAHE.pdf" },
  { label: "キーエンス 第56期 有価証券報告書（EDINET・S100VWNU）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VWNU.pdf" },
  { label: "キーエンス 第55期 有価証券報告書（EDINET・S100TM1W）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TM1W.pdf" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "キーエンスに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            キーエンスに第二新卒で入れる？新卒採用は卒業見込みの方が対象・キャリア採用で職務経験を必須としない求人は2件【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "記載なし", l: "新卒採用での既卒者・職歴のある方の扱い" },
              { v: "2件", l: "職務経験を必須としないキャリア採用求人（35件中）" },
              { v: "13%", l: "正規雇用の中途採用比率（前年度・しょくばらぼ）" },
              { v: "2,178万円", l: "平均年間給与（第57期・平均35.0歳）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            キーエンスには、第二新卒を対象とした専用の採用区分は見当たりません。<strong>新卒採用</strong>の応募資格は「2027年4月～2028年3月に四年制大学を卒業見込み、もしくは大学院を修了見込みの方」で、既卒者の扱いは公式ページに書かれていません。
            <strong>キャリア採用</strong>は募集35件のうち33件が職種ごとの経験を必須にしており、職務経験を必須条件にしていないのはフィールドエンジニアとカスタマーサポートの2件です。
            社会人経験が短い方が応募できる入口は限られており、応募前に各求人の必須条件を確かめることが欠かせません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、キーエンスの新卒採用・キャリア採用ページ、サステナビリティのページ、有価証券報告書、厚生労働省のデータベースで確認した内容です。選考の体験談や口コミは掲載していません。
          </p>
        </div>

        <h2>新卒採用とキャリア採用の応募資格</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒採用</td>
                <td className="p-3">「2027年4月～2028年3月に四年制大学を卒業見込み、もしくは大学院を修了見込みの方」。ビジネス職・S職は全学部・全学科、エンジニア職は理系学部・学科のみ、クリエイティブ職は美大・芸大・デザイン系学部・学科のみ。既卒者・職歴のある方の扱いは記載なし</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">キャリア採用</td>
                <td className="p-3">「四年制大学を卒業もしくは大学院を修了していること」。そのほかの条件は求人ごと。「第二新卒」「未経験」と書かれた求人はなし（35件中0件）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※キーエンス 新卒採用 募集要項・よくある質問、キャリア採用 応募資格・募集一覧（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の募集要項・よくある質問・制度紹介のページを確認しましたが、卒業後の年数や職歴の有無に関する記載はありませんでした（応募者向けのマイページはログインが必要なため確認していません）。
          卒業後に新卒の枠で応募できるかは公式ページだけでは判断できないため、既卒で応募を考える場合は採用担当への確認が必要です。
          他社の例では、日立製作所のように新卒採用で「職歴の有無は問いません」と明記している会社もあります（<Link href="/knowledge/hitachi-dai2-shinsotsu/" className={link}>日立製作所に第二新卒で入れるか</Link>）。
        </p>

        <h2>職務経験を必須条件にしていないキャリア採用の求人（2件）</h2>
        <p>
          キャリア採用の募集一覧（{CHECKED}時点 35件）の必須条件を1件ずつ確認したところ、職務経験を必須にしていない求人は次の2件でした。どちらもS職（サービス・サポート系の職種）です。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">必須・歓迎条件（求人の記載）</th>
                <th className="p-3 text-right rounded-tr-lg">初年度の想定年収</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((j) => (
                <tr key={j.id} className="border-b border-gray-100">
                  <td className="p-3">
                    <a href={JOB(j.id)} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{j.title}</a>
                  </td>
                  <td className="p-3">{j.req}</td>
                  <td className="p-3 text-right whitespace-nowrap">{j.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※キーエンス キャリア採用 募集一覧（{CHECKED}確認）。勤務地はフィールドエンジニアが東京・浦和・大阪、カスタマーサポートが新大阪です。求人は随時更新されるため、最新の内容は公式の募集一覧で確認してください。
        </p>
        <p className="mb-10">
          そのほかの33件は、組込ソフトの「開発経験１年以上」、回路設計の「実務経験 3年以上」など、職種ごとの経験を必須条件にしています。営業職の求人はコンサルティングセールスのみで、法人営業の経験が必須でした。
          初年度の想定年収は35件中26件が1,200万円～2,000万円で、職務経験を必須としない2件はそれより低い水準です。
          年収1,000万円を超える求人を中心にスカウトを受けたい場合は、ハイクラス向けのスカウトサービス（<Link href="/review/doda-x/" className={link}>doda Xの評判</Link>）も選択肢になります。
          メーカーの技術職・サポート職の転職は<Link href="/review/meitec-next/" className={link}>メイテックネクストの評判</Link>、第二新卒の転職全般は<Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link>も参考にしてください。
        </p>

        <h2>中途採用比率と離職率</h2>
        <p className="mb-4">
          厚生労働省「しょくばらぼ」に公表されている正規雇用労働者の中途採用比率は、<strong>前年度13%、2年度前10%、3年度前16%</strong>です（公表日 2026年6月12日・対象年度の記載なし）。
          新卒採用のよくある質問では「直近10年以内に新卒採用で入社された方の比率が約50％」「離職率もここ5年間でみると5%前後で推移しています」と説明されています。
        </p>
        <p className="mb-10">
          正社員の採用のうち中途採用は1〜2割程度で、新卒採用が中心です。日立製作所の中途採用比率（2025年度52%）と比べると、キャリア採用の比重は小さい会社です。
          女性の活躍推進企業データベースでは、正社員の有給休暇取得率は38.8%（2026年3月時点）と公表されています。
        </p>

        <h2>初任給と社員データ（有価証券報告書）</h2>
        <p>
          新卒採用の初任給は、学部卒280,000円、修士了300,000円（博士了を含む）です。いずれも大阪勤務・独身の場合の地域住宅補助3万円を含む金額で（額面28万円前後の手取りの目安は<Link href="/knowledge/tedori-gesshu-23man/" className={link}>手取り23万円の年収</Link>の早見表を参照）、賞与は年4回（3・6・9・12月）、年間休日は129日（2026年度）です。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">期</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.doc} className="border-b border-gray-100">
                  <td className="p-3">{x.ki}<span className="block text-xs text-text-muted">EDINET {x.doc}</span></td>
                  <td className={thc}>{x.n}</td>
                  <td className={thc}>{x.age}</td>
                  <td className={thc}>{x.ten}</td>
                  <td className={thc}>{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※キーエンス 有価証券報告書（提出会社・各期3月20日現在）。平均年間給与は「基準外賃金及び賞与を含んでおります」。{CHECKED}確認。
        </p>
        <p className="mb-10">
          平均年間給与は平均年齢35.0歳の社員全体の値で、第二新卒で入社した直後の給与水準を示すものではありません。中途採用の選考や年収の詳細は<Link href="/company/keyence/" className={link}>キーエンスへの転職ガイド</Link>にまとめています。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/keyence/" className={link}>キーエンスへの転職ガイド</Link></li>
          <li><Link href="/knowledge/hitachi-dai2-shinsotsu/" className={link}>日立製作所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
