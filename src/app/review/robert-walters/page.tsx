import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "ロバート・ウォルターズの評判は？派遣の平均日額25,039円・許可番号・登録後の連絡の条件を公式情報で確認【2026年12月】",
  description:
    "外資系・日系グローバル企業の転職を支援するロバート・ウォルターズを公式サイトと厚生労働省の公開情報で確認しました。紹介できる求人がある場合だけ連絡が来る仕組み、派遣の料金と賃金の全国平均との比較、日本事業の業績、向いている人を整理しています。",
  alternates: { canonical: "/review/robert-walters/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ロバート・ウォルターズの評判は？公式情報と厚労省データで確認【2026年12月】",
    description: "外資系・グローバル企業向けの転職エージェント、ロバート・ウォルターズを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";
const B = "https://www.robertwalters.co.jp";
const n = (v: number) => v.toLocaleString("ja-JP");

const faqData = [
  {
    q: "ロバート・ウォルターズの評判は良いですか、悪いですか？",
    a: "当サイトでは、内容を確認できた情報だけを掲載しています。口コミサイトの投稿は、確認時点で当サイトから本文を読めなかったため、評点や件数は載せていません。公式情報から分かる注意点は、紹介できる求人がある場合だけ連絡が来ることと、専門分野の経験を前提にした紹介が中心であることです。",
  },
  {
    q: "登録したのに連絡が来ないのはなぜですか？",
    a: "公式の登録ページに「ご紹介できるポジションがあった場合のみ、担当コンサルタントより連絡いたします」と書かれています。連絡がない場合は、その時点で合う求人がないと考えられます。ほかの転職エージェントにも並行して登録することをおすすめします。",
  },
  {
    q: "英語が話せなくても利用できますか？",
    a: "職務経歴書は英文・和文のどちらでも登録できます。英語力の条件は登録ページに書かれていませんが、外資系・日系グローバル企業の求人を扱うため、求人ごとに英語力が求められる場合があります。登録後に担当者へ確認してください。",
  },
  {
    q: "派遣や契約社員の仕事も紹介してもらえますか？",
    a: "紹介してもらえます。正社員・契約社員・派遣社員に対応しており、東京オフィスの派遣スタッフは739人です（2026年6月時点・公式の情報公開資料）。",
  },
  {
    q: "ロバート・ハーフとは同じ会社ですか？",
    a: "別の会社です。ロバート・ウォルターズは1985年に英国ロンドンで設立された人材紹介会社で、日本法人はロバート・ウォルターズ・ジャパン株式会社です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const HAKEN = [
  { k: "派遣料金（1日あたり）", a: 48754, b: 26257 },
  { k: "派遣スタッフの賃金（1日あたり）", a: 25039, b: 16735 },
];
const FIELDS = [
  "経理・財務", "金融", "法務・コンプライアンス", "人事", "マーケティング", "営業", "IT", "デジタル", "ヘルスケア",
  "メーカー（電気・電子・機械）", "自動車", "化学", "エネルギー", "サプライチェーン・物流・購買", "リテール・小売",
  "税務・監査保証", "秘書・ビジネスサポート", "M&Aアドバイザリー・コンサルティング",
];
const sources = [
  { label: "ロバート・ウォルターズ 公式サイト（専門分野）", url: `${B}/` },
  { label: "ロバート・ウォルターズ 職務経歴書の登録", url: `${B}/candidates/submit-your-cv.html` },
  { label: "ロバート・ウォルターズ 東京オフィス（沿革）", url: `${B}/contact-us/japan/tokyo.html` },
  { label: "ロバート・ウォルターズ 労働者派遣法に基づく情報公開（東京・PDF）", url: `${B}/content/dam/robert-walters-redesign/country/japan/files/haken/RWJ_Company_Contract_Summary_Tokyo.pdf` },
  { label: "ロバート・ウォルターズ 給与調査2026", url: `${B}/our-services/salary-survey.html` },
  { label: "ロバート・ウォルターズ お知り合い紹介キャンペーン", url: `${B}/candidates/refer-a-friend.html` },
  { label: "Robert Walters plc Q3 2026 Trading Update（2026年10月14日）", url: "https://www.investegate.co.uk/announcement/rns/robert-walters--rwa/q3-2026-trading-update/9821299" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号 13-ユ-070385 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "厚生労働省 令和6年度 労働者派遣事業報告書の集計結果（速報・2026年3月31日）", url: "https://www.mhlw.go.jp/content/001684019.pdf" },
];
const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "ロバート・ウォルターズの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ロバート・ウォルターズの評判は？派遣の平均日額・許可番号・登録後の連絡の条件を公式情報で確認【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            ロバート・ウォルターズは、<strong>外資系・日系グローバル企業で専門職としての転職を考える方に向いた転職エージェント</strong>です。正社員だけでなく、契約社員・派遣社員の仕事も扱っています。
            一方で、登録しても<strong>紹介できる求人がある場合にしか連絡が来ない</strong>と公式サイトに明記されているため、1社だけに頼らず、ほかのエージェントと併用することをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、公式サイト・親会社の開示資料・厚生労働省の公開情報で確認した内容です。口コミサイトの投稿と公開求人数は、当サイトから内容を確認できなかったため掲載していません。
          </p>
        </div>

        <h2>ロバート・ウォルターズの基本データ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>ロバート・ウォルターズ・ジャパン株式会社</td></tr>
              <tr><th className={th}>親会社</th><td className={td}>Robert Walters plc（英国・1985年にロンドンで設立）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-070385（2000年6月1日許可）</td></tr>
              <tr><th className={th}>拠点</th><td className={td}>東京（2000年開設）・大阪（2007年開設）</td></tr>
              <tr><th className={th}>雇用形態</th><td className={td}>正社員・契約社員・派遣社員</td></tr>
              <tr><th className={th}>登録書類</th><td className={td}>英文または和文の職務経歴書</td></tr>
              <tr><th className={th}>返戻金制度</th><td className={td}>あり（早期離職時に求人企業へ手数料を返す制度。厚労省サイトの登録内容）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※海外の拠点数は、公式サイトの「当社のストーリー」と派遣の情報公開資料では29か国、東京オフィスのページでは31か国と書かれています。就職者数は、厚生労働省の人材サービス総合サイトの一覧では「-」と表示され、確認できませんでした（2026年12月1日現在の情報）。
        </p>

        <h2>登録から連絡までの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>連絡は求人がある場合だけ</strong>：登録ページには「ご紹介できるポジションがあった場合のみ、担当コンサルタントより連絡いたします」とあります。登録後に面談が必ず設定されるわけではありません。</li>
          <li><strong>書類の内容が判断材料になる</strong>：登録時は職務経歴書を添付し、希望の雇用形態などを入力します。専門分野と実績を具体的に書いておくことが大切です。</li>
          <li><strong>分野ごとに担当が分かれる</strong>：公式サイトは45以上の業界に対応すると案内し、業界・職種別のチームが担当します。</li>
          <li><strong>利用料</strong>：求職者の利用料について、確認した日本語ページに明記は見当たりませんでした。職業安定法は、芸能家や一部の高年収の職種などの例外を除き、求職者から手数料を受け取ることを原則として禁じています（<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第32条の3</a>）。気になる方は登録時に確認してください。</li>
        </ul>

        <h2>派遣の料金と賃金を全国平均と比べる</h2>
        <p>派遣会社には、派遣料金と賃金の平均額などを公開する義務があります。東京オフィスの公開値を、厚生労働省の全国集計と並べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">ロバート・ウォルターズ（東京）</th>
                <th className="p-3 text-right">全国平均（令和6年度）</th>
                <th className="p-3 text-right rounded-tr-lg">全国平均との比</th>
              </tr>
            </thead>
            <tbody>
              {HAKEN.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">{n(x.a)}円</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.b)}円</td>
                  <td className="p-3 text-right whitespace-nowrap">約{(x.a / x.b).toFixed(1)}倍</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100">
                <td className="p-3">料金と賃金の差の割合</td>
                <td className="p-3 text-right whitespace-nowrap font-bold">49%</td>
                <td className="p-3 text-right whitespace-nowrap">約{((1 - 16735 / 26257) * 100).toFixed(1)}%</td>
                <td className="p-3 text-right">—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※全国平均は8時間換算の速報値で、割合は当サイト計算です。ロバート・ウォルターズの資料には「1日あたり」とだけあり、何時間分かは書かれていないため、厳密な比較ではありません。派遣スタッフ739人（2026年6月時点）、派遣先317社（年間）です。
        </p>
        <p className="mb-10">
          賃金は全国平均の約1.5倍で、専門職の派遣が多いことがうかがえます。一方、料金のうち賃金以外に充てられる割合（マージン率）も49%と高めです。マージンには会社負担の社会保険料や有給休暇の費用、研修費も含まれるため、率だけで良し悪しは判断できません。派遣で働く場合は、提示された時給と福利厚生を他社の条件と比べて決めることをおすすめします。
        </p>

        <h2>取り扱う専門分野</h2>
        <p>公式サイトに掲載されている分野は次の{FIELDS.length}種類です。</p>
        <p className="mb-10 text-sm">{FIELDS.join("／")}</p>

        <h2>日本事業の業績と市場の動き</h2>
        <p className="mb-4">
          親会社が2026年10月14日に公表した2026年7〜9月期の業績では、日本の純手数料収入は前年同期比で5%増えました（為替の影響を除く）。伸びを支えたのは派遣・契約の分野です。グループ全体は1%増で、9月末の従業員数は2,772人と前年から8%減っています。
        </p>
        <p className="mb-10">
          日本の給与調査（2026年版）では、55%の企業が2026年に昇給を予定し、87%の企業が人材不足に懸念を持つと回答しています。この調査の給与ガイドは、公式サイトから無料で請求できます。希望年収を決める前の相場の確認に役立ちます。
        </p>

        <h2>向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>外資系や日系グローバル企業への転職を考えている方</li>
              <li>経理・法務・ITなど専門分野の経験がある方</li>
              <li>海外から日本に戻って働きたい方（帰国者向けの窓口あり）</li>
              <li>専門職の派遣・契約の仕事を探している方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>日系企業も含めて幅広く相談したい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>管理職・専門職の求人を比べたい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>企業からのスカウトを待ちたい方 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link></li>
              <li>東京・大阪以外の地域で探したい方 →<Link href="/review/doda/" className="text-teal underline">doda</Link></li>
            </ul>
          </div>
        </div>

        <h2>よくある質問</h2>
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
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/knowledge/cfo-tenshoku/" className={link}>CFOへの転職</Link></li>
          <li><Link href="/review/ten-ki/" className={link}>転機の評判</Link></li>
          <li><Link href="/knowledge/gesshu-150man-tedori/" className={link}>月収150万円の手取り</Link></li>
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
