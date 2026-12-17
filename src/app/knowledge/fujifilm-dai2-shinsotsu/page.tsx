import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/fujifilm-dai2-shinsotsu/" },
  title: "富士フイルムに第二新卒で入れる？就労経験があると新卒採用は対象外・キャリア採用82件の必須経験年数【公式採用ページで確認】",
  description:
    "富士フイルムに第二新卒で入れるかを公式採用サイトで確認しました。新卒採用は既卒3年以内でも就労経験があると対象外です。キャリア採用82件の経験年数、経験年数の記載がない研究・生産職の求人、年収、選考の流れを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "富士フイルムに第二新卒で入れる？キャリア採用82件の経験年数を集計",
    description: "富士フイルムの新卒採用とキャリア採用の応募条件を、公式採用サイトで確認しています。",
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

// 応募システムに掲載されていた82件の応募資格に書かれた経験年数（複数の条件がある場合は最も短いもの・「望ましい」を含む。当サイト集計）
const YEARS: [string, number, string][] = [
  ["2年以上", 1, "AIエンジニア（イメージング事業）"],
  ["3年以上", 21, "企業法務、内部監査、バイオ医薬品の生産プロセス開発、法人向け営業など"],
  ["5年以上", 11, "UI/UXデザイナー、財務・税務、労務、IT戦略の企画など"],
  ["年数の記載なし", 49, "多くは職種ごとの実務経験を求める"],
];
const TOTAL = YEARS.reduce((s, x) => s + x[1], 0);

const faq = [
  {
    q: "富士フイルムの新卒採用に、働いている人は応募できますか？",
    a: "できません。公式Q&Aは「既卒3年以内で就労経験がなければ、ご応募可能です」とし、満たさない方にはキャリア採用への応募を案内しています。",
  },
  {
    q: "富士フイルムのキャリア採用は未経験でも応募できますか？",
    a: "公式Q&Aは、未経験でも応募できる職種があり、異業種からの応募も可能と案内しています。年齢・性別・国籍も問いません。ただし、確認した82件の応募資格に「未経験可」「第二新卒歓迎」と書かれた求人はなかったため、求人ごとの条件を確認してください。",
  },
  {
    q: "富士フイルムのキャリア採用の年収はどのくらいですか？",
    a: "求人票では、メンバークラスの多くが500万〜1,000万円、マネージャークラスの多くが1,000万〜1,300万円です。実際の金額は経験と能力を考慮して決まります。",
  },
  {
    q: "富士フイルムは不合格になった後も再応募できますか？",
    a: "キャリア採用では再応募でき、選考で不利になることはないと公式Q&Aに書かれています。複数の職種への同時応募も可能です。",
  },
];
const related: [string, string][] = [
  ["富士フイルムホールディングスへの転職", "/company/fujifilm/"],
  ["富士フイルムビジネスイノベーションの平均年収", "/company/fujifilm-bi/"],
  ["花王に第二新卒で入れるか", "/knowledge/kao-dai2-shinsotsu/"],
  ["社会人3年目の転職", "/knowledge/shakaijin-3nenme-tenshoku/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];
const sources: [string, string][] = [
  ["富士フイルム 新卒採用 Q&A", "https://careers.fujifilm.com/graduates/recruit/faq.html"],
  ["富士フイルム 新卒採用情報（技術系）", "https://careers.fujifilm.com/graduates/recruit/"],
  ["富士フイルム 新卒採用情報（事務系）", "https://careers.fujifilm.com/graduates/recruit/office.html"],
  ["富士フイルム キャリア採用 Q&A", "https://careers.fujifilm.com/experienced/recruit/faq.html"],
  ["富士フイルム キャリア採用 募集要項", "https://careers.fujifilm.com/experienced/recruit/"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "富士フイルムに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            富士フイルムに第二新卒で入れる？働いた経験があるとキャリア採用へ、求人82件の経験年数を集計
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>富士フイルムには、第二新卒でもキャリア採用から応募できます。</strong>ただし、新卒採用の対象は「既卒3年以内で就労経験がない方」に限られるため、一度でも就職した方は使えません。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            キャリア採用の求人82件のうち、経験年数が書かれていたのは33件で、最も多いのは3年以上（21件）でした。「第二新卒」と書かれた求人はありませんが、<strong>理系の知識と関心を中心に求める研究・生産職が数件</strong>あります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、富士フイルム株式会社の公式採用サイトと応募システムで確認した内容です。富士フイルムビジネスイノベーションなどのグループ会社は、会社ごとに採用しています。</p>
        </div>

        <h2>新卒採用とキャリア採用の違い</h2>
        <Table
          right={false}
          head={["項目", "新卒採用", "キャリア採用"]}
          rows={[
            ["応募できる人", "卒業見込みの方、または既卒3年以内で就労経験がない方", "新卒採用の条件を満たさない方（就労経験がある方など）。年齢・性別・国籍は問わない"],
            ["職種の選び方", "事務系総合職か技術系総合職のどちらか。併願は不可", "求人ごとに応募。複数の職種に同時に応募できる"],
            ["応募の時期", "卒業年度ごとのマイページから応募", "通年"],
            ["給与", "初任給は学部卒313,000円・修士了340,900円・博士了364,900円", "経験・能力を考慮して決定"],
            ["採用の規模", "191名（事務系61名・技術系130名、2025年度）", "採用総数の25〜35%程度"],
          ]}
        />
        <p className="mb-10">
          卒業後3年以内でも、正社員として働いた経験があれば、入口はキャリア採用になります。
          就業経験があっても新卒採用に応募できる会社もあるため、新卒枠での入り直しを考えている方は<Link href="/knowledge/shakaijin-2nenme-tenshoku/" className={link}>社会人2年目の転職</Link>で紹介している10社と比べてください。
        </p>

        <h2>キャリア採用{TOTAL}件で求められる経験年数</h2>
        <Table
          right={false}
          head={["経験年数", "件数", "主な職種・内容"]}
          rows={YEARS.map((x) => [x[0], `${x[1]}件`, x[2]])}
        />
        <p className="text-xs text-text-muted mb-4">※応募資格の欄に書かれた年数を、当サイトで1件ずつ数えました。「望ましい」と書かれたものを含み、複数の条件から1つを満たせばよい求人は最も短いものに分類しています。求人は入れ替わるため、確認日時点の目安です。</p>
        <p className="mb-10">
          社会人1〜2年目の方が年数の条件を満たす求人は限られます。3年を終えると対象が21件増えるため、同じ職種で応募したい方は、時期を待つことも選択肢になります。
        </p>

        <h2>社会人経験が浅い方が検討しやすい求人</h2>
        <p>年数の記載がない求人のうち、必須の条件が学歴・専門知識・関心を中心に書かれているものを抜き出しました。</p>
        <Table
          right={false}
          head={["求人", "応募資格の主な内容", "勤務地"]}
          rows={[
            ["機能性光学フィルム 塗布プロセス技術開発", "大卒以上。機械・物理・化学工学系の学部卒業レベルの知識と、ものづくりへの関心。生産技術の経験は「なお望ましい」", "神奈川県小田原市・南足柄市"],
            ["機能性光学フィルム 製膜プロセス／材料生産技術開発", "大卒以上。化学工学・化学・高分子・機械・物理系の学部卒業レベルの知識と関心", "神奈川県小田原市・南足柄市"],
            ["半導体材料 生産プロセス開発", "大卒以上。大卒レベル以上の化学の知識、もしくは合成や分析の経験", "静岡県吉田町"],
            ["半導体材料 原料品質管理", "大卒以上。大卒レベル以上の化学の知識、もしくは合成や分析の経験", "静岡県吉田町"],
            ["有機合成技術開発（有機合成化学研究所）", "大学院修了以上。研究実績を提出（学生時代の研究内容も可）", "神奈川県南足柄市・開成町など"],
            ["AIアルゴリズム開発（メディカルシステム事業）", "修士・博士。数学・物理学・情報科学の素養、Pythonと深層学習の使用経験", "東京都港区南青山"],
          ]}
        />
        <p className="mb-10">
          いずれも理系の専攻を生かす求人です。経験を問わないと明記されているわけではないため、応募書類では、大学での研究と現在の仕事の両方を、募集内容に結びつけて説明してください。
          事務・営業系の求人は、法人営業・法務・労務などの実務経験を求めるものが中心です。
        </p>

        <h2>キャリア採用の選考の流れ</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-10">
          <li><strong>応募</strong>：公式サイトの募集職種一覧から応募します。希望する職種がない場合は、キャリア登録ができます。</li>
          <li><strong>書類選考と1回目の適性検査</strong>：応募はウェブサイトからのみ受け付けています。</li>
          <li><strong>一次面接</strong>：オンラインで行います。</li>
          <li><strong>2回目の適性検査と最終面接</strong>：最終面接は基本的に対面で、東京ミッドタウンの本社か、採用部門のある事業所で行います。</li>
        </ol>
        <p className="mb-10">
          応募から合否の決定までは1〜2か月程度が多いと案内されています。入社時期は事情に応じて相談できます。
        </p>

        <h2>応募前に確認したい働き方の条件</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>勤務地</strong>：入社時は求人票に書かれた場所に配属されます。研究開発と生産の求人は神奈川県・静岡県・埼玉県が中心で、入社後は国内外への転勤があります。</li>
          <li><strong>勤務時間と休日</strong>：フレックスタイム制で、年間の勤務時間は1,840時間、年間休日は125日です。</li>
          <li><strong>試用期間</strong>：確認した求人票では6か月です。</li>
          <li><strong>募集する会社</strong>：この記事の82件は富士フイルム株式会社の求人です。持株会社の富士フイルムホールディングスとは別の会社のため、平均年収などのデータは会社名を確認してください。</li>
        </ul>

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
