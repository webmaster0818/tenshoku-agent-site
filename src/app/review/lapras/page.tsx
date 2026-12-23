import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/lapras/" },
  title: "LAPRASはどんな転職サービス？公開求人1,383件の年収・勤務地を集計し、スコアとスカウトの仕組みを公式で確認【2026年12月】",
  description:
    "ITエンジニア向けのスカウト型転職サービスLAPRASを、公式サイト・ヘルプ・厚生労働省の公開データで確認しました。公開求人1,383件を集計すると、年収の下限の中央値は700万円、上限の中央値は1,200万円でした。スコアの仕組みや退会方法もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "LAPRASはどんな転職サービス？公開求人1,383件の年収・勤務地を集計",
    description: "LAPRASの公開求人の年収・勤務地と、ポートフォリオ・スコア・スカウトの仕組みを公式情報で確認しました。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";
const N = 1383;
const NY = 1332; // 年収表記の求人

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

// 年収表記1,332件の下限・上限の分布（当サイト集計）
const BANDS: [string, number, number][] = [
  ["400万円未満", 14, 0],
  ["400〜599万円", 330, 12],
  ["600〜799万円", 570, 136],
  ["800〜999万円", 314, 233],
  ["1,000〜1,499万円", 100, 614],
  ["1,500万円以上", 4, 337],
];

const MHLW: [string, number, string][] = [
  ["令和4年度", 9, "0人"],
  ["令和5年度", 14, "0人"],
  ["令和6年度", 118, "1人"],
  ["令和7年度", 151, "1人"],
];

const faq = [
  {
    q: "LAPRASの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。このページでは、LAPRASの公開求人の内容と、公式ヘルプに書かれた仕組み、厚生労働省の人材サービス総合サイトの公開値を当サイトで確認した結果をまとめています。",
  },
  {
    q: "LAPRASは無料ですか？",
    a: "求職者は無料です。公式トップでは新規登録を無料と表示しており、職業安定法に基づく明示のページでは求職者から手数料を受け取らないと記載しています。",
  },
  {
    q: "登録していないのにLAPRASにプロフィールがあるのはなぜですか？",
    a: "公式ヘルプでは、LAPRASはインターネット上に一般公開されている情報（GitHubなど）からポートフォリオを作成する仕組みで、登録していない人のポートフォリオも作成されると説明しています。GitHubのプライベートリポジトリは対象外です。掲載を止めたい場合は、未登録の人向けのオプトアウト申請フォームがあります。",
  },
  {
    q: "今の勤務先に見られないようにできますか？",
    a: "公開範囲の設定で「ブロック企業」に登録すると、その企業からは検索やプロフィールの閲覧ができなくなると公式ヘルプで説明されています。退会（オプトアウト申請）するとアカウントは削除されますが、GitHubなどの公開情報を見た企業から直接連絡が来ることまでは防げないと書かれています。",
  },
];

const related: [string, string][] = [
  ["レバテックダイレクトはどんな転職サイト？", "/review/levtech-direct/"],
  ["Green（グリーン）の評判", "/review/green/"],
  ["転職ドラフトの評判（年収つき指名）", "/review/job-draft/"],
  ["レバテックキャリアの評判", "/review/levtech/"],
  ["ITエンジニア向け転職エージェント", "/type/it-engineer/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["LAPRAS トップページ（機能・登録ユーザー数）", "https://lapras.com/"],
  ["LAPRAS サイトマップ（求人詳細ページの一覧）", "https://lapras.com/sitemap.xml"],
  ["LAPRAS ヘルプ ポートフォリオの作成と退会（オプトアウト）", "https://talent-help.lapras.com/ja/articles/2853116"],
  ["LAPRAS ヘルプ 技術力スコアについて", "https://talent-help.lapras.com/ja/articles/2867310"],
  ["LAPRAS ヘルプ 求人への応募について", "https://talent-help.lapras.com/ja/articles/4541737"],
  ["LAPRAS ヘルプ ブロック企業の設定", "https://talent-help.lapras.com/ja/articles/3401907"],
  ["LAPRAS ヘルプ LAPRAS経由で転職した後の表示", "https://talent-help.lapras.com/ja/articles/9202524"],
  ["LAPRAS株式会社 会社概要", "https://corp.lapras.com/company/"],
  ["LAPRAS株式会社 職業安定法に基づく明示", "https://corp.lapras.com/job-category/"],
  ["LAPRAS 企業向けサイト（導入社数）", "https://scout.lapras.com/"],
  ["厚生労働省 人材サービス総合サイト（許可番号 13-ユ-308293 で検索）", "https://jinzai.hellowork.mhlw.go.jp/"],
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
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "LAPRAS" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            LAPRASはどんな転職サービス？公開求人1,383件の年収・勤務地を集計し、スコアとスカウトの仕組みを公式で確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>LAPRAS（ラプラス）は、LAPRAS株式会社が運営するITエンジニア向けのスカウト型転職サービスです。</strong>GitHubや技術記事などインターネット上の公開情報からポートフォリオを作り、スコアで技術力を示したうえで、企業からスカウトを受けます。求職者は無料です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            {CHECKED}に公開求人のうち{N.toLocaleString()}件を当サイトで集計したところ、<strong>年収の下限の中央値は700万円、上限の中央値は1,200万円</strong>で、勤務地の住所に東京都を含む求人が約9割でした。
            GitHubや技術ブログなどで発信している経験者のエンジニアで、首都圏の高年収の求人を探す方に向いています。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、LAPRASの公式サイト・公式ヘルプ・厚生労働省の人材サービス総合サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>公開求人1,383件の集計</h2>
        <p className="mb-4">
          LAPRASの求人一覧はログインしないと見られないため、公式サイトマップに載っている求人詳細ページ2,467件のうち、先頭から{N.toLocaleString()}件のページに埋め込まれた求人情報（構造化データ）を当サイトで取得して集計しました。
        </p>
        <Table
          head={["項目", "集計結果"]}
          rows={[
            ["掲載企業数", "276社"],
            ["雇用形態", "正社員1,355件・業務委託24件・その他4件"],
            ["給与の表記", "年収1,332件・月額34件・時給17件"],
            ["年収の下限（中央値）", "700万円"],
            ["年収の上限（中央値）", "1,200万円"],
            ["年収の上限が1,000万円以上", "951件（年収表記の71.4%）"],
            ["勤務地の住所に東京都を含む", "1,270件（91.8%）"],
            ["求人名に「リモート」を含む", "365件（うち「フルリモート」「完全リモート」215件）"],
          ]}
        />
        <Table
          head={["年収の区分", "下限がこの区分", "上限がこの区分"]}
          rows={BANDS.map(([k, a, b]) => [k, `${a}件`, `${b}件`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※LAPRASの求人詳細ページ（{CHECKED}取得・当サイト集計）。サイトマップの並び順の先頭から取得したもので、無作為に選んだものではありません。全2,467件のうち残りの1,084件は集計に含めていません。年収の区分は年収表記の{NY.toLocaleString()}件が対象です。リモートの件数は求人名だけで数えたため、実際にリモート勤務ができる求人より少ない可能性があります。
        </p>
        <p className="mb-10">
          年収の下限は600〜799万円が570件で最も多く、上限は1,000〜1,499万円が614件で最も多くなっています。下限が400万円未満の求人は14件だけで、実務経験のあるエンジニア向けの求人が中心です。
          職種名ではWebアプリケーションエンジニアやバックエンドエンジニアが多く、プロダクトマネージャーやSRE、テックリードの求人も並んでいます。
        </p>

        <h2>ポートフォリオ・スコア・スカウトの仕組み</h2>
        <Table
          right={false}
          head={["項目", "公式サイト・ヘルプの説明"]}
          rows={[
            ["ポートフォリオ", "GitHub・X・Qiita・note・Zenn・connpass などの公開情報から自動で作成。登録していない人の分も作成される（オプトアウト申請で停止可）"],
            ["技術力スコア", "1.0〜5.0。ユーザー全体が平均3.0の分布になるよう付ける。していない活動で減点せず、している活動を加点。計算ロジックはGitHubで公開"],
            ["市場価値スコア", "プロフィールの入力内容をAIが分析し、ユーザーの中での相対位置を5点満点で表示"],
            ["企業とのやり取り", "企業からのスカウトと、求職者からの「興味通知」。転職・副業の両方が対象"],
            ["応募", "職歴と今後やりたいことの記入が必要。選考通過の連絡は通常1週間以内が目安"],
            ["料金", "求職者は無料"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※LAPRAS トップページ・公式ヘルプ（{CHECKED}確認）。</p>
        <p className="mb-10">
          LAPRAS経由で転職すると、入社日から2年間は求人・メッセージ・興味通知が非表示になり、企業からもプロフィールが見えなくなります（2024年4月1日からの仕様・業務委託は対象外）。
          求人紹介や面接対策を担当者から受けたい場合は、エージェント型のサービスと併用する方法があります。
        </p>

        <h2>厚労省に公開している就職者数</h2>
        <Table
          head={["情報登録年度", "就職者", "6か月以内の離職者"]}
          rows={MHLW.map(([y, n, r]) => [y, `${n}人`, r])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-308293・令和8年12月1日現在の表示・{CHECKED}確認）。就職者は4か月以上の有期雇用と無期雇用の合計です。令和5年度以降は「うち無期」が0人と表示される一方、無期雇用のうちの離職者が1人と表示されており、公表値どうしが一致しないため、表の値は同サイトの表示のまま転記しています。
        </p>
        <p className="mb-10">
          就職者は令和5年度の14人から令和6年度118人、令和7年度151人と増えています。令和7年度の手数料実績率は、ソフトウェア開発の技術者で35.0%です。
          公式トップでは約4万人の登録ユーザー、企業向けサイトでは累計1,300社の導入実績と公表していますが、いずれも時点の記載はありません。
        </p>

        <h2>運営会社</h2>
        <p className="mb-10">
          運営会社はLAPRAS株式会社（2016年5月設立）です。会社概要ページでは、所在地を東京都千代田区麹町としています（2026年12月1日に本店を移転と告知）。
          有料職業紹介事業の許可番号は13-ユ-308293、特定募集情報等提供事業の届出番号は51-募-000011です。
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
