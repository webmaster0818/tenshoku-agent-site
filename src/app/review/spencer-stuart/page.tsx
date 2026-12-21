import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/spencer-stuart/" },
  title: "スペンサースチュアートとは？個人が登録して求人を探すサービスではない｜公式の案内と厚労省の公開データ【2026年12月】",
  description:
    "スペンサースチュアートは経営幹部の人材を企業の依頼で探すエグゼクティブサーチ会社です。候補者への連絡の仕組み、選考にかかる期間、日本法人の体制と就職者数を公式サイトと厚生労働省のデータで確認しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "スペンサースチュアートとは？個人が登録して求人を探すサービスではない理由と、厚労省の公開データ",
    description: "エグゼクティブサーチ会社スペンサースチュアートの仕組みと日本法人の公開データを、公式サイトと厚労省の資料で確認しています。",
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

// 人材サービス総合サイト 13-ユ-300605（情報登録年度）
const MHLW: [string, string, string][] = [
  ["令和2年度", "45人", "0人"],
  ["令和3年度", "69人", "0人"],
  ["令和4年度", "57人", "0人"],
  ["令和5年度", "「-」と表示", "「-」と表示"],
  ["令和6年度", "「-」と表示", "「-」と表示"],
  ["令和7年度", "「-」と表示", "「-」と表示"],
];

const faq: { q: string; a: string }[] = [
  {
    "q": "スペンサースチュアートの評判や口コミはどうですか？",
    "a": "当サイトでは、出典を確認できない口コミの集計は掲載していません。このページでは、公式サイトの説明と、厚生労働省の人材サービス総合サイトに表示されている就職者数・離職者数を確認した結果をまとめています。"
  },
  {
    "q": "スペンサースチュアートに登録すれば求人を紹介してもらえますか？",
    "a": "登録しても求人の紹介が約束されるサービスではありません。公式のヘルプでは、企業から依頼を受けた案件に合う候補者を探す会社であり、コンサルタントが連絡するのは、プロフィールが新しい案件に合う可能性がある場合だと説明しています。"
  },
  {
    "q": "スペンサースチュアートの利用に費用はかかりますか？",
    "a": "個人の候補者に費用の支払いを求めることはないと、日本語の公式サイトに明記されています。金銭を求めるメッセージは同社を装った詐欺の特徴として挙げられています。"
  },
  {
    "q": "選考にはどれくらいかかりますか？",
    "a": "公式の候補者向けガイドでは、正確な期間の予測は難しいとしたうえで、6か月以上かかることもあると説明しています。"
  },
  {
    "q": "スペンサースチュアートを名乗るSMSが届きました。本物ですか？",
    "a": "公式サイトでは、SMSや個人のメールアカウントから採用の連絡をすることはないと説明しています。返信せず、リンクや添付ファイルを開かないでください。"
  }
];

const related: [string, string][] = [
  [
    "JACリクルートメントの評判",
    "/review/jac/"
  ],
  [
    "ビズリーチの評判",
    "/review/bizreach/"
  ],
  [
    "プロフェッショナルバンク",
    "/review/professional-bank/"
  ],
  [
    "顧問バンク",
    "/review/komon-bank/"
  ],
  [
    "転職サービス解説一覧",
    "/review/"
  ]
];

const sources: [string, string][] = [
  [
    "スペンサースチュアート 日本",
    "https://jp.spencerstuart.com/locations/japan"
  ],
  [
    "スペンサースチュアート 東京オフィス",
    "https://jp.spencerstuart.com/locations/japan/tokyo"
  ],
  [
    "スペンサースチュアート 日本のコンサルタント",
    "https://jp.spencerstuart.com/locations/japan/consultants"
  ],
  [
    "スペンサースチュアート「弊社を騙った求人紹介のショートメッセージについて」",
    "https://jp.spencerstuart.com/protecting-yourself-from-recruitment-scams"
  ],
  [
    "Spencer Stuart「Help（Frequently Asked Questions）」",
    "https://www.spencerstuart.com/help"
  ],
  [
    "Spencer Stuart「Your Experience as a Candidate」（2023年6月）",
    "https://www.spencerstuart.com/research-and-insight/your-experience-as-a-candidate"
  ],
  [
    "Spencer Stuart「Executive Search」",
    "https://www.spencerstuart.com/what-we-do/our-capabilities/executive-search"
  ],
  [
    "Spencer Stuart「What We Do」",
    "https://www.spencerstuart.com/what-we-do"
  ],
  [
    "厚生労働省 人材サービス総合サイト（許可番号 13-ユ-300605 で検索）",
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
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "スペンサースチュアート" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            スペンサースチュアートとは？個人が登録して求人を探すサービスではない理由と、厚労省の公開データ
          </h1>
          <p className="text-text-secondary leading-relaxed mt-2">
            <strong>スペンサースチュアートは、企業から依頼を受けて社長・役員などの経営幹部を探すエグゼクティブサーチ会社です。</strong>一般的な転職エージェントのように、登録して求人の紹介を待つサービスではありません。公式のヘルプでは「候補者に合う仕事を探すのではなく、仕事に合う候補者を探す」仕組みで、コンサルタントが連絡するのは、新しい案件に合う可能性がある場合だけだと説明しています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            日本法人は日本スペンサースチュアート株式会社（東京・丸の内）で、有料職業紹介の許可を受けています。厚生労働省の人材サービス総合サイトに表示されている就職者数は、最も多い令和3年度でも69人です。部長職や専門職で幅広く求人を見たい場合は、ハイクラス向けの転職エージェントやスカウト型サービスのほうが合います。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、スペンサースチュアートの公式サイト（日本語・英語）と厚生労働省の人材サービス総合サイトで確認した内容です。英語ページの内容は当サイトで要約しています。</p>
        </div>

        <h2>一般的な転職エージェントとの違い</h2>
        <Table
          head={["項目", "スペンサースチュアート（公式の説明）", "登録型の転職エージェント"]}
          align="lll"
          rows={[
            ["起点", "企業の依頼。案件に合う候補者を探す", "求職者の登録。希望に合う求人を紹介する"],
            ["対象の役職", "取締役・CEO・CFOなどの経営幹部が中心", "メンバーから管理職まで幅広い"],
            ["連絡が来る条件", "案件に合う可能性があると判断された場合", "登録後に面談の案内がある"],
            ["現職の人", "候補者の多くは転職活動をしていない", "転職を考えて登録した人が中心"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※スペンサースチュアート公式サイトのヘルプ、候補者向けガイド（2023年6月）、サービス紹介を当サイトで要約しました。右の列は、当サイトが解説している登録型サービスの一般的な流れです。</p>
        <p className="mb-10">
          公式サイトによると、同社は70年にわたってリーダーシップの助言を手がけ、30か国以上に60を超える拠点があります。経営幹部の人材探しのほか、CEOの後継者計画、経営幹部の評価、取締役会の助言も行っています。案件の3分の2近くは、過去に依頼を受けた企業からのものです。
        </p>

        <h2>個人から連絡する方法と費用</h2>
        <ul className="mb-10">
          <li><strong>プロフィールの共有：</strong>公式のヘルプでは、LinkedInのプロフィールの閲覧を許可する方法が、最新の経歴を知らせる最も早い手段と案内されています。LinkedInを使わない場合は、メールで経歴の変更を伝えられます。</li>
          <li><strong>費用：</strong>LinkedInのアカウント作成と、同社によるプロフィールの閲覧に費用はかかりません。日本語の公式サイトでも、採用に関連して金銭の支払いを求めることはないと明記しています。</li>
          <li><strong>秘密の保持：</strong>閲覧を許可したことはLinkedIn上に表示されず、プロフィールの情報を第三者に販売しないと説明しています。</li>
          <li><strong>連絡の有無：</strong>プロフィールを共有しても、案件に合わなければ連絡は来ません。</li>
        </ul>

        <h2>連絡が来た後の流れ</h2>
        <p>候補者向けの公式ガイドでは、次の流れが説明されています。案件ごとに進め方は異なります。</p>
        <ol className="mb-4">
          <li>最新の職務経歴書を提出し、企業に情報を共有するための同意書に署名する</li>
          <li>学歴の確認に必要な情報を提出し、約20分のオンライン診断を受ける（合否を決める試験ではないと説明されています）</li>
          <li>依頼企業と面談する。面談の前後に、コンサルタントから助言や振り返りの連絡がある</li>
          <li>最終候補の2〜3人に残ると、経歴の詳しい確認とリファレンスチェックが行われる</li>
          <li>報酬の交渉も同社が支援する</li>
        </ol>
        <p className="mb-10">全体の期間は<strong>6か月以上かかることもある</strong>とされています。急いで転職したい人は、ほかのサービスと並行して進める必要があります。</p>

        <h2>日本法人の体制と、厚労省に公開されている就職者数</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["会社名", "日本スペンサースチュアート株式会社"],
            ["所在地", "東京都千代田区丸の内1-1-1 パレスビル5階"],
            ["許可番号", "13-ユ-300605（2005年6月1日許可）"],
            ["取扱職種", "法人・団体の役員、管理職員、経営・金融・保険の専門的職業、法務の職業、医師・薬剤師など"],
            ["返戻金制度", "無"],
            ["日本チーム", "公式サイトの掲載は20人（コンサルタント9人・シニアアソシエイト3人・そのほか8人）"],
          ]}
        />
        <Table head={["情報登録年度", "就職者（無期雇用）", "6か月以内の離職者"]} align="lrr" rows={MHLW} />
        <p className="text-xs text-text-muted mb-4">※厚生労働省 人材サービス総合サイト（令和8年12月1日現在の表示）と、スペンサースチュアート公式サイトの日本のコンサルタント一覧。人数は当サイトが数えました。</p>
        <p className="mb-10">
          令和2〜4年度の就職者は3年間で171人で、全員が無期雇用、6か月以内の離職者は0人と表示されています。令和5年度以降は人数が入っておらず、理由はサイトに書かれていないため、近年の実績は確認できません。
        </p>

        <h2>社名をかたるメッセージに注意</h2>
        <p className="mb-10">
          公式サイトは、同社の採用担当者を装ったSMSなどの詐欺が大幅に増えているとして注意を呼びかけています。同社がLinkedInやビズリーチなどを通じて候補者に連絡することはありますが、<strong>SMSや個人のメールアカウントから採用の連絡をすることはない</strong>としています。
          不審なメッセージには返信せず、リンクや添付ファイルを開かないよう案内されています。
        </p>

        <h2>向いている人・ほかのサービスが合う人</h2>
        <ul className="mb-10">
          <li><strong>向いている人：</strong>役員や事業責任者の経験があり、半年以上の期間をかけて次の役職を検討できる人。</li>
          <li><strong>ほかのサービスが合う人：</strong>自分から求人を選んで応募したい人、数か月以内に転職したい人、課長・専門職クラスで探している人。求人を検索できる<Link href="/review/jac/" className={link}>JACリクルートメント</Link>や、スカウトを受けられる<Link href="/review/bizreach/" className={link}>ビズリーチ</Link>を先に確認すると選択肢が広がります。</li>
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
