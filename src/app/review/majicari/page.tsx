import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/majicari/" },
  title: "マジキャリはどんなキャリアコーチング？3コースの料金を1回・1日あたりで比較【2026年12月】",
  description:
    "アクシス株式会社のキャリアコーチング「マジキャリ」の3コースの料金を、入会金を含めて1セッションあたり・サポート1日あたりに換算して比較しました。クーリング・オフの条件、分割払いの金利、コーチ11人の経歴の内訳も確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マジキャリはどんなキャリアコーチング？3コースの料金を1回・1日あたりで比較",
    description: "料金を入会金込みで換算し、解約・返金の条件とコーチの経歴を公式サイトの記載で確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const ENTRY = 55000;
const link = "text-teal font-bold hover:underline";
const yen = (x: number) => `${Math.round(x).toLocaleString("ja-JP")}円`;

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 公式サイトのコース内容・料金（税込・2026年12月27日）
const COURSES: { name: string; sessions: number; price: number; days: number; support: string }[] = [
  { name: "キャリアデザインコース", sessions: 10, price: 594000, days: 90, support: "自己分析・キャリアプラン設計" },
  { name: "キャリア実現コース", sessions: 15, price: 880000, days: 140, support: "上記＋転職の進め方設計、企業研究・書類・面接対策 各1回" },
  { name: "安心転職コース", sessions: 20, price: 1180000, days: 250, support: "上記（対策は複数回）＋内定後の意思決定・退職交渉・入社後の支援" },
];

const faq = [
  { q: "マジキャリの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの料金表から入会金55,000円を含めて計算すると、1セッションあたりの費用は61,750円〜64,900円です。コーチ紹介ページに掲載された11人のうち8人は、経歴欄に人材会社やキャリアアドバイザーとしての勤務経験が書かれています。" },
  { q: "マジキャリは求人を紹介してくれますか？", a: "紹介しません。公式サイトは「転職支援に強みを持っていますが、求人を紹介することはありません」と説明しています。求人の紹介を受けたい場合は転職エージェントと併用する形になり、公式のよくある質問でも転職エージェントとの並行利用は可能としています。" },
  { q: "契約後にやめることはできますか？", a: "特定商取引法に基づく表示では、契約書面を受け取った日から8日以内であれば理由を問わず契約を解除でき、受領した金額の全額が返金されるとしています。8日を過ぎた後の途中解約も可能ですが、条件は利用規約で確認する必要があります。" },
  { q: "分割払いはできますか？", a: "できます。提携先のショッピングクレジットまたはクレジットカードで、最大60回の分割払いに対応しています。公式サイトの分割シミュレーションには実質年率10.8%と表示されており、適用金利は人により異なるとしています。" },
  { q: "アクシスコンサルティングと同じ会社ですか？", a: "別の会社です。マジキャリの運営会社はアクシス株式会社（代表取締役 末永雄大・東京都港区六本木）で、コンサルタントの転職支援を行うアクシスコンサルティング株式会社とは異なります。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マジキャリ 公式サイト（コース内容・料金・入会金・分割シミュレーション）", url: "https://majicari.com/" },
  { label: "マジキャリ 特定商取引法に基づく表示（クーリング・オフ・支払方法）", url: "https://majicari.com/legal" },
  { label: "マジキャリ よくある質問（途中解約・分割・オンライン）", url: "https://majicari.com/faq" },
  { label: "マジキャリ コーチ紹介", url: "https://majicari.com/coach" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マジキャリ" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マジキャリはどんなキャリアコーチング？3コースの料金を1回・1日あたりで比較</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "649,000円〜", l: "入会金を含む総額（税込）" },
              { v: "約6.2万〜6.5万円", l: "1セッションあたりの費用" },
              { v: "8日以内", l: "クーリング・オフの期間" },
              { v: "8/11人", l: "人材業界の勤務経験が書かれたコーチ" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">マジキャリは、人材紹介事業を行うアクシス株式会社が運営する<strong>有料のキャリアコーチング</strong>です。求人の紹介は行わず、自己分析・キャリアプラン設計から書類・面接対策までをコーチと進めます。料金は入会金を含めて<strong>649,000円〜1,235,000円（税込）</strong>で、1セッションあたりに換算すると<strong>どのコースも約6.2万〜6.5万円</strong>です。サポート期間が長いコースほど1日あたりの費用は下がります。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの料金表・特定商取引法に基づく表示・コーチ紹介を{CHECKED}に確認し、1回・1日あたりの費用とコーチの経歴の内訳は当サイトで計算・分類しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>マジキャリの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "アクシス株式会社（代表取締役 末永雄大・東京都港区六本木）"],
            ["サービスの形", "キャリアコーチング（求人の紹介なし）"],
            ["面談の方法", "オンライン（全国対応）"],
            ["初回相談", "無料（公式LINEから予約）"],
            ["入会金", "55,000円（税込）"],
            ["支払方法", "銀行振込・クレジットカード・ショッピングクレジット（最大60回）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マジキャリ 公式サイト・特定商取引法に基づく表示・よくある質問（{CHECKED}確認）。</p>

        <h2>3コースの料金を1回・1日あたりで比較</h2>
        <Table
          head={["コース", "セッション", "料金（税込）", "入会金込みの総額", "1回あたり（入会金込み）", "サポート期間", "1日あたり（入会金込み）"]}
          align="lrrrrrr"
          rows={COURSES.map((c) => [c.name, `${c.sessions}回`, yen(c.price), yen(c.price + ENTRY), yen((c.price + ENTRY) / c.sessions), `${c.days}日間`, yen((c.price + ENTRY) / c.days)])}
        />
        <p className="text-xs text-text-muted mb-4">※料金・セッション回数・サポート期間は公式サイトのコース内容・料金（{CHECKED}確認）。入会金55,000円を加えた総額を、セッション回数とサポート期間の日数で割って当サイトが算出しました。公式サイトは「通常のコース内容で参考程度」とし、内容は要望に応じて変更するとしています。</p>
        <Table head={["コース", "主な支援内容（公式の料金表）"]} align="ll" rows={COURSES.map((c) => [c.name, c.support])} />
        <p className="mb-10">
          入会金を除いた1セッションあたりの料金は、キャリアデザインコースが59,400円、キャリア実現コースが58,667円、安心転職コースが59,000円で、ほぼ同じ単価です。入会金を含めると回数の多いコースほど1回あたりがわずかに安くなります。
          コースの違いは主に支援の範囲とサポート期間で、キャリアデザインコースには企業研究・書類・面接の対策が含まれていません。転職活動の実務まで支援を受けたい場合は、キャリア実現コース以上が対象になります。
        </p>

        <h2>解約・返金と分割払いの条件</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li><strong>クーリング・オフ</strong>：契約書面を受け取った日から8日以内なら、理由を問わず書面または電子メール等で解除でき、受領額の全額が返金されます。損害賠償や違約金は請求されません。</li>
          <li><strong>途中解約</strong>：可能です。条件は利用規約で定められています。</li>
          <li><strong>全額返金保証</strong>：料金表の下に「全額返金保証付き」と表示されていますが、対象となる条件は同じ箇所に書かれていないため、契約前に確認してください。</li>
          <li><strong>分割払い</strong>：最大60回。分割シミュレーションの実質年率は10.8%で、適用金利は人により異なります。</li>
        </ul>
        <p className="text-xs text-text-muted mb-10">※マジキャリ 特定商取引法に基づく表示・よくある質問・公式サイトの料金表（{CHECKED}確認）。</p>

        <h2>コーチ11人の経歴の内訳</h2>
        <p className="mb-4">公式サイトのコーチ紹介ページに掲載された11人の経歴欄を、当サイトで次のように分類しました。</p>
        <Table
          head={["経歴欄の記載", "人数"]}
          align="lr"
          rows={[
            ["人材会社・人材紹介事業での勤務（キャリアアドバイザー・採用支援など）", "8人"],
            ["人材業界での勤務の記載なし（教育・営業・住宅販売などの経歴）", "3人"],
            ["うち国家資格キャリアコンサルタントの記載", "1人"],
            ["うちコーチングの認定資格（GCS認定コーチ）の記載", "1人"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※マジキャリ コーチ紹介ページ（{CHECKED}確認）。人材業界の勤務の有無は経歴欄の記載だけで判断しています。</p>
        <p className="mb-10">
          公式サイトは、コーチ全員がキャリアアドバイザーや企業人事などキャリア市場に関わる経験を持つとしています。経歴欄で人材業界の勤務を確認できたのは11人中8人で、残る3人も営業・マネジメントや個別のキャリア支援の経験が書かれています。担当コーチは運営側が選ぶ仕組みのため、希望がある場合は初回相談で伝えてください。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>求人は紹介されない</strong>：応募先は自分で探すか、転職エージェントと併用します。無料の転職エージェントの選び方は<Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link>で比べられます。</li>
          <li><strong>実績の数値の時期</strong>：トップページの満足度などの実績の注記は、2019年8月〜2022年10月の期間のものです。</li>
          <li><strong>総額で比べる</strong>：分割払いでは手数料が加わります。他のキャリア支援サービスと比べる際は、入会金・分割手数料を含めた総額で比べてください。</li>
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
                    <li><Link href="/review/kujilabo/" className={link}>クジラボの特徴と公式データ</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判</Link></li>
          <li><Link href="/review/careerspi/" className={link}>キャリスピ（キャリアスクール ミズカラ）の料金と終了予定</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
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
