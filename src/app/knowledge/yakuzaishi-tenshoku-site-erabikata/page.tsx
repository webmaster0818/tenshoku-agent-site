import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/yakuzaishi-tenshoku-site-erabikata/" },
  title: "薬剤師の転職サイトで「選ぶな」と言われるのはどこ？法令と公的データで見る5つの確認項目【2026年12月】",
  description:
    "薬剤師の転職サイト・転職エージェントを選ぶときに確認したい5項目（許可番号・6か月以内の離職・お祝い金・2年間の転職勧奨禁止・適正事業者認定）を、職業安定法と厚生労働省の公表データで整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "薬剤師の転職サイトで「選ぶな」と言われるのはどこ？法令と公的データで見る5つの確認項目",
    description: "職業安定法・厚生労働省の指針・適正事業者認定・賃金構造基本統計調査から、薬剤師の転職サイトの見分け方を整理しています。",
  },
};

const CHECKED = "2026年12月7日";
const man = (k: number) => `${(Math.round(k) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const annual = (m: number, b: number) => m * 12 + b;

// 適正事業者認定制度の認定事業者一覧（医療分野）のうち、認定職種に「薬剤師」を含む事業者（2026年12月7日 表示分）
const certified = [
  { c: "エニーキャリア株式会社", no: "01027(2)", exp: "2028年2月29日", b: "ファーマキャリア" },
  { c: "エムスリーキャリア株式会社", no: "01013(2)", exp: "2028年2月29日", b: "エムスリーキャリアエージェント・薬キャリAGENT" },
  { c: "株式会社CMEコンサルティング", no: "01035(2)", exp: "2029年3月31日", b: "CME医師・CME薬剤師" },
  { c: "株式会社アイデム", no: "01044(1)", exp: "2027年3月31日", b: "アイデムエージェント転職" },
  { c: "株式会社ウイングメディカル九州", no: "01042(2)", exp: "2030年3月31日", b: "ウイングメディカル九州" },
  { c: "株式会社ツナガリキャリア", no: "01003(2)", exp: "2028年2月29日", b: "ツナガリキャリア薬剤師" },
  { c: "株式会社トライトキャリア", no: "01016(2)", exp: "2028年2月29日", b: "薬剤師ワーカー ほか" },
  { c: "株式会社マイナビ", no: "01014(2)", exp: "2028年2月29日", b: "マイナビ薬剤師 ほか" },
  { c: "株式会社メディカルリソース", no: "01015(2)", exp: "2028年2月29日", b: "ファルマスタッフ ほか" },
];

// 令和7年 賃金構造基本統計調査 職種（小分類）第1表「薬剤師」m=きまって支給する現金給与額 b=年間賞与その他特別給与額（千円）n=労働者数（十人）
const wageRows = [
  { k: "企業規模計（10人以上）", m: 398.7, b: 883.5, age: 40.1, n: 9485 },
  { k: "1,000人以上", m: 392.4, b: 940.2, age: 36.2, n: 5289 },
  { k: "100〜999人", m: 393.2, b: 908.7, age: 44.3, n: 3061 },
  { k: "10〜99人", m: 443.0, b: 551.5, age: 47.0, n: 1135 },
];

const checks = [
  {
    t: "1. 有料職業紹介事業の許可番号が書かれているか",
    d: "転職エージェント（職業紹介）を行うには厚生労働大臣の許可が必要で、許可番号は「13-ユ-000000」の形式です。公式サイトの会社概要などに許可番号がない、または番号が厚生労働省の人材サービス総合サイトで見つからない場合は、利用を見送るのが無難です。",
  },
  {
    t: "2. 6か月以内に離職した人数を公表しているか",
    d: "職業安定法 第32条の16第3項と施行規則 第24条の8により、有料職業紹介事業者は、紹介で就職した無期雇用の人数と、そのうち6か月以内に離職した人数（解雇を除く）、手数料、返戻金制度をインターネットで提供する義務があります。人材サービス総合サイトで許可番号を検索すると確認できます。",
  },
  {
    t: "3. 「お祝い金」で登録や転職を勧めていないか",
    d: "厚生労働省の指針（令和3年4月1日改正）では、「お祝い金」その他これに類する名目で、社会通念上相当と認められる程度を超えて金銭などを提供し、求職の申込みを勧めることを禁止しています。令和6年の指針改正（令和7年4月1日適用予定と改正案の概要に記載）では、求人サイトなどの募集情報等提供事業者についても、お祝い金などの金銭等の提供で利用を勧めることは好ましくないとされています。",
  },
  {
    t: "4. 入職後すぐに再転職を勧めてこないか",
    d: "同じ指針で、職業紹介事業者は、自らの紹介で就職した人（無期雇用に限る）に対して、就職した日から2年間は転職を勧めてはいけないとされています。入職直後に別の求人を紹介して転職を促すような連絡は、この指針に反するおそれがあります。",
  },
  {
    t: "5. 医療分野の適正事業者認定を受けているか",
    d: "厚生労働省の委託事業として、医療・介護・保育分野の職業紹介事業者を審査する「適正事業者認定制度」があります。認定は必須ではないため、認定がないことだけで不適切とはいえませんが、認定職種に「薬剤師」があれば、第三者の審査を受けている目安になります。",
  },
];

const faqData = [
  {
    q: "薬剤師の転職サイトで「選ぶな」と言われるのはどこですか？",
    a: "当サイトでは、出典を確認できない口コミをもとに特定のサイトを「選ぶな」と判断することはしていません。法令と厚生労働省の公表情報から確認できる見分け方として、許可番号の記載、6か月以内の離職者数の公表、お祝い金による勧誘の有無、2年間の転職勧奨の禁止、適正事業者認定の5点を確認することをおすすめします。",
  },
  {
    q: "薬剤師の求人は多いですか？",
    a: "厚生労働省「一般職業紹介状況（令和8年10月分）」では、職業中分類「医師，歯科医師，獣医師，薬剤師」の有効求人倍率（パートタイムを含む常用）は1.76倍で、職業計の1.09倍を上回っています。常用（パートタイムを除く）では2.56倍です。ただし薬剤師だけの値ではなく、ハローワークを通じた求人・求職のみの集計です。",
  },
  {
    q: "薬剤師の平均年収はいくらですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の職種別の結果から当サイトが算出した薬剤師の年収の目安は約566.8万円です（きまって支給する現金給与額39.87万円×12か月＋年間賞与88.35万円）。平均年齢は40.1歳です。従業員10〜99人の企業では月給が44.30万円と高い一方、賞与は55.15万円にとどまります。",
  },
  {
    q: "転職サイトのお祝い金は受け取ってもよいのですか？",
    a: "厚生労働省の指針では、社会通念上相当と認められる程度を超える「お祝い金」などで求職の申込みを勧めることを事業者側に禁止しています。高額なお祝い金を前面に出して登録を勧めるサービスは、指針に沿った運営をしているかを確認したうえで判断するとよいでしょう。",
  },
  {
    q: "適正事業者認定を受けていないサイトは使わないほうがよいですか？",
    a: "認定は任意の制度のため、認定がないことだけで不適切とはいえません。ただし、認定を受けた事業者は法令の遵守や求職者への対応などについて審査を受けています。2026年12月7日時点の認定事業者一覧では、認定職種に「薬剤師」を含む事業者は9社でした。",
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
  { label: "厚生労働省 リーフレット「職業紹介事業者の皆さまへ」（お祝い金・2年間の転職勧奨禁止・人材サービス総合サイトへの情報提供）", url: "https://www.mhlw.go.jp/content/000965449.pdf" },
  { label: "厚生労働省 職業安定法に基づく指針の一部を改正する件（案）について（概要）（令和6年）", url: "https://www.mhlw.go.jp/content/11650000/001304140.pdf" },
  { label: "職業安定法（e-Gov法令検索・第32条の13・第32条の16）", url: "https://laws.e-gov.go.jp/law/322AC0000000141" },
  { label: "職業安定法施行規則（e-Gov法令検索・第24条の5・第24条の8）", url: "https://laws.e-gov.go.jp/law/322M40002000012" },
  { label: "厚生労働省 人材サービス総合サイト", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/" },
  { label: "医療・介護・保育分野における適正な有料職業紹介事業者の認定制度（認定事業者一覧）", url: "https://www.jesra.or.jp/tekiseinintei/" },
  { label: "厚生労働省 医療・介護・保育分野における適正な有料職業紹介事業者の認定制度", url: "https://www.mhlw.go.jp/stf/newpage_31496.html" },
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表6・7-2", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）第1表（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" },
  { label: "厚生労働省「令和6年 医師・歯科医師・薬剤師統計の概況」薬剤師", url: "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-3.pdf" },
];

const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "薬剤師の転職サイトの選び方" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            薬剤師の転職サイトで「選ぶな」と言われるのはどこ？法令と公的データで見る5つの確認項目【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1.76倍", l: "医師・歯科医師・獣医師・薬剤師の有効求人倍率（令和8年10月・職業計1.09倍）" },
              { v: man(annual(398.7, 883.5)), l: "薬剤師の年収の目安（令和7年・当サイト算出）" },
              { v: "60.0%", l: "薬局で働く薬剤師の割合（令和6年末・329,045人中）" },
              { v: "9社", l: "適正事業者認定で認定職種に薬剤師を含む事業者" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            「選ぶな」と言われる転職サイトを、特定の名前で判断できる公的な資料はありません。当サイトでは、口コミではなく<strong>職業安定法と厚生労働省の指針・公表データで確認できる5つの項目</strong>で見分けることをおすすめしています。
            具体的には、①許可番号の記載、②6か月以内に離職した人数の公表、③高額なお祝い金での勧誘がないか、④入職後2年以内の転職の勧誘がないか、⑤医療分野の適正事業者認定、の5点です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            薬剤師は求人倍率が高く、紹介手数料の大きい職種です。厚生労働省は、紹介した人に短期間で再転職を勧めて手数料を繰り返し得ようとする事例があるとして、事業者向けのリーフレットで注意を呼びかけています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に法令・厚生労働省の資料・認定事業者一覧・統計表で確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>薬剤師の転職サイトを選ぶときの5つの確認項目</h2>
        <div className="space-y-4 mb-10">
          {checks.map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>適正事業者認定で「薬剤師」を認定職種に含む事業者</h2>
        <p>認定事業者一覧（医療分野）のうち、認定職種に「薬剤師」が記載されている事業者です（{CHECKED}表示分・五十音順）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業者</th>
                <th className="p-3 text-left">認定番号</th>
                <th className="p-3 text-left">認定期限</th>
                <th className="p-3 text-left rounded-tr-lg">一覧に記載のサービス名</th>
              </tr>
            </thead>
            <tbody>
              {certified.map((x) => (
                <tr key={x.no} className="border-b border-gray-100">
                  <td className="p-3">{x.c}</td>
                  <td className="p-3">{x.no}</td>
                  <td className="p-3">{x.exp}</td>
                  <td className="p-3">{x.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}時点の一覧には、医療・介護・保育の3分野で94件（医療分野44件）が掲載されていました。認定の有無は、利用前に一覧で最新の状況をご確認ください。サービス名は一覧の記載に基づき、当サイトでは各サービスの評価をしていません。</p>
        <p className="mb-10">
          一覧では、マイナビ薬剤師（株式会社マイナビ）、薬キャリAGENT（エムスリーキャリア株式会社）、ファルマスタッフ（株式会社メディカルリソース）などのサービス名が、認定を受けた事業者のブランドとして記載されています。一方で、一覧に掲載がない事業者が不適切というわけではありません。認定のないサービスを使う場合は、上の1〜4の項目を自分で確認すると安心です。
        </p>

        <h2>薬剤師の転職市場のデータ</h2>
        <h3>求人倍率</h3>
        <p className="mb-6">
          厚生労働省「一般職業紹介状況（令和8年10月分）」の参考統計表では、職業中分類「医師，歯科医師，獣医師，薬剤師」の有効求人倍率は1.76倍（パートタイムを含む常用）で、職業計の1.09倍を上回っています。前年同月より0.11ポイント低下しました。パートタイムを除く常用では2.56倍（職業計1.20倍）です。
          ただし、この値は医師・歯科医師・獣医師を含む区分で、ハローワークを通じた求人・求職だけの集計です。民間の転職サイト・転職エージェントの求人は含まれていません。
        </p>

        <h3>年収（企業規模別）</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className={thc}>月給（きまって支給）</th>
                <th className={thc}>年間賞与</th>
                <th className={thc}>平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {wageRows.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k.startsWith("企業規模計") ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(x.m)}</td>
                  <td className={thc}>{man(x.b)}</td>
                  <td className={thc}>{x.age}歳</td>
                  <td className={thc}>{man(annual(x.m, x.b))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した額面の値です。全職種の平均（同じ方法で約545.6万円）より約21.2万円高い水準です。</p>
        <p className="mb-10">
          従業員10〜99人の企業では月給が約44.3万円と最も高い一方、賞与は約55.2万円で、1,000人以上の企業（約94.0万円）を大きく下回ります（当サイト計算）。求人を比べるときは、月給だけでなく賞与を含めた年収で比べることが大切です。
          10〜99人の企業の平均年齢は47.0歳で、1,000人以上の企業（36.2歳）より10歳以上高い点も、差の一因と考えられます。
        </p>

        <h3>働く場所</h3>
        <p className="mb-10">
          厚生労働省「令和6年 医師・歯科医師・薬剤師統計」では、2024年12月31日時点の届出薬剤師数は329,045人です。そのうち薬局の従事者が197,437人（60.0%）、医療施設の従事者が63,290人（19.2%）、医薬品関係企業の従事者が34,184人（10.4%）で、薬局の従事者は前回より3.5%増え、医薬品関係企業の従事者は2,902人減っています。
          薬剤師の転職サイトの求人も薬局が中心になりやすいため、病院や企業を希望する場合は、その分野の求人を扱っているかを登録前に確認するとよいでしょう。
        </p>

        <h2>人材サービス総合サイトでの確認方法</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-4 text-sm">
          <li>利用を考えている転職サイトの運営会社の会社概要などで、有料職業紹介事業の許可番号を確認します。</li>
          <li>厚生労働省の人材サービス総合サイトで「職業紹介事業」を選び、許可番号または事業者名で検索します。</li>
          <li>事業所の詳細で、無期雇用の就職者数・6か月以内の離職者数・手数料・返戻金制度の情報を確認します。</li>
        </ol>
        <p className="text-xs text-text-muted mb-10">※人材サービス総合サイトは毎週日曜22時〜翌8時に定期メンテナンスで利用できません（{CHECKED}確認）。掲載されている数値は事業者全体の集計で、薬剤師の紹介だけの値とは限りません。</p>

        <h2>薬剤師の転職サイトの選び方 よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          「選ぶな」と言われる薬剤師の転職サイトを口コミで判断するより、許可番号、6か月以内の離職者数の公表、お祝い金での勧誘、2年間の転職勧奨、適正事業者認定の5点を確認するほうが確実です。
          薬剤師の求人倍率は全職業より高く、年収の目安は約566.8万円ですが、企業規模によって月給と賞与の構成が大きく異なります。複数のサービスで求人を比べ、条件を年収ベースで確認したうえで判断するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/oshigoto-lab/" className="text-teal font-bold hover:underline">お仕事ラボの評判（薬剤師特化）</Link></li>
          <li><Link href="/review/pharma-staff/" className="text-teal font-bold hover:underline">ファルマスタッフの評判（厚労省公表の就職者数・求人数の内訳）</Link></li>
          <li><Link href="/review/nishima-pharma/" className="text-teal font-bold hover:underline">にしまファーマの特徴</Link></li>
          <li><Link href="/review/nikkei-tenshoku/" className="text-teal font-bold hover:underline">日経転職版の評判（スカウト型の転職サイト）</Link></li>
          <li><Link href="/knowledge/career-consultant-yakunitatanai/" className="text-teal font-bold hover:underline">キャリアコンサルタントは役に立たない？</Link></li>
          <li><Link href="/review/" className="text-teal font-bold hover:underline">転職エージェント一覧</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
