import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shakaijin-3nenme-tenshoku/" },
  title: "社会人3年目の転職｜3年以上の経験を求める求人が多いため「3年を終える時期」が分かれ目、大手6社の求人511件を集計",
  description:
    "社会人3年目の転職を、大手6社の求人と厚生労働省の統計で確認しました。経験年数を示した求人511件の内訳、新卒採用に応募できる期限、3年目に離職する大卒者の割合9.3%、2〜3年で辞めた理由を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "社会人3年目の転職｜大手6社の求人511件の必須経験年数を集計",
    description: "3年目の途中と3年を終えた後で、応募できる求人がどう変わるかを公式の求人と公的統計で整理しています。",
  },
};

const CHECKED = "2026年12月17日";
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

// 当サイトが各社の公式採用ページで数えたキャリア採用の経験年数 [会社, slug, 求人総数, 1〜2年, 3〜4年, 5年以上, 確認日]
const JOBS: [string, string, number, number, number, number, string][] = [
  ["デロイト トーマツ グループ", "/knowledge/deloitte-tenshoku/", 643, 102, 116, 60, "12月16日"],
  ["ソフトバンク", "/knowledge/softbank-dai2-shinsotsu/", 251, 9, 43, 22, "12月16日"],
  ["KDDI", "/knowledge/kddi-dai2-shinsotsu/", 114, 20, 43, 8, "12月15日"],
  ["DeNA", "/knowledge/dena-dai2-shinsotsu/", 67, 1, 19, 14, "12月14日"],
  ["富士フイルム", "/knowledge/fujifilm-dai2-shinsotsu/", 82, 1, 21, 11, "12月17日"],
  ["トヨタ自動車", "/knowledge/toyota-dai2-shinsotsu/", 75, 2, 12, 7, "12月8日"],
];
const add = (i: 2 | 3 | 4 | 5) => JOBS.reduce((s, x) => s + x[i], 0);
const sumAll = add(2);
const sumA = add(3);
const sumB = add(4);
const sumC = add(5);
const sumY = sumA + sumB + sumC;
const p = (v: number) => `${((v / sumY) * 100).toFixed(1)}%`;

// 厚生労働省「新規学校卒業就職者の在職期間別離職状況」大学 [卒業, 1年目, 2年目, 3年目, 3年目の離職者数]
const LEAVE: [string, number, number, number, number][] = [
  ["令和2年3月卒", 10.6, 11.3, 10.4, 47760],
  ["令和3年3月卒", 12.3, 12.3, 10.3, 44944],
  ["令和4年3月卒", 12.1, 11.9, 9.9, 44429],
  ["令和5年3月卒", 11.0, 10.9, 9.3, 42617],
];
// 厚生労働省「令和5年 若年者雇用実態調査」表17 [理由, 1〜2年未満, 2〜3年未満]
const WHY: [string, number, number][] = [
  ["労働時間・休日・休暇の条件がよくなかった", 29.1, 30.3],
  ["賃金の条件がよくなかった", 22.3, 30.0],
  ["人間関係がよくなかった", 25.1, 23.1],
  ["仕事が自分に合わない", 20.7, 18.8],
  ["会社に将来性がない", 10.1, 14.6],
  ["ノルマや責任が重すぎた", 16.0, 14.3],
];

const faq = [
  {
    q: "社会人3年目の転職は早いですか？",
    a: "早すぎるとはいえません。厚生労働省の統計では、令和5年3月に大学を卒業して就職した人の9.3%（42,617人）が3年目に離職しています。3年以内の離職率は合計で31.2%です。",
  },
  {
    q: "社会人3年目は第二新卒に入りますか？",
    a: "一般には、卒業後3年以内の方を第二新卒と呼ぶことが多く、3年目はその最後の年にあたります。ただし、法律上の決まりはありません。条件は会社ごとに違うため、募集要項の「卒業後3年以内」「就業経験3年未満」などの書き方を確認してください。",
  },
  {
    q: "3年目の途中と、3年を終えてからでは、どちらが有利ですか？",
    a: "即戦力としての転職なら、3年を終えてからのほうが応募できる求人は増えます。当サイトが集計した大手6社では、経験年数を示した求人の約半数が3〜4年の経験を求めていました。新卒採用の枠や未経験の職種を狙うなら、3年目のうちのほうが選択肢があります。",
  },
  {
    q: "3年目で転職すると年収は上がりますか？",
    a: "厚生労働省「令和7年 雇用動向調査」では、転職して賃金が増えた人は25〜29歳で49.8%、減った人は23.9%でした。増えた人のほうが多いものの、約4人に1人は減っています。内定後に、基本給と賞与を分けて比べてください。",
  },
];
const related: [string, string][] = [
  ["リベンジ転職とは", "/knowledge/revenge-tenshoku/"],
  ["社会人2年目の転職", "/knowledge/shakaijin-2nenme-tenshoku/"],
  ["第二新卒はいつまで", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["転職は何年目が多いか", "/knowledge/tenshoku-nanenme/"],
  ["有給休暇を使い切る方法", "/knowledge/yukyu-tsukaikiru/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];
const sources: [string, string][] = [
  ["厚生労働省「新規学校卒業就職者の在職期間別離職状況」（PDF）", "https://www.mhlw.go.jp/content/11800000/001318985.pdf"],
  ["厚生労働省「令和5年 若年者雇用実態調査の概況」表17（PDF）", "https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_gaikyou.pdf"],
  ["厚生労働省「令和7年 雇用動向調査結果の概況」表6（PDF）", "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf"],
  ["e-Gov法令検索 労働基準法 第39条（年次有給休暇）", "https://laws.e-gov.go.jp/law/322AC0000000049"],
  ["富士フイルム キャリア採用 募集職種一覧", "https://js02.jposting.net/fujifilm/u/recruitment/job.phtml"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "社会人3年目の転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            社会人3年目の転職｜「3年を終える時期」で応募できる求人が変わる、大手6社の求人511件を集計
          </h1>
          <p className="text-text-secondary leading-relaxed">
            社会人3年目の転職は早すぎません。ただし、<strong>3年目の途中か、3年を終えた後かで、応募できる求人が大きく変わります</strong>。大手6社で経験年数を示した求人{sumY}件のうち、「1〜2年」は{p(sumA)}、「3〜4年」は{p(sumB)}でした（当サイト集計）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方、<strong>新卒採用に応募できる期間は、3年目で終わる会社があります</strong>。新卒枠を使いたい方は3年目が終わる前に、即戦力として転職したい方は3年を終える時期に合わせて動くと、選択肢が広がります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、厚生労働省の統計と、当サイトが2026年12月に各社の公式採用ページで確認した内容をもとに作成しています。大学を卒業して4月に入社した方を前提にしています。</p>
        </div>

        <h2>大手6社のキャリア採用で求められる経験年数</h2>
        <p>当サイトが公式の求人を1件ずつ数えた結果です。求人{sumAll.toLocaleString("ja-JP")}件のうち、経験年数が書かれていたのは{sumY}件でした。</p>
        <Table
          head={["会社", "求人", "1〜2年", "3〜4年", "5年以上", "確認日"]}
          rows={[
            ...JOBS.map((x) => [<Link key={x[1]} href={x[1]} className={link}>{x[0]}</Link>, `${x[2]}件`, `${x[3]}件`, `${x[4]}件`, `${x[5]}件`, x[6]]),
            ["合計", `${sumAll.toLocaleString("ja-JP")}件`, `${sumA}件（${p(sumA)}）`, `${sumB}件（${p(sumB)}）`, `${sumC}件（${p(sumC)}）`, "—"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※割合は、経験年数が書かれた求人{sumY}件に対するものです。1つの求人に複数の条件がある場合は、最も短い年数で数えています。富士フイルムには「望ましい」と書かれたものを含みます。会社によって数え方の細部が異なるため、目安としてご覧ください。</p>
        <p className="mb-10">
          3年目の途中の方が年数の条件を満たすのは、「1〜2年」の求人に限られます。3年を終えると「3年以上」の求人にも応募でき、対象は{sumA}件から{sumA + sumB}件（4年の経験を求めるものを含む）に増えます。
          残る{(sumAll - sumY).toLocaleString("ja-JP")}件は年数の記載がない求人です。ただし、実務経験や資格を求めるものが多く、経験を問わないという意味ではありません。
        </p>

        <h2>3年目でも応募できる新卒採用</h2>
        <p>2024年3月に卒業し、2026年12月時点で3年目の方が応募できるかどうかを、募集要項の条件で整理しました。</p>
        <Table
          right={false}
          head={["会社", "公式の条件", "2024年3月卒の場合"]}
          rows={[
            ["KDDI", "既卒者も応募可。就業経験は問わない", "対象。卒業後の年数の上限は記載なし"],
            ["日立製作所・富士通", "既卒者も職歴の有無は問わない", "対象。卒業後の年数の上限は記載なし"],
            ["ソフトバンク", "入社時30歳未満の新卒・既卒・就業者", "年齢の条件を満たせば対象"],
            ["楽天グループ（ビジネス総合職）", "就業経験3年未満", "3年目のうちは対象。3年に達すると対象外"],
            ["ディスコ（第二新卒採用）", "応募時点で卒業後3年以内、職務経歴あり", "2027年3月ごろまで対象"],
            ["ソニー", "2027年4月時点で卒業後3年未満", "3年を過ぎるため、文言上は対象外"],
            ["オリエンタルランド", "2024年4月1日以降に卒業", "対象外（1か月の差で対象から外れる）"],
            ["富士フイルム", "既卒3年以内で就労経験がないこと", "働いた経験があれば対象外。キャリア採用へ応募"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※2026年12月に当サイトが各社の公式採用ページで確認した条件です。受付を終えた募集も含みます。応募の可否は、最新の募集要項でご確認ください。</p>
        <p className="mb-10">
          卒業後の年数に上限がある会社では、3年目が最後の機会になります。会社ごとの条件は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>の関連ページにまとめています。
        </p>

        <h2>3年目に離職する人の割合</h2>
        <Table
          head={["卒業年", "1年目", "2年目", "3年目", "3年目の離職者数"]}
          rows={LEAVE.map((x) => [x[0], `${x[1].toFixed(1)}%`, `${x[2].toFixed(1)}%`, `${x[3].toFixed(1)}%`, `${x[4].toLocaleString("ja-JP")}人`])}
        />
        <p className="mb-10">
          大学卒で3年目に離職する人は、毎年およそ10人に1人です。どの卒業年でも、3年目の離職率は1・2年目と同じか、やや低い水準です。
          3年目になってから辞める人が、特別に多いわけではありません。
        </p>

        <h2>2〜3年で辞めた人の理由</h2>
        <Table
          head={["最初の会社を辞めた理由", "1〜2年未満で離職", "2〜3年未満で離職"]}
          rows={WHY.map((x) => [x[0], `${x[1].toFixed(1)}%`, `${x[2].toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和5年 若年者雇用実態調査」。3つまでの複数回答で、主な理由を抜き出しています。</p>
        <p className="mb-10">
          2〜3年で辞めた人は、1〜2年で辞めた人と比べて、<strong>賃金を理由に挙げる割合が7.7ポイント高く</strong>なっています。会社の将来性も4.5ポイント高く、反対に「仕事が合わない」は低くなります。
          仕事に慣れた後は、待遇や会社の先行きに目が向きやすいといえます。面接では不満だけを伝えず、3年間で身につけた業務と、次に担いたい仕事をつなげて説明してください。
        </p>

        <h2>3年目の転職の進め方</h2>
        <Table
          right={false}
          head={["目的", "動く時期の目安", "準備すること"]}
          rows={[
            ["新卒採用・第二新卒の枠を使う", "3年目の冬まで", "卒業年月と就業年数の条件を確認し、期限の近い会社から応募する"],
            ["同じ職種で年収や規模を上げる", "3年目の終わり〜4年目の初め", "担当した業務を、件数・金額・期間などの数字で整理する"],
            ["未経験の職種に移る", "3年目のうち", "年数を問わない求人を探し、資格や学習の実績を用意する"],
          ]}
        />
        <p className="mb-10">
          4月入社の方には、勤続3年6か月になる4年目の10月に、有給休暇が14日付与されます（労働基準法 第39条。8割以上の出勤が条件で、会社が前倒しで付与する場合は日付が変わります）。転職すると勤続年数は数え直しになるため、残っている日数は<Link href="/knowledge/yukyu-tsukaikiru/" className={link}>退職日までに使い切る日程</Link>を立ててください。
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
