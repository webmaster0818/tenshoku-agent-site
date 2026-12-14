import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/dena-dai2-shinsotsu/" },
  title: "DeNAに第二新卒で入れる？新卒採用は「卒業年次、就業経験期間による制約はございません」・キャリア採用67件の必須経験年数【公式採用ページで確認】",
  description:
    "DeNAに第二新卒で入れるかを、公式の新卒採用募集要項・キャリア採用の求人67件・有価証券報告書・ESGデータで確認しました。新卒採用は卒業年次と就業経験の期間を問いません。キャリア採用で経験年数が書かれた34件のうち33件は3年以上です。新卒の標準年収600万円〜のコースも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "DeNAに第二新卒で入れる？新卒・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は卒業年次・就業経験の期間を問いません。キャリア採用67件の必須経験年数と、有価証券報告書の社員データを掲載しています。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const pdf = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;

// キャリア採用（HERP）67件の必須スキル欄に書かれた最低の経験年数（2026年12月14日 全件取得・当サイト集計）
const YEARS = [
  { k: "2年以上（目安）", n: 1, note: "HRTech領域 AIアプリケーション開発エンジニア（Webアプリケーション開発経験）" },
  { k: "3年以上", n: 19, note: "データエンジニアなど" },
  { k: "5年以上", n: 14, note: "うち1件は10年以上も併記" },
  { k: "年数の記載なし", n: 33, note: "キャリア登録2件・オープンポジション1件を含む" },
];

// 有価証券報告書（提出会社）
const YUHO = [
  { ki: "第26期（2024年3月31日現在）", doc: "S100TQ8O", n: "1,397名", age: "37.6歳", ten: "5年7か月", pay: "8,540千円" },
  { ki: "第27期（2025年3月31日現在）", doc: "S100VZE0", n: "1,448名", age: "37.9歳", ten: "6年4か月", pay: "8,829千円" },
  { ki: "第28期（2026年3月31日現在）", doc: "S100YLDV", n: "1,400名", age: "38.6歳", ten: "7年1か月", pay: "11,179千円" },
];

// ESGデータ（DeNA単体・期末日時点）
const ESG = [
  { y: "2023年3月期", mid: "77.2%", mgr: "81.0%", grad: "75人" },
  { y: "2024年3月期", mid: "76.6%", mgr: "84.2%", grad: "88人" },
  { y: "2025年3月期", mid: "73.3%", mgr: "84.2%", grad: "88人" },
  { y: "2026年3月期", mid: "68.0%", mgr: "77.5%", grad: "50人" },
];

const faqData = [
  {
    q: "DeNAは第二新卒でも新卒採用に応募できますか？",
    a: "応募できます。新卒採用の応募資格は「2027年4月入社可能な方（学歴不問）」「2028年4月入社可能な方（学歴不問）」で、「卒業年次、就業経験期間による制約はございません」と明記されています（2026年12月14日確認）。2028年4月入社の早期選考も「既卒・新卒問わず、エントリーいただけます」とされています。",
  },
  {
    q: "DeNAに第二新卒向けの採用枠はありますか？",
    a: "「第二新卒採用」という専用の区分はありません。キャリア採用の求人67件（2026年12月14日時点）を全件確認したところ、「第二新卒」「ポテンシャル」「経験不問」と書かれた求人は0件でした。社会人経験が浅い方の入口は、卒業年次を問わない新卒採用が中心になります。",
  },
  {
    q: "DeNAのキャリア採用は経験何年から応募できますか？",
    a: "求人67件のうち、必須スキル欄に経験年数が書かれているのは34件で、3年以上が33件（うち5年以上14件）、2年以上（目安）が1件でした（当サイト集計）。年数の記載がない33件にはキャリア登録2件と、職種を決めずに応募できる「ライブコミュニティ事業 オープンポジション」1件が含まれます。",
  },
  {
    q: "DeNAの新卒の給与はいくらですか？",
    a: "2027年4月入社以降の募集要項では、AIジェネラリストコース（エンジニア職・ビジネス職・クリエイティブ職）が標準年収6,000,000円～・月給465,000円～、AIスペシャリストコースが標準年収7,000,000円～・月給540,000円～です。月給には45時間相当分の時間外手当（職務給）が含まれ、超えた分は別途支給です。エンジニア職などは選考を通じて金額が決まります。",
  },
  {
    q: "DeNAの平均年収はいくらですか？",
    a: "第28期 有価証券報告書（2026年3月31日現在）の提出会社の平均年間給与は11,179千円（1,400名・平均38.6歳）で、前期の8,829千円から26.6%増えています。報告書の注記では、事業成果に大きく寄与した従業員への特別報奨金の支給実績が増加の要因に含まれると説明されています。",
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
  { label: "DeNA 新卒採用サイト（応募資格・早期選考）", url: "https://student.dena.com/recruit/" },
  { label: "DeNA 新卒採用 AIジェネラリストコース 募集要項", url: "https://student.dena.com/aigeneralist/description/" },
  { label: "DeNA 新卒採用 AIスペシャリストコース 募集要項", url: "https://student.dena.com/aispecialist/description/" },
  { label: "DeNA キャリア採用 募集職種一覧（HERP）", url: "https://herp.careers/v1/denacareer" },
  { label: "DeNA 採用サイト 職種紹介", url: "https://dena.com/jp/recruit/occupation/" },
  { label: "DeNA 採用サイト キャリアを築く制度", url: "https://dena.com/jp/recruit/career-system/" },
  { label: "DeNA サステナビリティ ESGデータ", url: "https://csr.dena.com/jp/esgdata/" },
  { label: "DeNA サステナビリティ 人材育成", url: "https://csr.dena.com/jp/employees/training/" },
  { label: "DeNA 第28期 有価証券報告書（EDINET・S100YLDV）", url: pdf("S100YLDV") },
  { label: "DeNA 第27期 有価証券報告書（EDINET・S100VZE0）", url: pdf("S100VZE0") },
  { label: "DeNA 第26期 有価証券報告書（EDINET・S100TQ8O）", url: pdf("S100TQ8O") },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "DeNAに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            DeNAに第二新卒で入れる？新卒採用は「卒業年次、就業経験期間による制約はございません」・キャリア採用67件の必須経験年数【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募可", l: "既卒・就業経験ありの新卒採用（卒業年次の制約なし）" },
              { v: "0件", l: "「第二新卒」「経験不問」と書かれたキャリア採用求人（67件中）" },
              { v: "33件", l: "必須経験3年以上のキャリア採用求人（年数の記載がある34件中）" },
              { v: "600万円〜", l: "新卒 AIジェネラリストコースの標準年収" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            DeNAに社会人経験の浅い方が応募する主な入口は<strong>新卒採用</strong>です。応募資格は入社可能時期と学歴不問のみで、「卒業年次、就業経験期間による制約はございません」と明記されています。
            一方、<strong>キャリア採用</strong>の求人67件には「第二新卒」「経験不問」と書かれたものがなく、経験年数が書かれた34件のうち33件が3年以上を必須としています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、DeNAの新卒採用サイト・募集要項、キャリア採用の求人67件、ESGデータ、有価証券報告書で確認した内容です。選考の体験談や口コミは掲載していません。
          </p>
        </div>

        <h2>社会人経験の有無で選べる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left">対象</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒採用（2027年4月・2028年4月入社）</td>
                <td className="p-3">入社可能時期を満たす方（学歴不問・卒業年次と就業経験の期間を問わない）</td>
                <td className="p-3">「※卒業年次、就業経験期間による制約はございません」。2028年4月入社の早期選考は「既卒・新卒問わず、エントリーいただけます」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒 AIスペシャリストコース</td>
                <td className="p-3">AIの専門性・応用力のある方</td>
                <td className="p-3">「就業・起業経験や年齢、いつ卒業したかは問いません」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">キャリア採用</td>
                <td className="p-3">求人ごとの必須スキルを満たす方</td>
                <td className="p-3">求人67件（{CHECKED}時点）。第二新卒・ポテンシャル採用の専用区分は記載なし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          採用サイトのメニューでは、新卒採用に「寄り道者も歓迎」と添えられています。エンジニア職・ビジネス職は「2027年度早期選考で不合格になった場合でも再チャレンジが可能です」とされています。
          新卒採用で入社した場合、雇入れ直後の業務は「ヒューマンリソース本部（研修）における業務全般」と募集要項に書かれています。配属の決め方は新卒採用サイトでは確認できませんでした。
          第二新卒の転職先の企業規模（雇用動向調査）は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
        </p>

        <h2>新卒採用のコースと給与（2027年4月入社以降）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">コース</th>
                <th className={thc}>標準年収</th>
                <th className={thc}>月給</th>
                <th className="p-3 text-right rounded-tr-lg">うち職務給</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">AIジェネラリストコース（エンジニア職・ビジネス職・クリエイティブ職）</td>
                <td className={thc}>6,000,000円～</td>
                <td className={thc}>465,000円〜</td>
                <td className={thc}>139,500円～</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">AIスペシャリストコース（AIスペシャリスト職）</td>
                <td className={thc}>7,000,000円～</td>
                <td className={thc}>540,000円〜</td>
                <td className={thc}>162,000円～</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※DeNA 新卒採用 各コースの募集要項（{CHECKED}確認）。職務給は時間外労働の有無にかかわらず支払われる45時間相当分の時間外手当で、45時間を超えた分は別途支給されます。AIスペシャリストコースの基本給にはライフプラン手当55,000円～が含まれます。エンジニア職とAIスペシャリストコースは「年俸は一律ではなく選考を通して金額を決定」とされています。
        </p>
        <p className="mb-10">
          第28期 有価証券報告書には、2027年度以降に入社する新卒を対象に「AIジェネラリスト」コースを新たに定義し、報酬体系を引き上げる方針が書かれています。
          新卒の枠組みで応募する場合の給与はこのコースの基準になり、前職の年収が基準になるわけではありません。月給46.5万円の手取りの目安は<Link href="/knowledge/gesshu-46man-tedori/" className={link}>月収46万円の手取り</Link>で確認できます。
        </p>

        <h2>キャリア採用67件の必須経験年数</h2>
        <p>
          キャリア採用の求人は採用管理サービス（HERP）の一覧に掲載されています。{CHECKED}時点の67件（キャリア登録2件を含む）の求人ページをすべて開き、必須スキル欄に書かれた最低の経験年数を当サイトで数えました。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須スキル欄の経験年数</th>
                <th className={thc}>件数</th>
                <th className="p-3 text-left rounded-tr-lg">備考</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((y) => (
                <tr key={y.k} className="border-b border-gray-100">
                  <td className="p-3">{y.k}</td>
                  <td className={thc}>{y.n}件</td>
                  <td className="p-3">{y.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※DeNA キャリア採用 募集職種一覧（HERP・{CHECKED}確認・当サイト集計）。1件に複数の年数が書かれている場合は最も短い年数で数えています。求人は随時入れ替わります。
        </p>
        <p className="mb-4">
          「第二新卒」「ポテンシャル」「経験不問」と書かれた求人は0件でした。「未経験」が応募条件として出てくる3件（ゲーム業界未経験可のクライアントエンジニアなど）も、別にエンタメ業界やWebサービスでの開発実務経験5年以上などを必須としています。
          年数の記載がない求人の多くも「商用ゲームタイトルでの複数リリース経験」「M&Aの実務経験」など特定の実務経験を条件にしています。
        </p>
        <p className="mb-10">
          例外は「【ライブコミュニティ事業】オープンポジション」で、必須スキル欄は「職種や役割にこだわらず、ミッション・ビジョンに共感した会社で働きたい方向けのオープンポジションです」と書かれ、選考の中で経験や志向に合わせてポジションを提案するとされています。
          給与は67件中62件が月給294,167円〜1,250,000円で、「DeNAは全募集要項で同じ給与レンジとしていますが、給与は選考を通じて決定いたします」と注記されています。
          ITエンジニアとして経験を積んでから応募する場合は<Link href="/type/it-engineer/" className={link}>ITエンジニア向けの転職エージェント</Link>も参考にしてください。
        </p>

        <h2>新卒採用人数と中途採用者の比率（ESGデータ）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>新卒採用総数</th>
                <th className={thc}>中途採用者比率（従業員全体）</th>
                <th className="p-3 text-right rounded-tr-lg">中途採用者比率（管理職）</th>
              </tr>
            </thead>
            <tbody>
              {ESG.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.grad}</td>
                  <td className={thc}>{x.mid}</td>
                  <td className={thc}>{x.mgr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※DeNA ESGデータ（DeNA単体・期末日時点・{CHECKED}確認）。中途採用者比率は、在籍する従業員のうち中途採用で入社した人の割合で、その年度の採用に占める中途採用の割合（法律に基づく公表値）とは定義が異なります。新卒採用総数は2023年3月期・2025年3月期の値が2026年9月に修正されています。
        </p>
        <p className="mb-10">
          従業員の7割前後が中途入社で、新卒採用は年50〜88人です。有価証券報告書の人材の指標では、入社1年後の評価で期待を満たすか上回った割合（採用クオリティ度）が、2025年度は中途92%・新卒98%と報告されています。
          社内では、本人と異動先の事業部長の意思が合えば部署を移れる「シェイクハンズ制度」や、他部署の業務を兼務できる「クロスジョブ制度」が公式採用サイトで紹介されています。
        </p>

        <h2>社員データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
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
          ※DeNA 有価証券報告書（提出会社）。第28期の平均年間給与は前期比26.6%増です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          第28期の増加について、有価証券報告書は「2025年３月期におけるゲーム等の事業成果を背景とした増収を受け、当該成果に大きく寄与した従業員へ特別報奨金を支給いたしました」と説明しています。一時的な支給を含むため、毎年同じ水準になるとは限りません。
          平均年間給与は平均年齢38.6歳の社員全体の値で、第二新卒で入社した直後の給与を示すものではありません。中途採用の選考や事業の概要は<Link href="/company/dena/" className={link}>DeNAへの転職ガイド</Link>にまとめています。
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
          <li><Link href="/company/dena/" className={link}>DeNAへの転職ガイド</Link></li>
          <li><Link href="/company/gree/" className={link}>グリーへの転職（グループ6社の公開求人）</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
