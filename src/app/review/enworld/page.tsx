import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/enworld/" },
  title: "エンワールドはどんな転職エージェント？公開求人1,329件の内訳と厚労省の就職者数1,330人を一次情報で確認【2026年12月】",
  description:
    "外資系・日系グローバル企業の転職に強いエンワールド・ジャパンの特徴を一次情報で確認しました。公開求人1,329件のうち外資系は940件、英語必須は847件、年収800万円以上は659件です。厚生労働省の人材サービス総合サイトの就職者数、公式FAQの利用条件もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "エンワールドはどんな転職エージェント？公開求人1,329件の内訳と厚労省の就職者数を確認",
    description: "エンワールドの公開求人の内訳（外資系・英語・年収・ジョブレベル）と、厚生労働省に公表された就職者数をまとめています。",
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

const faq = [
  {
    q: "エンワールドの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。公式サイトには利用者の声が掲載されていますが、運営会社が選んで載せたものです。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは令和7年度の就職者数が1,330人（すべて無期雇用）と公表されています。",
  },
  {
    q: "英語が得意でなくても利用できますか？",
    a: `公式のよくある質問では、英語不問の案件から英語を活かせる案件まで扱っているため登録できると回答しています。${CHECKED}に当サイトで公開求人を確認したところ、1,329件のうち「英語必須」が847件、「英語力歓迎」が176件、「英語力不問」が283件でした。英語必須の求人が6割以上を占めています。`,
  },
  {
    q: "エンワールドは無料で使えますか？年齢制限はありますか？",
    a: "公式のよくある質問では、転職希望者は無料で利用でき、求人企業から受け取るコンサルティング料金で運営していると説明しています。年齢の制限は設けていないものの、保有している求人の条件によっては紹介が難しい場合があると案内されています。",
  },
  {
    q: "登録したら必ず求人を紹介してもらえますか？",
    a: "必ずではありません。公式のよくある質問では、紹介可能な案件がある場合は5営業日以内に担当コンサルタントから連絡すると説明しており、案件の状況によっては紹介できない場合があると書かれています。職務経歴書の作成や添削だけのサービスは提供していません。",
  },
];

const related: [string, string][] = [
  ["外資系に強い転職エージェントの比較", "/knowledge/gaishi-agent/"],
  ["JACリクルートメントの評判", "/review/jac/"],
  ["エン エージェントの評判", "/review/en-agent/"],
  ["ハイクラス向け転職エージェント", "/type/high-class/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["厚生労働省 人材サービス総合サイト（職業紹介事業の検索・許可番号13-ユ-010605）", "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010"],
  ["エンワールド 求人検索", "https://jobs.enworld.com/s/?language=ja"],
  ["エンワールド 会社概要", "https://www.enworld.com/company/corporate-profile/"],
  ["エンワールドが選ばれる理由", "https://www.enworld.com/candidates/reason/"],
  ["エンワールド よくあるご質問", "https://www.enworld.com/contact/faq/"],
  ["エンワールド 転職後の年間感情ステータス（入社後フォローアップアンケート）", "https://www.enworld.com/candidates/es-yearlystatus/"],
];

const mhlw = [
  ["令和2年度", 1441, 1392, 37, 1355],
  ["令和3年度", 1509, 1473, 32, 1441],
  ["令和4年度", 1287, 1257, 48, 1209],
  ["令和5年度", 1374, 1374, 16, 1358],
  ["令和6年度", 1239, 1239, 26, 1213],
] as const;

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "エンワールド" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            エンワールドはどんな転職エージェント？公開求人1,329件の内訳と厚労省の就職者数を一次情報で確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>エンワールド・ジャパンは、外資系企業と日系グローバル企業のミドル〜エグゼクティブ層の転職を中心に扱う転職エージェントです。</strong>{CHECKED}に公開求人を確認したところ、1,329件のうち外資系企業が940件、年収800万円以上の求人が659件、英語必須の求人が847件でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が1,330人（すべて無期雇用）と公表されています。英語を使う仕事や年収の高い求人を探している方に向いている一方で、エントリーレベルの公開求人はほとんどありません。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、厚生労働省の人材サービス総合サイトとエンワールドの公式サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>公開求人1,329件の内訳</h2>
        <Table
          head={["区分", "求人数"]}
          rows={[
            ["外資系", "940件"],
            ["日系", "372件"],
            ["年収800万円以上", "659件"],
            ["年収1,000万円以上", "429件"],
            ["英語必須", "847件"],
            ["英語力歓迎", "176件"],
            ["英語力不問", "283件"],
            ["リモートワーク可", "637件"],
            ["フレックス勤務", "598件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、エンワールドの求人検索（jobs.enworld.com）に表示された「該当求人数：1,329」と、絞り込み条件ごとの件数を当サイトで転記しました。企業形態・言語の区分は、区分の付いていない求人があるため合計が1,329件になりません。</p>
        <Table
          head={["ジョブレベル", "求人数"]}
          rows={[
            ["エントリーレベル", "1件"],
            ["スタッフ", "197件"],
            ["ミドル〜シニアレベル", "686件"],
            ["マネージャー", "370件"],
            ["ディレクター", "76件"],
            ["エグゼクティブ", "8件"],
          ]}
        />
        <p className="mb-10">
          公開求人の中心はミドル〜シニアレベルとマネージャーで、合わせて1,056件です。エントリーレベルは1件のみで、社会人経験の浅い方が紹介を受けられる求人は限られます。業界別では日用品・化粧品が101件、医薬品が86件、医療機器が84件などで、メーカーや医療・ヘルスケアの外資系企業の求人も多く掲載されています。
          英語必須の求人が6割以上を占めるため、英語を使う業務経験がある方ほど選択肢が広がります。
        </p>

        <h2>厚生労働省に公表されている就職者数</h2>
        <p>許可番号13-ユ-010605（東京都中央区の事業所）の公表値です。</p>
        <Table
          head={["情報登録年度", "就職者数（4か月以上の有期・無期）", "うち無期雇用", "6か月以内の離職者", "離職したか判明しない人"]}
          rows={[
            ...mhlw.map(([y, a, b, c, d]) => [y, `${a.toLocaleString()}人`, `${b.toLocaleString()}人`, `${c}人`, `${d.toLocaleString()}人`]),
            ["令和7年度", "1,330人", "1,330人", "未掲載", "未掲載"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※離職者と「離職したか判明しない人」は、無期雇用で就職した人のうち就職後6か月以内の状況です。令和7年度の離職の欄は{CHECKED}時点で「-」と表示されていました。</p>
        <p className="mb-10">
          就職者数は各年度1,200〜1,500人台で推移しています。一方で、無期雇用で就職した人の大半が「離職したか判明しない人」に計上されているため、6か月以内の離職の割合はこの数値から計算できません。
          手数料実績率の欄も掲載されていませんでした。同じハイクラス層を扱う<Link href="/review/fortna/" className={link}>フォルトナ</Link>は、離職の有無が判明しない人を0人と公表しています。
        </p>

        <h2>会社の概要と利用条件</h2>
        <Table
          right={false}
          head={["項目", "公式サイトの記載"]}
          rows={[
            ["運営会社", "エンワールド・ジャパン株式会社（社員数292人・2025年4月現在）"],
            ["拠点", "東京本社（中央区京橋）・大阪オフィス・名古屋オフィス"],
            ["取引先", "日本国内にある外資系企業の約87%以上と取引"],
            ["コンサルタント", "日本を含む27の国籍にまたがるチーム。業界・職種別の専門チームが担当"],
            ["費用", "転職希望者は無料（求人企業からのコンサルティング料金で運営）"],
            ["年齢制限", "なし（保有求人の条件により紹介が難しい場合あり）"],
            ["登録後の連絡", "紹介可能な案件がある場合、5営業日以内に担当コンサルタントから連絡"],
            ["書類添削のみの利用", "提供なし（推薦時に応募先に合わせて助言）"],
          ]}
        />
        <p className="mb-4">
          エンワールドは入社後1年間のフォローアップアンケートを行っており、公式サイトでは転職者の84.6%が「転職後の業務に慣れた」、78.6%が「前向きに働いている」と回答した結果を公表しています。回答者数や調査期間は記載されていないため、目安として参考にしてください。
        </p>
        <p className="mb-10">
          親会社のエン株式会社の有価証券報告書では、エン エージェントとエンワールドを合わせた「エージェント」の売上高が108億52百万円（2026年3月期）と開示されています（<Link href="/review/en-agent/" className={link}>エン エージェントの解説</Link>で紹介）。
          外資系に強いほかのエージェントとの比較は、<Link href="/knowledge/gaishi-agent/" className={link}>外資系に強い転職エージェントの比較</Link>で確認できます。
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
