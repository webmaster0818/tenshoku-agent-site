import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/levtech-direct/" },
  title: "レバテックダイレクトはどんな転職サイト？募集中8,202件の条件別件数とスカウトの仕組みを公式で確認【2026年12月】",
  description:
    "ITエンジニア向けスカウト型転職サイトのレバテックダイレクトを公式情報で確認しました。募集中の求人8,202件のうち、オンライン選考可は5,669件、副業可は2,744件、実務未経験歓迎は441件です。スカウトの仕組み、プロフィールの公開範囲、レバテックキャリアとの違いもまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "レバテックダイレクトはどんな転職サイト？募集中8,202件の条件別件数を確認",
    description: "レバテックダイレクトの募集中求人の条件別件数と、スカウト・プロフィール公開の仕組みを公式情報でまとめています。",
  },
};

const CHECKED = "2026年12月19日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TOTAL = 8202;
const appeal: [string, number][] = [
  ["オンライン選考可", 5669],
  ["新技術に積極的", 4787],
  ["服装自由", 4660],
  ["残業月20時間未満", 4517],
  ["女性エンジニアが活躍中", 3836],
  ["自社サービスあり", 3723],
  ["フレックス制度あり", 3159],
  ["副業可", 2744],
  ["ベンチャー企業", 2329],
  ["上場企業", 1457],
  ["新規立ち上げ", 1391],
  ["面接1回", 1365],
  ["グローバル展開", 950],
  ["裁量労働制あり", 911],
  ["実務未経験歓迎", 441],
  ["ストックオプションあり", 417],
];

const faq = [
  {
    q: "レバテックダイレクトの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。公式サイトには転職前後の年収の事例が掲載されていますが、運営会社が選んで載せたものです。このページでは、公式サイトで公開されている求人の件数と利用条件を当サイトで確認した結果をまとめています。",
  },
  {
    q: "レバテックダイレクトは無料ですか？",
    a: "無料です。公式のよくある質問では、全ての機能を無料で利用できると回答しています。",
  },
  {
    q: "登録した情報は企業にどこまで見られますか？",
    a: "公式のよくある質問では、応募前は年齢・性別・資格・経験職種・経験スキル・希望勤務地など、企業がスカウトを送るか判断するための一部の情報が公開されると説明しています。氏名・メールアドレス・電話番号・現住所を含む全てのプロフィール情報は、求人への応募時か個人情報の開示に同意した場合にのみ公開されます。勤務中の企業などを「ブロック企業」に設定すると、その企業からは検索・閲覧できなくなります。",
  },
  {
    q: "正社員の経験がなくても使えますか？",
    a: "公式のよくある質問では、正社員・契約社員・業務委託など社会人経験のある方が利用できると説明しています。学生の方には、新卒向けのレバテックルーキーを案内しています。",
  },
];

const related: [string, string][] = [
  ["レバテックキャリアの評判", "/review/levtech/"],
  ["レバテックフリーランスの評判", "/review/levtech-freelance/"],
  ["ITエンジニア向け転職エージェント", "/type/it-engineer/"],
  ["LAPRASはどんな転職サービス？", "/review/lapras/"],
  ["ビズリーチのプレミアムステージとは", "/knowledge/bizreach-premium-stage/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["レバテックダイレクト トップページ（特徴・よくある質問）", "https://levtech-direct.jp/"],
  ["レバテックダイレクト 求人検索", "https://levtech-direct.jp/search"],
  ["レバテックダイレクト ヘルプ", "https://levtech-direct.jp/help"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "レバテックダイレクト" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            レバテックダイレクトはどんな転職サイト？募集中8,202件の条件別件数とスカウトの仕組みを確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>レバテックダイレクトは、レバレジーズグループが運営するITエンジニア・デザイナー向けのスカウト型転職サイトです。</strong>キャリアアドバイザーを介さず、企業と直接やり取りして選考を進めます。{CHECKED}に求人検索を確認したところ、募集中の求人は8,202件で、そのうちオンライン選考可が5,669件、副業可が2,744件、実務未経験歓迎が441件でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            自分で求人を探して応募したい方や、企業から直接スカウトを受けたい方に向いています。実務未経験歓迎の求人は募集中の約5%にとどまるため、IT職の実務経験がある方向けのサービスです。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、レバテックダイレクトの公式サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>募集中8,202件の条件別件数</h2>
        <Table
          head={["検索条件（こだわり条件）", "募集中の求人数", "割合"]}
          rows={appeal.map(([n, c]) => [n, `${c.toLocaleString()}件`, `${((c / TOTAL) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、求人検索で各条件を1つずつ指定したときの募集中の求人数（検索結果の件数）を当サイトで転記しました。割合は募集中の8,202件に対する当サイトの計算です。募集を終了した求人を含む掲載総数は21,271件でした。</p>
        <p className="mb-4">
          オンライン選考可の求人が約7割、残業月20時間未満の求人が5割以上を占めています。一方で、実務未経験歓迎は441件（5.4%）で、未経験からIT職を目指す方が使える求人は限られます。
        </p>
        <Table
          head={["検索条件の「年収」に指定した金額", "募集中の求人数"]}
          rows={[
            ["400万円", "8,139件"],
            ["600万円", "6,662件"],
            ["800万円", "3,483件"],
            ["1,000万円", "1,572件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※求人検索の「年収」の条件に各金額を指定したときの件数です。検索条件がどの年収の値（下限・上限）を基準にしているかは公式サイトに記載がないため、目安としてご覧ください。</p>

        <h2>スカウトと選考の仕組み</h2>
        <Table
          right={false}
          head={["項目", "公式サイトの説明"]}
          rows={[
            ["スカウト", "企業が1通ずつ選んで送信。全スカウトメールの95%が面接・面談確約のスカウト（2026年1〜3月実績）"],
            ["応募", "求人ページのフォームから企業に直接応募。志望動機などのメッセージも送信可"],
            ["面接・面談の調整", "マイページのメッセージ画面で企業と直接やり取り"],
            ["検索できる条件", "約60の職種、90のスキル。副業可・リモートワーク可などの条件"],
            ["企業情報", "専門チームが企業を取材し、開発環境やエンジニア組織の情報を掲載"],
            ["料金", "全ての機能が無料"],
          ]}
        />
        <p className="mb-10">
          レバテックダイレクトは、キャリアアドバイザーによる求人紹介や面接対策を受けるサービスではありません。公式のよくある質問では、キャリアアドバイザーに相談したい方には同じグループの<Link href="/review/levtech/" className={link}>レバテックキャリア</Link>を、フリーランスの案件を探す方には<Link href="/review/levtech-freelance/" className={link}>レバテックフリーランス</Link>を案内しています。
          自分のペースで求人を探しながら、書類添削などの支援も受けたい場合は、エージェント型のサービスと併用する方法があります。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
