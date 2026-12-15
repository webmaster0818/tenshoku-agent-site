import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "PE-BANKの評判は？手数料は現在10〜15%（旧8〜12%から改定）・公開案件4,802件と2027年の合併予定を公式サイトで確認【2026年12月】",
  description:
    "フリーランスITエンジニア向けの案件紹介サービス「PE-BANK」を公式サイトで確認しました。手数料は報酬の受取回数に応じて15%から10%まで下がります。公開案件4,802件の単価・地域・言語別の件数、早払い、福利厚生、公式が挙げる悪い評判、2027年9月の合併予定も掲載しています。",
  alternates: { canonical: "/review/pe-bank/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "PE-BANKの評判は？手数料10〜15%と公開案件4,802件を公式サイトで確認【2026年12月】",
    description: "株式会社PE-BANKのフリーランス向け案件紹介サービスを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 公式「契約・報酬の仕組み」の報酬分配率。old＝2023年5月の保存版までの旧体系（1〜12回目88%・13〜24回目90%・25回目以降92%）
const FEES = [
  { k: "1〜12回", e: 85 },
  { k: "13〜24回", e: 86 },
  { k: "25〜36回", e: 87 },
  { k: "37〜48回", e: 88 },
  { k: "49〜60回", e: 89 },
  { k: "61回〜", e: 90 },
];
const PRICE = 700000; // 例：月70万円（税抜）の案件
const share = (e: number) => (PRICE * e) / 100;

// 案件検索ページの「該当件数」（2026年12月15日20時台）
const TOTAL = 4802;
const COUNTS: { g: string; rows: [string, number][] }[] = [
  { g: "単価（月額）", rows: [["60万円以上", 3562], ["70万円以上", 1855], ["80万円以上", 873], ["90万円以上", 498]] },
  { g: "地域", rows: [["中国・四国", 1209], ["中部", 732], ["関東（うち東京638件）", 693], ["九州", 677], ["北海道・東北", 652], ["関西", 408]] },
  { g: "言語・環境", rows: [["Java", 1697], ["C#", 981], ["AWS", 404], ["PHP", 352], ["Python", 309], ["COBOL", 113]] },
  { g: "働き方", rows: [["リモート可", 1364], ["フルリモート", 201], ["週1〜4日可", 14]] },
];

const VOICES = [
  { a: "42歳・サーバーサイド（フリーランス歴11年目）", t: "収入が最初に勤めた会社の約7倍になった" },
  { a: "38歳・Webアプリケーション（フリーランス歴9年目）", t: "報酬が1.5倍になり、リモートで勤務。共済と報酬の開示に安心感がある" },
  { a: "44歳・SAP（フリーランス歴11年目）", t: "収入が増え、希望に沿ってリモート案件だけを紹介してもらえた" },
  { a: "48歳・Webアプリケーション（フリーランス歴6年目）", t: "収入が1.5倍になり、仙台でも案件があった。退職金や年金には多少の不安がある" },
  { a: "38歳・システムエンジニア（フリーランス歴9年目）", t: "収入が3倍近くになり、営業担当が親身だった" },
  { a: "32歳・Web（フリーランス歴6年目・札幌）", t: "全国の案件にフルリモートで参画。以前の相談では経験不足と助言された" },
];

const faqData = [
  {
    q: "PE-BANKの手数料は何%ですか？",
    a: "報酬の受取回数に応じて15%から10%です（2026年12月15日確認）。1〜12回目は15%で、12回ごとに1ポイントずつ下がり、61回目以降は10%になります。「8〜12%」という説明は以前の体系で、現在の公式の分配率とは異なります。",
  },
  {
    q: "PE-BANKの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。PE-BANK自身が評判を解説した記事では、良くない評判として「説明が一方的・マニュアル的」「支払いサイトが他エージェントより長い」「経験者向け」「案件数が少ない」の4点を挙げています。公式が公表する満足度（営業への満足度97%など）は自社調査で、回答者数は書かれていません。",
  },
  {
    q: "PE-BANKは未経験でも登録できますか？",
    a: "ITエンジニア未経験の方は登録できません。申込フォームに「ITエンジニア未経験の方の登録はご遠慮しております。」と書かれています。実務経験は2年以上が目安ですが、よくある質問では「実務経験2年未満の方も多数活躍されています」と説明しています。",
  },
  {
    q: "PE-BANKの報酬はいつ支払われますか？",
    a: "通常の締め日と支払日は、当サイトが確認した公式ページには書かれていませんでした。公式の記事では「他のフリーランスエージェントよりも支払いサイトは長い傾向です」と認めています。希望すれば、請求月の翌月第5営業日に受け取れる早期支払サービスを選べます。早期支払の手数料の記載は見当たらないため、契約前に確認してください。",
  },
  {
    q: "PE-BANKは合併でなくなるのですか？",
    a: "サービスは続ける前提とされています。2026年12月1日の発表では、PE-BANK・MCEAホールディングス・アスノシステムの3社が合併し、2027年9月1日に新会社を始める方針です。新社名・ブランドや契約・運用の詳細は検討中で、最終的な合併契約は確定していません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};
const sources = [
  { label: "PE-BANK 会社概要（許可番号・取扱高・就業人数）", url: "https://pe-bank.co.jp/company/companyprofile/" },
  { label: "PE-BANK 契約・報酬の仕組み（報酬分配率）", url: "https://pe-bank.jp/service/keiyaku/" },
  { label: "PE-BANK 案件検索", url: "https://pe-bank.jp/project/" },
  { label: "PE-BANK 数字で見るPE-BANK", url: "https://pe-bank.jp/service/numbers/" },
  { label: "PE-BANK 福利厚生（早期支払・補助金）", url: "https://pe-bank.jp/service/support/welfare/" },
  { label: "PE-BANK 参画までの流れ", url: "https://pe-bank.jp/service/nagare/" },
  { label: "PE-BANK エンジニアインタビュー", url: "https://pe-bank.jp/service/interview/engineer/" },
  { label: "PE-BANK 評判の解説記事（更新 2026年7月28日）", url: "https://pe-bank.jp/guide/career/58/" },
  { label: "PE-BANK 乗り換えキャンペーン", url: "https://pe-bank.jp/lp/norikae/" },
  { label: "PE-BANK グループ3社の合併に向けた基本方針（2026年12月1日）", url: "https://pe-bank.co.jp/news/20261201-2/" },
  { label: "PE-BANK マイページ 一時停止のお知らせ", url: "https://pe-bank.co.jp/news/261023/" },
  { label: "PE-BANK マイページ 利用再開のお知らせ", url: "https://pe-bank.co.jp/news/261106/" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号 13-ユ-303453・派13-303319 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "PE-BANKの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            PE-BANKの評判は？手数料10〜15%・公開案件4,802件と2027年の合併予定を公式サイトで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "10〜15%", l: "手数料（受取回数が増えるほど下がる）" },
              { v: `${n(TOTAL)}件`, l: "公開案件（2026年12月15日20時台）" },
              { v: "2,279人", l: "就業中のITフリーランス（2025年8月末・会社概要）" },
              { v: "2年以上", l: "実務経験の目安" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            PE-BANKは、フリーランスのITエンジニアに業務委託の案件を紹介するサービスです。最大の特徴は<strong>手数料率を公開していること</strong>で、報酬の受取回数に応じて15%から10%まで下がります。
            以前は8〜12%でしたが、現在の公式ページでは10〜15%に変わっています。
            一方で、支払いまでの期間は他社より長い傾向だと公式が認めており、週4日以下の案件も少ないため、資金繰りや働き方の希望と合うかを確認する必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、PE-BANKの公式サイトと厚生労働省の人材サービス総合サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>PE-BANKの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社PE-BANK（東京都港区高輪・資本金3億1,295万円・従業員89人）</td></tr>
              <tr><th className={th}>設立</th><td className={td}>1989年5月1日（首都圏コンピュータ技術者協同組合として設立。2015年9月に現在の社名へ変更）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-303453／労働者派遣事業 派13-303319</td></tr>
              <tr><th className={th}>取扱高・売上高</th><td className={td}>199億円・22.5億円（2025年8月末現在）</td></tr>
              <tr><th className={th}>対象</th><td className={td}>ITエンジニアの実務経験2年以上が目安。未経験者の登録は不可</td></tr>
              <tr><th className={th}>契約の形</th><td className={td}>業務委託（PE-BANKと共同で案件を受ける「共同受注」）。法人での契約も可能</td></tr>
              <tr><th className={th}>拠点</th><td className={td}>東京・横浜・札幌・仙台・名古屋・大阪・京都・神戸・岡山・高松・広島・福岡・北九州の13拠点</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>案件への参画が決まるまで費用はかからない（参画後は報酬から手数料を差し引く）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※就業人数は、会社概要では2,279人、公式の「数字で見るPE-BANK」では2,152名と書かれています（いずれも2025年8月末時点）。数え方の違いは説明されていません。</p>

        <h2>手数料は15%から10%へ下がる（月70万円の案件の例）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">報酬の受取回数</th>
                <th className="p-3 text-right">エンジニアの取り分</th>
                <th className="p-3 text-right">手数料</th>
                <th className="p-3 text-right">月70万円の案件での取り分</th>
                <th className="p-3 text-right rounded-tr-lg">手数料の額</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.e}%</td>
                  <td className="p-3 text-right font-bold text-navy">{100 - x.e}%</td>
                  <td className="p-3 text-right">{n(share(x.e))}円</td>
                  <td className="p-3 text-right">{n(PRICE - share(x.e))}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※分配率はPE-BANK公式サイト、金額は税抜で当サイトが計算した値です。公式の計算例では消費税10%を加え「70万円×85%×1.10＝654,500円」としています。</p>
        <p className="mb-4">
          月70万円の案件を1年続けた場合の手数料は合計{n((PRICE - share(85)) * 12)}円です。取引先との契約金額はエンジニアにも開示されるため、手数料を差し引かれる前の金額が分かります。
        </p>
        <p className="mb-4">
          過去のページの保存版（Internet Archive）で確認すると、2023年5月の時点では手数料は12%・10%・8%の3段階でした。2024年の保存版では15〜8%、2025年12月以降は15〜10%になっています。改定日の告知は見つかりませんでしたが、<strong>「手数料8〜12%」と書かれた情報は古い内容</strong>です。
        </p>
        <p className="mb-10">
          2026年9月1日〜2027年2月28日は、期間中にエントリーし、すでに参画する案件を持っている方などを対象に、手数料を10%から始めるキャンペーンを実施しています。契約中の方は対象外です。適用される期間は、契約前に確認するとよいでしょう。
        </p>

        <h2>公開案件4,802件の内訳</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {COUNTS.map((c) => (
            <div key={c.g} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2 text-sm">{c.g}</h3>
              <table className="w-full text-sm">
                <tbody>
                  {c.rows.map(([k, v]) => (
                    <tr key={k} className="border-b border-gray-100">
                      <td className="py-1.5">{k}</td>
                      <td className="py-1.5 text-right">{n(v)}件</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-4">※PE-BANKの案件検索の「該当件数」（{CHECKED}20時台・募集終了案件を除く初期設定）。1つの案件が複数の区分に入ることがあり、どの区分にも入らない案件もあるため、合計は総数と一致しません。</p>
        <p className="mb-10">
          月60万円以上の案件が全体の{((3562 / TOTAL) * 100).toFixed(1)}%、70万円以上が{((1855 / TOTAL) * 100).toFixed(1)}%です（当サイト計算）。地域では中国・四国が1,209件で最も多く、首都圏以外の案件が多い点が特徴です。
          リモート可は1,364件（{((1364 / TOTAL) * 100).toFixed(1)}%）ですが、フルリモートは201件で、公式のよくある質問でも「常駐案件が中心」と説明しています。週1〜4日の案件は14件にとどまります。
          週3日以下やリモート中心で探したい方は<Link href="/review/itpropartners/" className={link}>ITプロパートナーズ</Link>、案件数を重視する方は<Link href="/review/levtech-freelance/" className={link}>レバテックフリーランス</Link>も比較対象になります。
        </p>

        <h2>公式が挙げる良くない評判と、掲載されている利用者の声</h2>
        <p>PE-BANKは自社の記事で、良くない評判として次の4点を取り上げています。元の口コミの出典は示されていないため、会社が認識している課題として紹介します。</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-sm">
          <li>説明が一方的・マニュアル的に感じることがある（「説明自体はわかりやすかった」との声も併記）</li>
          <li>支払いサイト（報酬の確定から支払いまでの期間）が他のエージェントより長い</li>
          <li>経験者向けで、経験が浅いと紹介を受けにくい</li>
          <li>案件数が少ない</li>
        </ul>
        <p>公式サイトのインタビューには、6人の契約エンジニアの声が掲載されています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">属性（掲載内容）</th>
                <th className="p-3 text-left rounded-tr-lg">内容の要約</th>
              </tr>
            </thead>
            <tbody>
              {VOICES.map((x) => (
                <tr key={x.a} className="border-b border-gray-100">
                  <td className="p-3">{x.a}</td>
                  <td className="p-3">{x.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※PE-BANKが選んで掲載している声のため、利用者全体の評価を示すものではありません。収入の倍率は会社員時代や最初の勤務先との比較です。</p>

        <h2>平均年収935万円は関東エリアの値</h2>
        <p className="mb-10">
          公式の「数字で見るPE-BANK」には平均年収935万円とありますが、<strong>関東エリアに限った値</strong>です（2025年8月末時点）。別のページには「800万円以上」「847万円」という記載もあり、時点や対象が異なります。
          就業中の方の平均年齢は48才、最も多い在籍期間は10年以上の33%で、経験の長いエンジニアが多く利用しています。フリーランスの年収には経費や社会保険料の負担が含まれるため、会社員の年収とそのまま比べることはできません。
          会社員との違いは<Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link>で解説しています。
        </p>

        <h2>福利厚生と早期支払</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>早期支払</th><td className={td}>請求月の翌月第5営業日に報酬を受け取れるサービスを選択可能（手数料の記載は見当たらない）</td></tr>
              <tr><th className={th}>健康診断</th><td className={td}>健康診断・人間ドックの費用を上限20,000円まで補助</td></tr>
              <tr><th className={th}>フィットネス</th><td className={td}>上限10,000円まで補助</td></tr>
              <tr><th className={th}>レジャー</th><td className={td}>10,000円まで補助</td></tr>
              <tr><th className={th}>共済・労災</th><td className={td}>PE共済会、労災保険の特別加入の案内</td></tr>
              <tr><th className={th}>確定申告</th><td className={td}>委託先の税理士法人によるサポート（申告の代行は別料金）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※PE共済会の公式サイトは{CHECKED}時点で緊急メンテナンス中と表示され、現在の掛金・給付内容は確認できませんでした。</p>

        <h2>登録前に確認したい最近のお知らせ</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "2027年9月にグループ3社が合併する方針", d: "2026年12月1日に、PE-BANK・親会社のMCEAホールディングス・アスノシステムの3社を合併し、2027年9月1日に新会社を始める方針を発表しました。「現在提供しているサービスは、継続を前提として検討を進めています」と説明していますが、契約・運用の詳細は検討中です。長期の契約を考えている方は、手数料や契約の扱いが変わらないかを確認してください。" },
            { t: "マイページの一時停止（2026年10月21日〜）は再開済み", d: "「セキュリティ上の安全確保」を理由に会員向けのマイページを一時停止し、11月6日のお知らせで、安全性を確認したうえで利用を再開したと発表しています。停止の原因の詳しい説明は、確認したお知らせにはありませんでした。" },
            { t: "契約条文は面談時に受け取る", d: "公式サイトでは、中途解約や契約期間、取引先との直接契約に関する条文を確認できませんでした。エントリー後の面談で契約書のひな形を受け取り、解約の予告期間と違約金の有無を確かめることをおすすめします。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>PE-BANKが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>手数料率と取引先との契約金額を知ったうえで契約したい方</li>
              <li>地方の拠点で案件を探したいITエンジニアの方</li>
              <li>同じサービスで長く働き、手数料を下げていきたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>支払いの早さや案件数を重視する方 →<Link href="/review/levtech-freelance/" className="text-teal underline">レバテックフリーランス</Link></li>
              <li>週3日以下で働きたい方 →<Link href="/review/itpropartners/" className="text-teal underline">ITプロパートナーズ</Link></li>
              <li>正社員として転職したい方 →<Link href="/type/it-engineer/" className="text-teal underline">IT・エンジニア向けの転職エージェント</Link></li>
            </ul>
          </div>
        </div>

        <h2>PE-BANK よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/freelance-agent/" className={link}>フリーランスエージェント5社の比較</Link></li>
          <li><Link href="/review/levtech-freelance/" className={link}>レバテックフリーランスの評判</Link></li>
          <li><Link href="/review/itpropartners/" className={link}>ITプロパートナーズの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント一覧</Link></li>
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
