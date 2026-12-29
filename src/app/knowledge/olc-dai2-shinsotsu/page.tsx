import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/olc-dai2-shinsotsu/" },
  title: "オリエンタルランドに第二新卒で入れる？新卒採用は2024年4月以降に卒業した既卒者も就業経験ありで応募可・スーパーバイザーのキャリア採用は社会人経験2年以上【公式募集要項で確認】",
  description:
    "オリエンタルランドに第二新卒で入れるかを、2027年4月入社の新卒採用募集要項、採用応募システムのキャリア採用募集要項、有価証券報告書で確認しました。既卒者の応募条件、職種別の採用予定数、初任給、キャリア採用で求める社会人経験年数、平均年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "オリエンタルランドに第二新卒で入れる？既卒者の応募条件を公式募集要項で確認",
    description: "新卒採用は2024年4月1日以降に卒業した既卒者も対象で、就業経験があっても応募できます。キャリア採用のスーパーバイザーは社会人経験2年以上が条件です。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

const NEWGRAD = "https://www.recruit.olc.co.jp/recruitinfo/";
const EVENT = "https://www.recruit.olc.co.jp/event/";
const SV = "https://olc-career.snar.jp/jobboard/detail.aspx?id=GVR-BQcrW68";
const SNAR = "https://olc-career.snar.jp/jobboard/detail.aspx?id=";

// 2027年4月入社 新卒採用 募集要項（オリエンタルランド新卒採用サイト）
const ROLES = [
  { role: "総合職", num: "約40名", pay: "月給 292,000円（大卒・大学院卒）", target: "全学部全学科" },
  { role: "テーマパークマネジメント職（スーパーバイザー）", num: "約10名", pay: "月給 292,000円（大卒・大学院卒）", target: "全学部全学科" },
  { role: "テーマパークマネジメント職（ステージマネージャー）", num: "約20名", pay: "月給 292,000円（大卒・大学院卒）", target: "全学部全学科" },
  { role: "専門職（技術）", num: "約15名", pay: "月給 292,000円（大卒・大学院卒・高専専攻科）", target: "機械系、電気・電子・情報系、建築系、土木・造園系、美術系" },
  { role: "専門職（IT）", num: "若干名", pay: "月給 292,000円（大卒・大学院卒）", target: "全学部全学科" },
  { role: "専門職（調理）", num: "若干名", pay: "月給 271,000円", target: "調理専門学校の卒業（見込み）者で調理師免許を取得済みまたは取得予定の方" },
];

// 採用応募システムで閲覧できたキャリア採用の募集要項（応募資格の必須要件）
const CAREER = [
  { years: "社会人経験2年以上", jobs: "テーマパークマネジメント職（スーパーバイザー）", note: "2026年4月1日時点で2年0か月以上。応募期間は2026年9月28日14:00まで（入社 2027年4月1日予定・25名程度）", ids: ["GVR-BQcrW68"] },
  { years: "社会人経験2年以上＋免許", jobs: "エンターテイメントメイク・エンターテイメントウィッグ", note: "美容師免許または理容師免許と実務経験が必要。一次選考の提出期限は12月18日10:00と記載", ids: ["RVNYDyEqJ0Y"] },
  { years: "3年以上", jobs: "エンターテイメントエンジニア、プロジェクトマネジメント（アプリケーション領域／クラウドプラットフォーム・共通アーキテクチャ）、照明品質監理者、音響映像品質監理者、アトラクション技術（照明エンジニア）、空間デザイナー、機械／電気技術者（クルーズ事業）", note: "社会人経験3年以上、または該当分野の実務経験3年以上", ids: ["7h4JkRCxP_I", "9X7KBaxgFdE", "WfbiSrWM2TY", "MTs4IRIKcoA", "We1cC5GTgAQ", "Ozft2r5dfmg", "UFyrfNCZkO8", "uZik1SYoYMs"] },
  { years: "5年以上", jobs: "イベントデコレーションデザイナー、アトラクション技術（機械系エンジニア）、キャラクターアーティスト・商品デザイナー", note: "該当分野の実務経験5年以上", ids: ["0k_p8JJ2X7E", "MWl0FEiiOHs", "Gw5FAARyL6I"] },
  { years: "15年以上", jobs: "調理", note: "仏・伊・和・中いずれかのジャンルでの調理実務経験", ids: ["WZFQVIQpBSA"] },
  { years: "年数の定めなし", jobs: "アトラクション技術（制御システム）", note: "制御工学の専門知識、PLCラダーまたはC言語の理解、普通自動車第一種運転免許", ids: ["VOJ_VFJmxFs"] },
];

// 有価証券報告書（提出会社）
const YUHO = [
  { k: "第66期（2026年3月31日現在）", emp: 6528, temp: 14263, age: 39.8, tenure: 10.1, salary: 6051217 },
  { k: "第65期（2025年3月31日現在）", emp: 6068, temp: 14318, age: 40.1, tenure: 10.3, salary: 6007766 },
];

const faq = [
  {
    q: "オリエンタルランドの新卒採用に第二新卒は応募できますか？",
    a: "2027年4月入社の新卒採用では、「既卒者で2024年4月1日以降に、大学、大学院を卒業/修了された方も対象です（就業経験がある方も応募いただけます）」と記載されています。2024年4月1日以降に卒業した方であれば、社会人経験があっても応募できます。文言上、2024年3月に卒業した方は対象に含まれません。2027年4月入社の募集はすべて締め切られています（2026年12月14日確認）。",
  },
  {
    q: "在職中でもオリエンタルランドの新卒採用に応募できますか？",
    a: "新卒採用の募集要項には「就業経験がある方も応募いただけます」とあり、応募時点で他社に在籍していることを応募の条件から外す記載はありません。ただし、在職中の応募について明記した記載もないため、詳細は新卒採用マイページの案内でご確認ください。",
  },
  {
    q: "2028年4月入社の新卒採用でも既卒者は応募できますか？",
    a: "2026年12月14日時点で、2028年4月入社の募集要項は公開されていません。新卒採用サイトでは、2028卒以降のイベントやインターンシップをマイページ登録者に案内するとしています。既卒者の卒業時期の条件が2027年4月入社と同じになるかは、公式に記載がありません。",
  },
  {
    q: "社会人経験が浅くても応募できるキャリア採用はありますか？",
    a: "採用応募システムで閲覧できたキャリア採用の募集要項15件のうち、必須要件が最も短いのは社会人経験2年以上です。テーマパークマネジメント職（スーパーバイザー）は「2026年4月1日時点で2年0か月以上の社会人経験」が条件で、歓迎要件の経験が無い方の応募も受け付けると記載されています。この募集の応募期間は2026年9月28日14:00までで、受付を終えています。",
  },
  {
    q: "キャスト（準社員）から社員になる制度はありますか？",
    a: "有価証券報告書（第65期・第66期）には、テーマパークオペレーション社員と準社員の育成やキャリア支援の記載はありますが、準社員から社員への登用制度についての記載はありません。キャスト採用サイトの記載は当サイトでは確認できていないため、公式のキャスト採用情報でご確認ください。",
  },
  {
    q: "オリエンタルランドの平均年収はいくらですか？",
    a: `有価証券報告書（第66期・2026年3月31日現在）では、提出会社の平均年間給与は${n(YUHO[0].salary)}円です（従業員${n(YUHO[0].emp)}人・平均年齢${YUHO[0].age}歳・平均勤続年数${YUHO[0].tenure}年）。前期（第65期）は${n(YUHO[1].salary)}円でした。臨時雇用者は外数で、この平均には含まれません。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "オリエンタルランド 新卒採用 採用情報（2027年4月入社 募集要項）", url: NEWGRAD },
  { label: "オリエンタルランド 新卒採用 イベント情報", url: EVENT },
  { label: "オリエンタルランド キャリア採用 テーマパークマネジメント職（スーパーバイザー）募集要項（採用応募システム）", url: SV },
  { label: "オリエンタルランド キャリア採用 専門職（キャラクターアーティスト・商品デザイナー）募集要項（採用応募システム）", url: `${SNAR}Gw5FAARyL6I` },
  { label: "オリエンタルランド キャリア採用 エンターテイメントメイク・エンターテイメントウィッグ 募集要項（採用応募システム）", url: `${SNAR}RVNYDyEqJ0Y` },
  { label: "オリエンタルランド 第66期 有価証券報告書（EDINET・2026年6月25日提出）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YCJX.pdf" },
  { label: "オリエンタルランド 第65期 有価証券報告書（EDINET・2025年6月26日提出）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VY55.pdf" },
  { label: "厚生労働省 職場情報総合サイト「しょくばらぼ」", url: "https://shokuba.mhlw.go.jp/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "オリエンタルランドに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            オリエンタルランドに第二新卒で入れる？新卒採用は2024年4月以降に卒業した既卒者も就業経験ありで応募可・スーパーバイザーのキャリア採用は社会人経験2年以上【公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2024年4月1日以降", l: "新卒採用（2027年4月入社）の対象になる既卒者の卒業時期" },
              { v: "就業経験あり可", l: "新卒採用の応募資格に明記（全6職種）" },
              { v: "2年以上", l: "スーパーバイザーのキャリア採用で求める社会人経験" },
              { v: `${n(YUHO[0].salary)}円`, l: "提出会社の平均年間給与（有価証券報告書 第66期）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            オリエンタルランドの2027年4月入社の新卒採用は、<strong>2024年4月1日以降に大学・大学院を卒業した既卒者</strong>も対象で、募集要項に<strong>「就業経験がある方も応募いただけます」</strong>と記載されています。社会人経験のある第二新卒の方も、新卒採用の枠で応募できます。
            キャリア採用では、テーマパークマネジメント職（スーパーバイザー）が<strong>社会人経験2年以上</strong>を条件にしており、第二新卒の方が応募できる経験年数です。ただし、2027年4月入社の新卒採用とスーパーバイザーのキャリア採用は、{CHECKED}時点でいずれも受付を終えています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            新卒採用サイト・採用応募システム・有価証券報告書は、いずれも{CHECKED}に当サイトで確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>2027年4月入社 新卒採用の職種と応募資格</h2>
        <p className="mb-4">
          6職種とも、応募資格は「原則として2026年4月から2027年3月までに卒業/修了見込みの方、および既卒者で2024年4月1日以降に卒業/修了された方も対象です（就業経験がある方も応募いただけます）」という同じ書き方です。専門職（調理）は、大学・大学院ではなく調理専門学校の卒業（見込み）者が対象です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">対象学部・学校</th>
                <th className="p-3 text-left">初任給</th>
                <th className="p-3 text-left rounded-tr-lg">採用予定数</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((x) => (
                <tr key={x.role} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.role}</td>
                  <td className="p-3 text-text-secondary">{x.target}</td>
                  <td className="p-3">{x.pay}</td>
                  <td className="p-3 whitespace-nowrap">{x.num}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※オリエンタルランド 新卒採用「採用情報」（{CHECKED}確認）。採用予定数には「変更となる可能性があります」と注記されています。各職種とも「こちらの募集は締め切りました」と表示されていました。</p>
        <p className="mb-10">
          卒業時期の条件は「2024年4月1日以降」と書かれているため、2025年3月卒・2026年3月卒の方は対象になり、2024年3月卒の方は文言上は対象に含まれません。入社時期は2027年4月1日で、年間休日は123日、勤務はシフト制・土日祝日勤務ありと記載されています。
          2028年4月入社の募集要項は{CHECKED}時点では公開されていません。新卒採用サイトのイベント情報では、2028卒以降のイベントやインターンシップを、新卒採用マイページの登録者に案内するとしています。
        </p>

        <h2>キャリア採用で求められる社会人経験の年数</h2>
        <p className="mb-4">
          オリエンタルランドのキャリア採用（経験者採用）は、採用応募システムで職種ごとに募集要項を公開しています。当サイトが{CHECKED}に閲覧できた募集要項15件について、応募資格の必須要件を経験年数別に整理しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須の経験年数</th>
                <th className="p-3 text-left">職種</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-left rounded-tr-lg">必須要件の内容</th>
              </tr>
            </thead>
            <tbody>
              {CAREER.map((x) => (
                <tr key={x.years} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.years}</td>
                  <td className="p-3 text-text-secondary">{x.jobs}</td>
                  <td className="p-3 text-right">{x.ids.length}件</td>
                  <td className="p-3 text-text-secondary">{x.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※オリエンタルランド 採用応募システムの各募集要項（{CHECKED}確認）。件数は当サイトが数えた値です。採用応募システムでは受付を終えた募集要項も閲覧できる場合があるため、現在募集中の職種は公式サイトの経験者採用ページでご確認ください。</p>
        <p className="mb-10">
          15件のうち12件は、3年以上の社会人経験または実務経験を必須としています。社会人経験2年以上で応募できる職種は、テーマパークマネジメント職（スーパーバイザー）と、美容師・理容師免許が必要なエンターテイメントメイク・エンターテイメントウィッグの2つでした。
          スーパーバイザーのキャリア採用は、東京ディズニーリゾート内各施設の時間帯責任者として、パーク運営とキャストの指導・育成を担う職種です。採用人数は25名程度、給与は月給30万2,000円以上（スーパーバイザー候補時）で、入社後1年前後でスーパーバイザーに昇格する予定と記載されています。募集要項には「上記ご経験をお持ちでない方からのご応募もお待ちしております」とあり、歓迎要件のリーダー経験などが無い方の応募も受け付けています。
          経験者採用の職種と年収の全体像は<Link href="/company/oriental-land/" className={link}>オリエンタルランドへの転職ガイド</Link>にまとめています。
        </p>

        <h2>中途採用比率と平均年収</h2>
        <p className="mb-4">
          厚生労働省の職場情報総合サイト「しょくばらぼ」のオリエンタルランドのページ（最終更新日 2026年8月27日）には、正規雇用労働者の中途採用比率の掲載はありません。公式サイトでの公表値は、当サイトでは{CHECKED}時点で確認できていません。
          有価証券報告書には「社員においては新卒採用だけでなく経験者採用を行うことで、多様な人材が活躍できる環境づくりに努めております」と記載されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業年度</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">臨時雇用者（外数・平均）</th>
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
                  <td className="p-3 text-right whitespace-nowrap">{n(x.temp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※オリエンタルランド 有価証券報告書 第66期・第65期「提出会社の状況」。平均年間給与は税込支払給与額で、基準外賃金及び賞与を含みます。臨時雇用者数は総労働時間を社員換算した当事業年度の平均で、従業員数の外数です。</p>
        <p className="mb-10">
          提出会社の従業員数は1年で{n(YUHO[0].emp - YUHO[1].emp)}人増え、平均年間給与は{n(YUHO[1].salary)}円から{n(YUHO[0].salary)}円になりました（増減は当サイト計算）。平均年間給与は社員の平均で、準社員などの臨時雇用者は含まれません。
          新卒採用の初任給（大卒・大学院卒 月給292,000円）と、スーパーバイザーのキャリア採用の給与（月給30万2,000円以上）は、いずれも各募集要項の記載です。第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/oriental-land/" className={link}>オリエンタルランドへの転職ガイド</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/ana-dai2-shinsotsu/" className={link}>ANAに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/jal-dai2-shinsotsu/" className={link}>JALに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/starbucks-dai2-shinsotsu/" className={link}>スターバックスに第二新卒で入れるか</Link></li>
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
