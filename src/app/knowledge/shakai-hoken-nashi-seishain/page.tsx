import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shakai-hoken-nashi-seishain/" },
  title: "社会保険なしの正社員は違法？法人なら従業員1人でも加入義務・個人事業所は5人未満などで対象外【健康保険法・厚生年金保険法で確認】",
  description:
    "社会保険（健康保険・厚生年金）に入れない正社員は違法かを、法律の条文と日本年金機構・厚生労働省の公式情報で確認しました。加入義務がある会社とない会社の違い、2026年10月の改正、未加入の会社を調べる方法と相談先を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "社会保険なしの正社員は違法？加入義務がある会社・ない会社を法律と公式情報で確認",
    description: "法人は従業員1人でも加入義務があります。個人事業所の例外、未加入の会社の調べ方と相談先を掲載しています。",
  },
};

const CHECKED = "2026年12月10日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 令和6年就業形態の多様化に関する総合実態調査 個人調査 第24-1表（男女計・令和6年10月1日現在）
const COVER = [
  { k: "正社員", koyo: 95.3, kenpo: 94.9, nenkin: 94.1 },
  { k: "正社員以外の労働者", koyo: 73.2, kenpo: 64.4, nenkin: 59.0 },
  { k: "全労働者", koyo: 86.1, kenpo: 82.3, nenkin: 79.6 },
];

// 日本年金機構 令和7年度業務実績報告書（加入指導による適用）
const GUIDE = [
  { y: "令和4年度", office: 96120, people: 182623 },
  { y: "令和5年度", office: 94548, people: 150165 },
  { y: "令和6年度", office: 83270, people: 145604 },
  { y: "令和7年度", office: 77222, people: 127111 },
];

const faq = [
  {
    q: "社会保険なしの正社員は違法ですか？",
    a: "勤め先が株式会社などの法人であれば、従業員が1人でも健康保険・厚生年金保険の適用事業所になり、正社員を加入させないことは法律違反です（健康保険法3条3項・厚生年金保険法6条1項）。一方、常時5人未満の個人事業所や、法定17業種以外の個人事業所は適用事業所ではないため、正社員でも社会保険に入らないことがあります。",
  },
  {
    q: "加入の届出をしない会社に罰則はありますか？",
    a: "あります。事業主が正当な理由なく資格取得の届出をしない、または虚偽の届出をした場合、健康保険法208条・厚生年金保険法102条で「六月以下の拘禁刑又は五十万円以下の罰金」と定められています。雇用保険の届出違反は雇用保険法83条で「六月以下の拘禁刑又は三十万円以下の罰金」です。",
  },
  {
    q: "勤め先が社会保険に加入しているか調べる方法はありますか？",
    a: "日本年金機構の「厚生年金保険・健康保険 適用事業所検索システム」で、事業所名・所在地・法人番号から検索できます。現存する事業所のほか、全喪（すべての被保険者が資格を失った）事業所も検索できます（2026年12月10日確認・データ更新日 2026年12月2日）。",
  },
  {
    q: "会社が加入手続きをしてくれない場合、自分でできることはありますか？",
    a: "厚生年金保険法31条により、被保険者（またはそうであった人）は「いつでも」資格の確認を請求できます。雇用保険も同様で、厚生労働省のQ&Aでは、事業所の所在地を管轄するハローワークに本人確認書類を持参して手続きするよう案内しています。雇用契約書や給与明細書など、雇われている事実が分かる書類があれば持参してください。",
  },
  {
    q: "社会保険なしの会社で働く場合、保険はどうなりますか？",
    a: "厚生労働省は「従業員が常時５人未満の個人事業所や法定17業種以外の個人事業所は、社会保険の対象外のため、従業員は国民健康保険や国民年金に加入します」と説明しています。保険料は自分で納めることになり、厚生年金の上乗せ部分はありません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "e-Gov法令検索 健康保険法（3条・48条・208条）", url: "https://laws.e-gov.go.jp/law/211AC0000000070" },
  { label: "e-Gov法令検索 厚生年金保険法（6条・9条・27条・31条・102条）", url: "https://laws.e-gov.go.jp/law/329AC0000000115" },
  { label: "e-Gov法令検索 雇用保険法（5条〜8条・83条）", url: "https://laws.e-gov.go.jp/law/349AC0000000116" },
  { label: "日本年金機構「適用事業所と被保険者」", url: "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html" },
  { label: "日本年金機構「短時間労働者に対する健康保険・厚生年金保険の適用の拡大」", url: "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/tanjikan.html" },
  { label: "日本年金機構「適用促進に向けた取り組み」", url: "https://www.nenkin.go.jp/service/kounen/info/torikumi/20150120.html" },
  { label: "日本年金機構 厚生年金保険・健康保険 適用事業所検索システム", url: "https://www2.nenkin.go.jp/do/search_section/" },
  { label: "厚生労働省「個人事業所で働く方への社会保険の適用について」", url: "https://www.mhlw.go.jp/tekiyoukakudai/seido/kojinjigyosyo/" },
  { label: "厚生労働省「パート・アルバイトの方への社会保険の適用について」", url: "https://www.mhlw.go.jp/tekiyoukakudai/seido/tanjikan/" },
  { label: "厚生労働省「雇用保険制度 Q＆A～事業主の皆様へ」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000140565.html" },
  { label: "厚生労働省 社会保障審議会年金事業管理部会 資料（令和7年度業務実績報告書）", url: "https://www.mhlw.go.jp/content/12508000/001726791.pdf" },
  { label: "厚生労働省 令和6年就業形態の多様化に関する総合実態調査 個人調査 第24-1表（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040442216&fileKind=4" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "社会保険なしの正社員は違法か" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            社会保険なしの正社員は違法？法人なら従業員1人でも加入義務・個人事業所は5人未満などで対象外【健康保険法・厚生年金保険法で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1人から", l: "法人の事業所が適用事業所になる従業員数" },
              { v: "5人以上", l: "個人事業所が適用事業所になる条件（法定17業種）" },
              { v: "94.9%", l: "健康保険が適用されている正社員の割合（令和6年調査）" },
              { v: `約${(GUIDE[3].office / 10000).toFixed(1)}万`, l: "加入指導で適用になった事業所（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            勤め先が<strong>株式会社などの法人であれば、従業員が1人でも健康保険・厚生年金保険に加入する義務</strong>があり、正社員を社会保険に入れないことは違法です。届出をしない事業主には6か月以下の拘禁刑または50万円以下の罰金が定められています。
            ただし、<strong>常時5人未満の個人事業所</strong>や、法定17業種以外（農林漁業・一部のサービス業など）の個人事業所は加入義務がなく、この場合は正社員でも国民健康保険・国民年金に加入することになります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            法律の条文はe-Gov法令検索の現行版、日本年金機構・厚生労働省のページと統計は、いずれも{CHECKED}に確認しました。
          </p>
        </div>

        <h2>加入義務がある会社・ない会社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">勤め先</th>
                <th className="p-3 text-left">健康保険・厚生年金</th>
                <th className="p-3 text-left rounded-tr-lg">根拠</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">株式会社・合同会社などの法人（事業主のみの場合を含む）</td>
                <td className="p-3 font-bold text-navy">加入義務あり（従業員1人から）</td>
                <td className="p-3 text-text-secondary">健康保険法3条3項2号「国、地方公共団体又は法人の事業所であって、常時従業員を使用するもの」。厚生年金保険法6条1項2号も同じ</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">個人事業所（法定17業種）で常時5人以上</td>
                <td className="p-3 font-bold text-navy">加入義務あり</td>
                <td className="p-3 text-text-secondary">同3条3項1号。令和4年10月からは法律・会計の士業の個人事業所も対象</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">個人事業所で常時5人未満</td>
                <td className="p-3">加入義務なし（任意で加入可）</td>
                <td className="p-3 text-text-secondary">従業員は国民健康保険・国民年金に加入</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">法定17業種以外の個人事業所（農林漁業・一部のサービス業など）</td>
                <td className="p-3">加入義務なし（2029年10月から変更あり）</td>
                <td className="p-3 text-text-secondary">2029年10月からは業種に関わらず常時5人以上で対象。ただし既にある事業所は経過措置で当分の間適用しない</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※健康保険法・厚生年金保険法（e-Gov法令検索 現行版）、日本年金機構「適用事業所と被保険者」、厚生労働省「個人事業所で働く方への社会保険の適用について」、社会保障審議会医療保険部会 資料（2025年6月19日）（{CHECKED}確認）。</p>
        <p className="mb-10">
          日本年金機構は、使用関係は「雇用契約書の有無などとは関係なく」判断され、「試用期間中でも報酬が支払われる場合は、使用関係が認められる」と説明しています。「試用期間が終わるまで社会保険なし」という扱いも、適用事業所であれば認められません。
          適用事業所の事業主は、従業員を雇ってから5日以内に「被保険者資格取得届」を提出する必要があります。また、厚生年金保険法9条により、適用事業所で使用される70歳未満の人は厚生年金保険の被保険者になります。
        </p>

        <h2>雇用保険は「週20時間以上・31日以上」で加入</h2>
        <p className="mb-4">
          雇用保険は、健康保険・厚生年金とは別の制度です。雇用保険法5条で「労働者が雇用される事業を適用事業とする」とされ、厚生労働省のQ&Aでも「労働者を１人でも雇えば、原則として労働保険（雇用保険、労災保険）が適用される」と説明しています（個人経営の農林水産業で常時5人未満の場合は任意適用）。
        </p>
        <ul className="mb-4">
          <li>1週間の所定労働時間が20時間以上であること</li>
          <li>31日以上の雇用見込みがあること</li>
        </ul>
        <p className="mb-10">
          この2つを満たせば、正社員・パートなどの雇用形態や、本人・事業主の加入希望の有無にかかわらず加入が必要です。法律の改正により、2028年10月1日からは週の所定労働時間の基準が10時間以上に変わります（e-Gov法令検索の未施行版で確認）。
          社会保険に加入していない個人事業所で働く場合でも、雇用保険には加入する必要がある点に注意してください。
        </p>

        <h2>届出をしない会社への罰則と、実際の加入指導</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">保険</th>
                <th className="p-3 text-left">届出義務</th>
                <th className="p-3 text-left rounded-tr-lg">届出をしない・虚偽の届出をした場合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">健康保険</td><td className="p-3">健康保険法48条</td><td className="p-3">同208条「六月以下の拘禁刑又は五十万円以下の罰金」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">厚生年金保険</td><td className="p-3">厚生年金保険法27条</td><td className="p-3">同102条「六月以下の拘禁刑又は五十万円以下の罰金」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">雇用保険</td><td className="p-3">雇用保険法7条</td><td className="p-3">同83条「六月以下の拘禁刑又は三十万円以下の罰金」</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※e-Gov法令検索 各法の現行版（{CHECKED}確認）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">加入指導により適用した事業所数</th>
                <th className="p-3 text-right rounded-tr-lg">適用した被保険者数</th>
              </tr>
            </thead>
            <tbody>
              {GUIDE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{n(x.office)}事業所</td>
                  <td className="p-3 text-right">{n(x.people)}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省 社会保障審議会年金事業管理部会 資料「日本年金機構 令和7年度業務実績報告書」（2026年7月24日）。</p>
        <p className="mb-10">
          日本年金機構は、国税庁の情報などから、従業員に給与を払っているのに厚生年金保険に加入していない法人を把握し、加入指導をしています。同報告書によると、こうした「適用調査対象事業所」は令和6年度末の約14.9万事業所から、令和7年度末には約13.8万事業所に減りました。
          令和7年度は加入指導で{n(GUIDE[3].office)}事業所・{n(GUIDE[3].people)}人が新たに加入しています。指導しても加入しない事業所には立入検査を行い、職員の認定で加入手続きをとることもあると機構は説明しています。
          加入指導で毎年数万の事業所が新たに加入しているということは、加入義務があるのに手続きをしていない会社が実際にある、ということでもあります。
        </p>

        <h2>正社員の約95%が社会保険の適用を受けている</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">雇用形態</th>
                <th className="p-3 text-right">雇用保険</th>
                <th className="p-3 text-right">健康保険</th>
                <th className="p-3 text-right rounded-tr-lg">厚生年金</th>
              </tr>
            </thead>
            <tbody>
              {COVER.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.koyo.toFixed(1)}%</td>
                  <td className="p-3 text-right">{x.kenpo.toFixed(1)}%</td>
                  <td className="p-3 text-right">{x.nenkin.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和6年就業形態の多様化に関する総合実態調査」個人調査 第24-1表（令和6年10月1日現在・正社員5人以上の事業所が対象）。「全労働者」には適用状況が不詳の人を含みます。官公営の事業所の正社員は雇用保険が適用されていないものとして集計されています。</p>
        <p className="mb-10">
          正社員のうち健康保険が適用されているのは94.9%、厚生年金は94.1%でした。残りの約5%には、回答が不詳の人や、公務員など別の制度に加入している人も含まれるため、「正社員の5%が社会保険なしで働いている」とは読めません。
          ただし、この調査は正社員5人以上の事業所が対象で、社会保険の加入義務がない小規模の個人事業所の多くは含まれていません。求人を見るときは、統計の数字ではなく、応募先の会社が適用事業所かどうかを確認することが大切です。
        </p>

        <h2>2026年10月の改正：パート・アルバイトの賃金要件は撤廃</h2>
        <p className="mb-4">
          正社員より所定労働時間が短いパート・アルバイトの方は、条件を満たした場合に社会保険の対象になります。厚生労働省は「賃金要件（所定内賃金が月額8.8万円以上）については、令和７年年金制度改正により、2026年10月に撤廃されました」と案内しています。
        </p>
        <ul className="mb-4">
          <li>週の所定労働時間と月の所定労働日数が通常の労働者の4分の3以上 → 会社の規模にかかわらず加入</li>
          <li>週20時間以上かつ学生ではない → 厚生年金の被保険者数51人以上の企業等（特定適用事業所）で加入</li>
          <li>2027年10月から、企業等の範囲が被保険者数36人以上に広がり、その後も段階的に拡大</li>
        </ul>
        <p className="text-xs text-text-muted mb-4">※日本年金機構「適用事業所と被保険者」「短時間労働者に対する健康保険・厚生年金保険の適用の拡大」、厚生労働省「パート・アルバイトの方への社会保険の適用について」（{CHECKED}確認）。</p>
        <p className="mb-10">
          正社員の場合は、通常の労働者そのものにあたるため、勤め先が適用事業所であれば加入の対象です。「正社員なのに社会保険なし」と言われたときは、まず勤め先が法人か個人事業所か、個人事業所なら従業員数と業種を確認してください。
        </p>

        <h2>未加入が疑われるときの調べ方と相談先</h2>
        <ol className="mb-4">
          <li><strong>適用事業所かどうかを検索する：</strong>日本年金機構の「厚生年金保険・健康保険 適用事業所検索システム」で、事業所名・所在地・法人番号（13桁）から検索できます。現存事業所と全喪事業所を選べます。</li>
          <li><strong>給与明細を確認する：</strong>健康保険料・厚生年金保険料・雇用保険料が控除されているかを確認します。</li>
          <li><strong>確認の請求をする：</strong>厚生年金保険法31条により、被保険者（またはそうであった人）は「いつでも」資格の確認を請求できます。雇用保険は雇用保険法8条に同じ規定があり、ハローワークで手続きします。</li>
        </ol>
        <p className="mb-10">
          厚生年金保険の保険料の徴収権は、厚生年金保険法92条で2年の時効が定められています。日本年金機構は、指摘しても届出がされない場合、確認した事実に基づいてさかのぼって加入手続きをとることもあると説明しています。
          転職を考えている場合、入社前に雇用契約書や労働条件通知書で社会保険の加入を確認しておくと安心です。退職のタイミングによって変わる保険料は<Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link>、労働条件のチェックは<Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴</Link>にまとめています。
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
          <li><Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどきと退職日で変わる社会保険料</Link></li>
          <li><Link href="/knowledge/keiyakushain-nattehaikenai/" className={link}>契約社員になってはいけない？なる前に確認すること</Link></li>
          <li><Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴</Link></li>
          <li><Link href="/knowledge/7renkin-ihou/" className={link}>7連勤は違法か</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアと会社員の保険の違い</Link></li>
          <li><Link href="/knowledge/tedori-hayamihyo/" className={link}>年収別の手取り早見表</Link></li>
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
