import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/careerspi/" },
  title: "キャリスピ（現キャリアスクール ミズカラ）はどんなサービス？2027年4月30日に終了予定・6コースの料金を確認【2026年12月】",
  description:
    "キャリアコーチング「キャリスピ」は、現在「キャリアスクール ミズカラ」の名称で提供され、2027年4月30日（第11期）でサービスを終了すると公式に発表されています。特定商取引法に基づく表記の6コースの料金、プログラムの回数、有効期間、公式の実績値の注記を確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キャリスピ（現キャリアスクール ミズカラ）はどんなサービス？終了予定と料金を確認",
    description: "2027年4月30日の終了予定、6コースの料金、プログラムの回数と有効期間を公式資料で確認しています。",
  },
};

const CHECKED = "2026年12月28日";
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

// 株式会社ミズカラ 特定商取引法に基づく表記「キャリアスクール ミズカラ」販売価格（税込・入会金33,000円を含む）2026年12月28日確認
const COURSES: [string, number, number][] = [
  ["プライマリー", 580800, 666600],
  ["スタンダード", 800800, 886600],
  ["ブレイクスルー", 965800, 1051600],
];
// 2026年11月19日 株式会社ミズカラ「サービス終了のお知らせ」
const CLOSE: [string, string][] = [
  ["キャリア形成自己理解プログラム パーパス", "2026年12月31日（12月16日回）で終了"],
  ["リーダーシップ開発講座 JCC", "2027年3月31日（第9期）"],
  ["キャリアスクール ミズカラ（旧キャリスピ）", "2027年4月30日（第11期）"],
  ["GOAL達成コミュニティ POTENTIAL", "2027年6月30日"],
];

const faq = [
  { q: "キャリスピの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトによると、キャリスピは現在「キャリアスクール ミズカラ」の名称で提供されており、2026年11月19日に、2027年4月30日（第11期）でサービスを終了すると発表されています。料金は入会金込みで580,800円〜1,051,600円（税込）の6コースです。" },
  { q: "キャリスピとキャリアスクール ミズカラは同じサービスですか？", a: "同じサービスです。キャリアスクール ミズカラの公式ページの注記に「キャリアスクール ミズカラ（旧キャリスピ）」と記載されています。運営会社は株式会社ミズカラです。" },
  { q: "今から申し込んでも受講できますか？", a: "サービス終了のお知らせでは、終了までこれまでどおりの品質で提供するとしています。ただし、受講できるのは第11期（2027年4月30日終了）までです。プログラムは約4か月、利用者資格の有効期間はキックオフセッションから5か月のため、申し込む時期によっては期間の途中で終了日を迎えないか、申込前に運営会社へ確認してください。" },
  { q: "クーリングオフや中途解約はできますか？", a: "特定商取引法に基づく表記では、契約書交付日から8日間はクーリングオフができ、その後は所定の手続きで中途解約し、未提供分を「サービス内容説明書」の基準で精算するとしています。一方、有効期間内に自主退会した場合などは受講料を返還しないとも記載されているため、契約前に説明書の精算方法を確認してください。" },
  { q: "無料体験はありますか？", a: "キャリアスクール ミズカラの公式ページでは、約120分の無料コーチングセッション（オンライン）を案内しています。なお、特定商取引法に基づく表記には「体験コーチング（〜約120分×1回）5,500円（税込）」という有料の項目もあり、両者の関係はページ上では説明されていません。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "株式会社ミズカラ「キャリアスクールミズカラ」「パーパス」「JCC」「POTENTIAL」サービス終了のお知らせ（2026年11月19日）", url: "https://mizukara.com/news/toc-service-close/" },
  { label: "キャリアスクール ミズカラ（プログラム構成・実績値の注記・無料体験）", url: "https://mizukara.com/careerschool/" },
  { label: "株式会社ミズカラ 特定商取引法に基づく表記（販売価格・有効期間・クーリングオフ）", url: "https://mizukara.com/law/" },
  { label: "株式会社ミズカラ トップページ", url: "https://mizukara.com/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "キャリスピ（キャリアスクール ミズカラ）" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">キャリスピ（現キャリアスクール ミズカラ）はどんなサービス？2027年4月30日に終了予定・6コースの料金を確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2027年4月30日", l: "サービス終了予定（第11期）" },
              { v: "580,800円〜", l: "料金（入会金込み・税込）" },
              { v: "24回", l: "講義8・グループ12・個別4" },
              { v: "5か月", l: "利用者資格の有効期間" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">キャリスピは、株式会社ミズカラが提供する有料のキャリアコーチングで、現在は<strong>「キャリアスクール ミズカラ」</strong>の名称で提供されています。運営会社は2026年11月19日、<strong>2027年4月30日（第11期）でサービスを終了する</strong>と発表しました。料金は入会金込みで<strong>580,800円〜1,051,600円（税込）</strong>の6コースで、約4か月のプログラムを完全オンラインで受講します。</p>
          <p className="text-xs text-text-muted mt-3">運営会社のお知らせ・サービスページ・特定商取引法に基づく表記を{CHECKED}に確認しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["現在の名称", "キャリアスクール ミズカラ（旧キャリスピ）"],
            ["運営会社", "株式会社ミズカラ（運営責任者 山宮健太朗・東京都千代田区内幸町 日比谷国際ビル6階）"],
            ["サービスの形", "キャリアコーチング（求人の紹介ではなく、自己理解・ゴール設定・行動計画を支援）"],
            ["受講方法", "完全オンライン（Zoom・Google Meet等）"],
            ["プログラムの期間", "約4か月（ページ内には「100日間のプログラム」とも記載）"],
            ["利用者資格の有効期間", "1on1キックオフセッションの実施日から5か月"],
            ["支払方法", "銀行振込・クレジットカード・ショッピングクレジット"],
            ["料金以外の費用", "課題図書『自分の変え方』（村岡大樹 著）の購入代金、振込・分割の手数料"],
            ["サービス終了", "2027年4月30日（第11期）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※キャリアスクール ミズカラ公式ページ・特定商取引法に基づく表記（{CHECKED}確認）。</p>

        <h2>2026年12月から2027年にかけて終了する個人向けサービス</h2>
        <p className="mb-4">2026年11月19日のお知らせでは、キャリアスクール ミズカラを含む4つのサービスの終了時期が示されています。このうちパーパスは、お知らせに記載された終了時期（2026年12月31日・12月16日回）を迎えました。</p>
        <Table head={["サービス", "終了時期"]} align="ll" rows={CLOSE} />
        <p className="text-xs text-text-muted mb-4">※株式会社ミズカラ「サービス終了のお知らせ」（2026年11月19日公開・2027年1月1日確認）。</p>
        <p className="mb-10">
          お知らせでは、事業環境の変化と今後のサービス提供体制を勘案した結果と説明し、終了まではこれまでどおりの品質で提供するとしています。キャリアスクール ミズカラは第11期が最後で、有効期間は5か月のため、これから申し込む場合は、受講期間が終了日までに収まるかを確認する必要があります。
          なお、セルフコーチングプログラム「REBOOST」やエグゼクティブコーチングは、このお知らせの対象に含まれていません。
        </p>

        <h2>6コースの料金</h2>
        <Table
          head={["コース", "REBOOSTなし", "REBOOSTあり", "差額"]}
          align="lrrr"
          rows={COURSES.map(([a, x, y]) => [a, yen(x), yen(y), yen(y - x)])}
        />
        <p className="text-xs text-text-muted mb-4">※特定商取引法に基づく表記の販売価格（税込・入会金33,000円を含む・{CHECKED}確認）。差額は当サイトで計算しました。REBOOST付コースは、受講時に満20歳であることが条件です。</p>
        <p className="mb-4">
          REBOOST（2日間の講義）を付けると、どのコースも85,800円高くなります。3つのコースの内容の違いは、確認時点のサービスページと特定商取引法に基づく表記には書かれていませんでした。
        </p>
        <p className="mb-10">
          プログラムは、認知科学にもとづく講義8回、4〜6名のグループセッション12回、同じコーチによるパーソナルセッション4回で構成されると公式ページに記載されています。合計24回で割ると、最も安いプライマリー（REBOOSTなし）でも1回あたり24,200円です（コースごとの回数の違いは不明のため、目安です）。
          ほかの有料キャリアコーチングでは、<Link href="/review/majicari/" className={link}>マジキャリ</Link>の最も安いコースが入会金込みで649,000円です（当サイトの解説・2026年12月27日確認）。
        </p>

        <h2>公式の実績値と注記</h2>
        <p className="mb-4">キャリアスクール ミズカラの公式ページには、次の実績値と注記が掲載されています。</p>
        <Table
          head={["表示", "注記の内容"]}
          align="ll"
          rows={[
            ["体験コーチング受講者数 20,000名", "キャリアスクール ミズカラ（旧キャリスピ）・パーパス・エグゼクティブコーチングの体験セッションの累計（2021年12月〜2026年8月・当社集計）。有料の本コースの受講者数ではない"],
            ["目的が明確になった 83.5%／93.5%", "修了時の自社アンケート（2026年6〜7月・有効回答153件）で上位2つの選択肢を選んだ割合"],
            ["平均年収増加幅 184.8万円／93.3万円", "卒業後アンケートの回答者155件（2026年6・7月）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※キャリアスクール ミズカラ公式ページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          同じページの中に、同じ注記のもとで「83.5%」と「93.5%」、「184.8万円」と「93.3万円」の2通りの数値が表示されていました（表示する画面幅によって切り替わる部分と考えられます）。どちらが最新の値かはページ上で説明されていません。
          また、20,000名は無料体験などを含む体験セッションの人数で、有料コースの受講者数ではないと注記されています。いずれも自社のアンケート・集計で、回答者の主観によるものであり、効果を保証するものではないと記載されています。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>終了日と受講期間</strong>：2027年4月30日で終了します。申し込む期と、有効期間（5か月）の終わりを確認してください。</li>
          <li><strong>解約と返金の条件</strong>：クーリングオフは8日間です。中途解約の精算方法は「サービス内容説明書」に書かれています。</li>
          <li><strong>心身の健康状態の申告</strong>：精神疾患の治療中の方などは、申込時に申告し、担当医師の同意を得る必要があると特定商取引法に基づく表記に記載されています。</li>
          <li><strong>求人の紹介はない</strong>：転職先の紹介を受けたい場合は、無料の転職エージェントとの併用が必要です。有料コーチングの料金の比べ方は<Link href="/review/majicari/" className={link}>マジキャリの解説</Link>も参考にしてください。</li>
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
          <li><Link href="/review/majicari/" className={link}>マジキャリの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
