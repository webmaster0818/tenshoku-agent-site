import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/job-draft/" },
  title: "転職ドラフトの評判は？公式の開催結果で2026年の平均提示年収は821万〜883万円・1回の参加者は約530〜790人【全回の数字を集計】",
  description:
    "転職ドラフトの評判を確かめるために、公式サイトの開催結果（2026年1月〜11月の月次回・ハイクラス回）を集計しました。参加人数・参加社数・総指名数・平均提示年収の推移、提示年収90%ルールなどのスカウトルール、利用料金と運営会社を、公式の記載にもとづいて解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職ドラフトの評判は？公式の開催結果を全回集計",
    description: "公式の開催結果とスカウトルールから、転職ドラフトの仕組みと実績を確認しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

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

// 転職ドラフト「開催結果」（job-draft.jp/scout/festivals）2026年の月次回：[回, 参加人数, 参加社数, 総指名数, 平均提示年収(万円), 中央提示年収(万円)]
const ROUNDS_2026: [string, number, number, number, number, number][] = [
  ["11月回", 765, 231, 2417, 873, 850],
  ["10月回", 742, 229, 2524, 883, 850],
  ["9月回", 716, 238, 2519, 865, 840],
  ["8月回", 665, 235, 2732, 872, 850],
  ["7月回", 697, 236, 2548, 866, 850],
  ["6月回", 788, 250, 2642, 839, 800],
  ["5月回", 714, 256, 2932, 840, 800],
  ["4月回", 602, 250, 2908, 827, 800],
  ["3月回", 658, 248, 3068, 834, 804],
  ["2月回", 528, 237, 2884, 849, 800],
  ["1月回", 537, 235, 2800, 821, 800],
];
// 同ページの月次回を暦年ごとに当サイトで集計（2026年は1〜11月の11回、ほかは12回）
const YEARLY: [string, number, number, number, string, number][] = [
  ["2022年", 504, 253, 2222, "4.41", 717],
  ["2023年", 652, 241, 2004, "3.07", 743],
  ["2024年", 606, 238, 1975, "3.26", 764],
  ["2025年", 546, 239, 2290, "4.19", 802],
  ["2026年", 674, 240, 2725, "4.04", 852],
];
// ハイクラス回
const HIGH: [string, number, number, number, number, number][] = [
  ["第7回（2026年11月）", 321, 182, 1079, 1137, 1100],
  ["第6回（2026年6月）", 249, 211, 869, 1134, 1100],
  ["第5回（2025年）", 201, 185, 897, 1128, 1100],
  ["第4回（2025年）", 182, 182, 723, 1106, 1100],
];

const faq = [
  { q: "転職ドラフトの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。代わりに公式サイトの開催結果を集計すると、2026年の月次回（1〜11月）は1回あたり参加人数528〜788人、参加社数229〜256社、平均提示年収は821万〜883万円でした。参加人数1人あたりの総指名数は単純計算で3.2〜5.5件です。" },
  { q: "転職ドラフトは無料ですか？", a: "運営会社の「人材紹介サービス取扱職種の範囲等についての明示」に「求職者からの手数料については、一切徴収いたしません」とあります。手数料は求人企業が負担する仕組みです。" },
  { q: "転職ドラフトの提示年収は内定時に下がりますか？", a: "スカウトルールの「提示年収90%ルール」で、内定年収が指名時の提示年収の90%を下回ることは禁止されています。提示年収は面談などを経て上下することがあり、上がる分には問題ないとされています。" },
  { q: "転職ドラフトに現在の年収は公開されますか？", a: "公式サイトでは「現年収は企業に公開していません」としています。スカウトルールでも、企業が現年収や希望年収を聞けるのは提示年収より内定年収を上げることを検討している場合に限られ、内定前に源泉徴収票の提出を求めることは禁止されています。" },
  { q: "転職ドラフトの運営会社はどこですか？", a: "東京証券取引所に上場している株式会社リブセンスです。同社は求人サイト「マッハバイト」や転職口コミサイト「転職会議」も運営しています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "転職ドラフト 公式サイト", url: "https://job-draft.jp/" },
  { label: "転職ドラフトスカウト（利用ユーザーデータ・ご利用の流れ）", url: "https://job-draft.jp/scout" },
  { label: "転職ドラフト 開催結果（全回の参加人数・参加社数・総指名数・提示年収）", url: "https://job-draft.jp/scout/festivals" },
  { label: "転職ドラフト スカウトルール", url: "https://job-draft.jp/scout/rule" },
  { label: "転職ドラフト スケジュール", url: "https://job-draft.jp/scout/schedule" },
  { label: "転職ドラフト 人材紹介サービス取扱職種の範囲等についての明示", url: "https://job-draft.jp/job_categories_scope" },
  { label: "株式会社リブセンス 公式サイト", url: "https://www.livesense.co.jp" },
];

const man = (n: number) => `${n.toLocaleString("ja-JP")}万円`;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "転職ドラフトの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">転職ドラフトの評判は？公式の開催結果で2026年の平均提示年収は821万〜883万円・1回の参加者は約530〜790人【全回の数字を集計】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "821万〜883万円", l: "平均提示年収（2026年の月次回）" },
              { v: "528〜788人", l: "1回の参加人数（2026年の月次回）" },
              { v: "229〜256社", l: "1回の参加社数（2026年の月次回）" },
              { v: "90%", l: "内定年収の下限（提示年収に対する割合）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">転職ドラフトは、株式会社リブセンスが運営する<strong>ITエンジニア向けのスカウト型転職サービス</strong>です。登録したレジュメを審査に通すと、企業から<strong>年収とミッションが書かれた「指名」</strong>が届きます。公式の開催結果では、2026年の月次回の平均提示年収は821万〜883万円で、2022年（年平均717万円）から毎年上がっています。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの開催結果・スカウトルール・スケジュールを{CHECKED}に確認し、数値は当サイトで集計しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>転職ドラフトの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社リブセンス（東京都港区）"],
            ["対象", "ITエンジニア（公式サイトの表記「IT/Webエンジニアのための転職サービス」）"],
            ["サービス", "転職ドラフトスカウト（企業からの指名）、転職ドラフトエージェント（キャリア相談）"],
            ["求職者の利用料金", "無料（「求職者からの手数料については、一切徴収いたしません」）"],
            ["利用企業", "「常時240社以上」（独自の基準を満たした企業のみ）"],
            ["累計の実績", "累計利用人数10,367人・累計スカウト数122,925指名（2016年1月〜2024年12月）"],
            ["雇用形態", "正社員または業務委託のみ（契約社員・アルバイトでの雇用契約は禁止）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※転職ドラフト公式サイト、転職ドラフトスカウト、スカウトルール、人材紹介サービス取扱職種の範囲等についての明示（{CHECKED}確認）。</p>

        <h2>2026年の開催結果（月次回）</h2>
        <Table
          head={["回", "参加人数", "参加社数", "総指名数", "平均提示年収", "中央提示年収", "1人あたり指名数"]}
          align="lrrrrrr"
          rows={ROUNDS_2026.map(([k, p, c, n, a, m]) => [k, `${p}人`, `${c}社`, `${n.toLocaleString("ja-JP")}件`, man(a), man(m), `${(n / p).toFixed(1)}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※転職ドラフト「開催結果」（{CHECKED}確認）。1人あたり指名数は総指名数÷参加人数の当サイト計算で、指名を受けなかった参加者を含む単純平均です。12月回（12月14日〜25日）は確認時点で開催中のため含みません。</p>
        <p className="mb-10">
          2026年の月次回は、1回あたり528〜788人が参加し、229〜256社が指名を出しています。平均提示年収は1月回の821万円から10月回の883万円まで、中央提示年収は800万〜850万円です。
          参加人数1人あたりの総指名数は、1〜2月回の5件台から、参加人数が増えた9〜11月回は3件台に下がっています。公式サイトは「利用者の平均指名数11.9件」とも掲載していますが、集計の対象（指名を受けた人に限るかなど）が開催結果とは異なる可能性があり、当サイトでは定義を確認できませんでした。
        </p>

        <h2>年ごとの推移（月次回の集計）</h2>
        <Table
          head={["年", "参加人数（平均）", "参加社数（平均）", "総指名数（平均）", "1人あたり指名数", "平均提示年収（各回の平均）"]}
          align="lrrrrr"
          rows={YEARLY.map(([y, p, c, n, r, a]) => [y, `${p}人`, `${c}社`, `${n.toLocaleString("ja-JP")}件`, `${r}件`, man(a)])}
        />
        <p className="text-xs text-text-muted mb-4">※転職ドラフト「開催結果」の月次回を暦年ごとに当サイトで集計（2026年は1〜11月の11回、ほかは各12回）。ハイクラス回・特別回は含みません。平均提示年収は各回の値の単純平均です。</p>
        <p className="mb-10">
          参加社数は毎年240社前後で大きく変わっていない一方、平均提示年収は2022年の717万円から2026年の852万円まで、4年で約135万円上がっています。
          提示年収は参加者の経歴によっても変わるため、この上昇がすべて企業の評価の変化によるものとは言い切れませんが、同じ仕組みで集計された公式の数字として、相場の目安に使えます。
        </p>

        <h2>ハイクラス回の開催結果</h2>
        <Table
          head={["回", "参加人数", "参加社数", "総指名数", "平均提示年収", "中央提示年収"]}
          align="lrrrrr"
          rows={HIGH.map(([k, p, c, n, a, m]) => [k, `${p}人`, `${c}社`, `${n.toLocaleString("ja-JP")}件`, man(a), man(m)])}
        />
        <p className="text-xs text-text-muted mb-4">※転職ドラフト「開催結果」・スケジュール（{CHECKED}確認）。第6回は2026年6月9日〜16日、第7回は11月4日〜11日の開催です。</p>
        <p className="mb-10">
          月次回とは別に、年に数回「ハイクラス回」が開かれています。2026年の2回は平均提示年収が1,134万円・1,137万円、中央提示年収はいずれも1,100万円で、月次回より約300万円高い水準です。ハイクラス回には別のスカウトルールが定められている場合があると、スカウトルールに書かれています。
        </p>

        <h2>スカウトルールで決まっていること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "提示年収90%ルール", d: "内定年収が、指名時の提示年収の90%を下回ることは禁止されています。提示年収は「内定時に無条件で支給確約できるもの」に限られ、固定残業代や理論賞与を含める場合は明記することになっています。" },
            { t: "現年収を聞くことの制限", d: "企業が現年収・希望年収を聞けるのは、提示年収より内定年収を上げることを検討している場合だけです。内定前に源泉徴収票の提出を求めることも禁止されています。" },
            { t: "選考の場を最低1回設ける", d: "ユーザーが選考を希望した場合、企業は「選考」と明示した面談・面接の場を最低1回以上設定します。企業は書類選考を通過したと判断した人にだけ指名を送るため、選考途中での書類選考は禁止されています。" },
            { t: "テンプレート文の禁止", d: "公式サイトでは「テンプレート文・一括スカウト送信をシステムで完全禁止」とし、指名には「なぜこのミッションをあなたに任せたいのか」が書かれると説明しています。" },
            { t: "指名エントリーの期間", d: "指名エントリーから10日間は設定を変更できず、30日後に自動で未エントリーに戻ります。続けて指名を受けたい場合は設定の変更が必要です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>指名は開催期間にまとめて届く</strong>：月次回は2週間ほどの開催期間に指名が届く仕組みです。参加受付・審査申請は開催当日の9時59分までで、それ以降は次回のエントリーになります。2026年12月回は12月14日〜25日、確認時点の公式サイトでは次の指名開始は2027年1月6日以降と案内されています。</li>
          <li><strong>レジュメの審査がある</strong>：審査を通過するとレジュメが企業に公開されます。専門チームによるレビューとフィードバックが無料で受けられます。</li>
          <li><strong>エンジニア以外の職種には向かない</strong>：サービスの対象はITエンジニアです。営業職や事務職の転職には、総合型のサービスを使うのが現実的です。</li>
          <li><strong>年収アップの実績の範囲</strong>：「93%の人が平均160万円の年収アップ」は、2024年1〜12月に転職ドラフトスカウトを通じて内定承諾した人のうち年収が上がった人の比率と平均額（業務委託を除く）です。利用者全体の平均ではありません。</li>
        </ul>

        <h2>ほかのエンジニア向けスカウトサービスとの比較</h2>
        <p className="mb-10">
          ITエンジニア向けのスカウト型サービスには、<Link href="/review/levtech-direct/" className={link}>レバテックダイレクト</Link>や<Link href="/review/lapras/" className={link}>LAPRAS</Link>、企業と直接やり取りする<Link href="/review/green/" className={link}>Green</Link>もあります。
          転職ドラフトは、指名の時点で年収が提示され、その90%が内定時の下限になる点が特徴です。年収の水準を先に知りたい人に向いています。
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
          <li><Link href="/review/levtech-direct/" className={link}>レバテックダイレクトの評判</Link></li>
          <li><Link href="/review/lapras/" className={link}>LAPRASの評判</Link></li>
          <li><Link href="/review/green/" className={link}>Greenの評判</Link></li>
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
