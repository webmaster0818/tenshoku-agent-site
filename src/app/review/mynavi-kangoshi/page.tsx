import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi-kangoshi/" },
  title: "マイナビ看護師の評判・口コミは？みん評116件の点数の内訳と、公式の求人58,535件の県別件数・平均年収を集計【2026年12月】",
  description:
    "マイナビ看護師の評判を、みん評の点数付き口コミ116件の内訳、公式サイトの声、厚生労働省の公開データで確認しました。47都道府県の求人件数と正社員求人の平均年収、電話連絡や担当変更の方法も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビ看護師の評判・口コミは？みん評の点数の内訳と、県別の求人件数・平均年収を集計",
    description: "みん評の点数の内訳と、47都道府県の公開求人・平均年収、厚労省の公開データを当サイトで集計しました。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// align：列ごとの寄せ（l＝左・r＝右）
function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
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

// 公式サイトの都道府県別ページ（/r/pr_◯◯/）の「看護師求人は◯件募集中」と「正社員求人の平均年収」
const PREF: [string, number, number][] = [
  ["大阪府", 5586, 440.4],
  ["愛知県", 5049, 435.4],
  ["神奈川県", 4957, 455.1],
  ["東京都", 4844, 481.2],
  ["北海道", 3915, 433.2],
  ["埼玉県", 3157, 429.9],
  ["兵庫県", 2556, 439.5],
  ["千葉県", 1775, 451.9],
  ["静岡県", 1691, 449.1],
  ["福岡県", 1678, 400.0],
  ["京都府", 1644, 442.4],
  ["広島県", 1523, 408.4],
  ["群馬県", 1489, 388.6],
  ["茨城県", 1446, 407.7],
  ["岐阜県", 1265, 420.7],
  ["岡山県", 1170, 398.5],
  ["三重県", 964, 422.9],
  ["栃木県", 943, 392.4],
  ["新潟県", 912, 434.9],
  ["愛媛県", 762, 398.6],
  ["奈良県", 729, 436.7],
  ["熊本県", 713, 382.9],
  ["宮城県", 713, 449.6],
  ["鹿児島県", 712, 396.5],
  ["長野県", 672, 406.5],
  ["福島県", 632, 401.9],
  ["滋賀県", 573, 436.5],
  ["山口県", 513, 389.4],
  ["石川県", 475, 410.3],
  ["長崎県", 454, 392.9],
  ["大分県", 432, 407.3],
  ["沖縄県", 398, 397.5],
  ["香川県", 396, 416.1],
  ["岩手県", 393, 450.9],
  ["和歌山県", 390, 439.8],
  ["富山県", 378, 416.8],
  ["福井県", 312, 401.1],
  ["山形県", 299, 444.1],
  ["佐賀県", 272, 383.5],
  ["徳島県", 271, 411.6],
  ["宮崎県", 263, 384.2],
  ["青森県", 255, 391.2],
  ["秋田県", 220, 430.6],
  ["山梨県", 220, 446.9],
  ["島根県", 216, 415.9],
  ["高知県", 175, 426.7],
  ["鳥取県", 133, 474.5]
];
const TOTAL = PREF.reduce((a, b) => a + b[1], 0); // 58,535
const byPay = [...PREF].sort((a, b) => b[2] - a[2]);

// みん評の全14ページに表示された点数を当サイトで数えた件数
const STAR: [string, number][] = [["5点", 9], ["4点", 5], ["3点", 3], ["2点", 17], ["1点", 82]];
const STAR_N = STAR.reduce((a, b) => a + b[1], 0); // 116

// 人材サービス総合サイト 13-ユ-080554（株式会社マイナビ全体）[年度, 無期雇用の就職者, 6か月以内の離職者, 判明せず]
const MHLW: [string, number, number, number][] = [
  ["令和2年度", 20687, 2357, 3851],
  ["令和3年度", 24903, 2619, 5530],
  ["令和4年度", 33382, 2856, 5667],
  ["令和5年度", 33368, 1152, 6106],
  ["令和6年度", 27895, 3306, 5169],
];

const faq: { q: string; a: string }[] = [
  {
    "q": "マイナビ看護師の評判は悪いですか？",
    "a": "みん評では、点数付きの116件のうち1点が82件（70.7%）と低い評価が多くなっています（2026年12月21日・当サイト集計）。担当者の対応や電話の多さへの不満が見られます。一方、公式サイトやアプリの評価は高めです。口コミサイトの投稿は利用者全体の割合を示すものではないため、連絡方法を指定したうえで、担当者が合うかどうかを自分で確かめることをおすすめします。"
  },
  {
    "q": "マイナビ看護師の電話を減らす方法はありますか？",
    "a": "公式サイトに回数の決まりは書かれていません。登録直後に希望の連絡手段と時間帯を伝え、改善しない場合は担当者の変更や退会を申し出る方法があります。退会すると、マイナビ看護師からの連絡はなくなると案内されています。"
  },
  {
    "q": "マイナビ看護師の求人数は何件ですか？",
    "a": "2026年12月21日に公式サイトの都道府県別ページを確認したところ、47都道府県の合計は58,535件でした。最も多いのは大阪府の5,586件、最も少ないのは鳥取県の133件です。"
  },
  {
    "q": "マイナビ看護師は本当に無料ですか？",
    "a": "無料です。公式サイトでは、医療機関や企業が支払う紹介手数料で運営しており、登録から就職まで求職者から費用を受け取ることはないと説明しています。"
  },
  {
    "q": "新卒でも使えますか？",
    "a": "マイナビ看護師は転職を支援するサービスで、公式サイトには、新卒の方や初めて就職する方に向けた別の案内が用意されています。"
  }
];

const related: [string, string][] = [
  [
    "看護師の転職サイトの比較",
    "/industry/nurse/"
  ],
  [
    "看護roo!転職の評判",
    "/review/kangoroo/"
  ],
  [
    "看護師から看護師以外への転職",
    "/knowledge/kangoshi-igai-tenshoku/"
  ],
  [
    "マイナビ転職エージェントの評判",
    "/review/mynavi/"
  ],
  [
    "転職サービス解説一覧",
    "/review/"
  ]
];

const sources: [string, string][] = [
  [
    "マイナビ看護師 公式サイト（求人数の注記・お知らせ）",
    "https://kango.mynavi.jp/"
  ],
  [
    "マイナビ看護師 サービス紹介",
    "https://kango.mynavi.jp/about/"
  ],
  [
    "マイナビ看護師 よくある質問",
    "https://kango.mynavi.jp/faq/"
  ],
  [
    "マイナビ看護師 ご利用者の声",
    "https://kango.mynavi.jp/user_voice/"
  ],
  [
    "マイナビ看護師 都道府県別の求人（例：東京都）",
    "https://kango.mynavi.jp/r/pr_tokyo/"
  ],
  [
    "みん評「マイナビ看護師」",
    "https://minhyo.jp/mynavikangoshi"
  ],
  [
    "App Store「マイナビ看護師」",
    "https://apps.apple.com/jp/app/id1590825871"
  ],
  [
    "厚生労働省 人材サービス総合サイト（許可番号 13-ユ-080554 で検索）",
    "https://jinzai.hellowork.mhlw.go.jp/"
  ]
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マイナビ看護師" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            マイナビ看護師の評判・口コミは？みん評の点数の内訳と、県別の求人件数・平均年収を集計
          </h1>
          <p className="text-text-secondary leading-relaxed mt-2">
            <strong>マイナビ看護師は求人の地域が広く、面談や面接対策まで頼める一方、口コミサイトでは担当者の対応や電話の多さに不満を書く人が目立ちます。</strong>口コミサイト「みん評」に点数付きで投稿された116件を当サイトで数えると、1点が82件（70.7%）でした。公式サイトの「ご利用者の声」は高い評価が中心で、掲載場所によって内容が大きく異なります。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            公式サイトの都道府県別ページに表示された求人は、47都道府県の合計で58,535件です。大阪府・愛知県・神奈川県・東京都の4都府県で約35%を占めます。電話の頻度が気になる方は、登録直後に希望の連絡方法と時間帯を伝え、合わなければ担当者の変更を申し出る方法があります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、マイナビ看護師の公式サイト・みん評・App Store・厚生労働省の人材サービス総合サイトで確認した内容です。</p>
        </div>

        <h2>みん評の口コミ：点数付き116件の内訳</h2>
        <Table
          head={["点数", "件数", "割合"]}
          align="lrr"
          rows={STAR.map(([k, n]) => [k, `${n}件`, `${((n / STAR_N) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※みん評「マイナビ看護師」の口コミ134件（全14ページ）のうち、点数が付いている116件を当サイトで数えました（{CHECKED}時点）。残りの18件は「無評価」です。</p>
        <p className="mb-4">
          単純に平均すると約1.6点です。みん評のページの上部には総合評価として3.00と表示されており、116件の単純平均とは一致しません。計算方法の違いによるものと考えられるため、点数だけで比べず、投稿の内容と時期も確認することをおすすめします。口コミサイトには不満を感じた人の投稿が集まりやすい傾向もあり、利用者全体の満足度を示すものではありません。
        </p>
        <p className="mb-10">
          投稿には、勤務中にも電話が何度もかかってきた、希望と違う求人を紹介された、連絡が途切れたという内容がある一方で、登録した日に連絡があり紹介まで円滑だった、面接に同席してもらえて聞きにくい条件を確認できたという内容もあります。2017年ごろの投稿も含まれており、現在の運用とは異なる場合があります。
        </p>

        <h2>公式サイトの「ご利用者の声」とアプリの評価</h2>
        <ul className="mb-10">
          <li><strong>公式サイト：</strong>総掲載数は2,456件です。「質問への返答が早い」「求人票にない職場の情報を教えてもらえた」といった声が並びます。運営会社が選んで掲載しているため、第三者の口コミとは分けて読む必要があります。</li>
          <li><strong>App Store：</strong>「マイナビ看護師」アプリの評価は4.1（128件）です。アプリの使いやすさへの評価が含まれるため、担当者の対応の評価とは限りません。</li>
        </ul>

        <h2>都道府県別の求人件数と平均年収</h2>
        <p>公式サイトの都道府県別ページに表示された看護師求人の件数と、掲載されている正社員求人の平均年収です。地方で探す方は、件数を先に確認すると、ほかのサービスを併用するかどうかを判断しやすくなります。</p>
        <Table
          head={["都道府県", "求人件数", "正社員求人の平均年収"]}
          align="lrr"
          rows={PREF.map(([k, n, y]) => [k, `${n.toLocaleString("ja-JP")}件`, `${y.toFixed(1)}万円`])}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、マイナビ看護師の47都道府県のページから当サイトが転記し、件数の多い順に並べました。合計は{TOTAL.toLocaleString("ja-JP")}件です。同じ求人が複数の県に数えられている可能性があります。トップページの「のべ求人数20万件以上」は、雇用形態や勤務形態などの組み合わせごとに数えた件数で、公開求人数とは異なると注記されています。</p>
        <p className="mb-10">
          平均年収が高いのは{byPay.slice(0, 3).map((x) => `${x[0]}（${x[2].toFixed(1)}万円）`).join("、")}で、低いのは{byPay.slice(-3).reverse().map((x) => `${x[0]}（${x[2].toFixed(1)}万円）`).join("、")}です。鳥取県は求人が133件と少なく、一部の求人の影響を受けやすい点に注意してください。
          公式サイトは、取り扱う求人の30%前後が非公開求人だと説明しています。
        </p>

        <h2>電話の頻度・担当変更・退会についての公式の案内</h2>
        <Table
          head={["知りたいこと", "公式の案内"]}
          align="ll"
          rows={[
            ["電話はかかってくるか", "担当者からの連絡や面談の日程調整、求人の案内のため電話がある。発信元は 0120-643-164 と、050から始まる担当者ごとの番号"],
            ["SMS", "面談の調整・登録の確認・重要な連絡に限って届く"],
            ["来社せずに使えるか", "電話やメールだけでも求人を案内。相談会に来る人は登録者の50%未満"],
            ["担当者の変更", "専用のメールアドレスで受け付け（希望に沿えない場合もある）。申し出による不利益はない"],
            ["内定の辞退", "断ってよい。辞退の連絡は担当者が代行する"],
            ["退会", "申し込みフォームから手続き。連絡を止める「退会」と、登録情報も消す「個人情報削除」がある"],
            ["会話の録音", "2026年9月15日から、電話や面談を原則として録音・録画している"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マイナビ看護師「よくある質問」、トップページのお知らせ（{CHECKED}確認）。</p>

        <h2>厚労省の公開データで見る運営会社の実績</h2>
        <p>運営は株式会社マイナビ（許可番号 13-ユ-080554）です。医療・介護・保育分野の「適正な有料職業紹介事業者」と「職業紹介優良事業者」の認定を受けています。次の人数は、<strong>マイナビの職業紹介全体の値で、看護師だけの人数ではありません。</strong></p>
        <Table
          head={["情報登録年度", "無期雇用の就職者", "6か月以内の離職者", "離職が判明せず"]}
          align="lrrr"
          rows={MHLW.map(([y, a, b, c]) => [y, `${a.toLocaleString("ja-JP")}人`, `${b.toLocaleString("ja-JP")}人`, `${c.toLocaleString("ja-JP")}人`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省 人材サービス総合サイト（令和8年12月1日現在の表示）。令和7年度の無期雇用の就職者は27,464人で、離職者数はまだ表示されていません。</p>
        <p className="mb-10">
          離職したかどうか判明していない人も毎年3,800〜6,100人ほどいるため、離職者の割合は計算していません。看護師・准看護師の手数料実績率は22.4%（令和7年度）で、紹介手数料は採用した医療機関や企業が支払います。求職者の負担はありません。
        </p>

        <h2>利用するときのポイント</h2>
        <ul className="mb-10">
          <li><strong>連絡方法を最初に指定する：</strong>「平日の18時以降」「まずメールで」など、希望を登録直後に伝えます。</li>
          <li><strong>転職時期をはっきり伝える：</strong>情報収集の段階であれば、その旨を伝えておくと、急ぎの求人の案内を減らしやすくなります。</li>
          <li><strong>条件は書面で確かめる：</strong>夜勤の回数や残業時間は、担当者の説明だけでなく、労働条件通知書で確認します。</li>
          <li><strong>2社ほど比べる：</strong>求人が少ない県では、<Link href="/industry/nurse/" className={link}>看護師の転職サイトの比較</Link>も参考に、ほかのサービスと併用します。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faq.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <div className="faq-answer">{f.a}</div>
            </details>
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
            <li key={t}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
