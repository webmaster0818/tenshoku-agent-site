import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/precious-partners/" },
  title: "プレシャスパートナーズの評判は？平均年収479.9万円・平均29.1歳・勤続4.2年を発行者情報で確認【2026年12月】",
  description:
    "株式会社プレシャスパートナーズの評判を判断する材料を、公表資料で確認しました。2026年3月期の発行者情報では従業員153人・平均年齢29.1歳・平均勤続4.2年・平均年間給与479.9万円です。事業の内訳、売上の推移、求職者向けサービス（WinC・WinC Agent・WinC PRO）もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "プレシャスパートナーズの評判は？平均年収479.9万円・平均29.1歳を発行者情報で確認",
    description: "従業員の状況、事業の内訳、売上の推移、求職者向けサービスを公表資料で確認しています。",
  },
};

const CHECKED = "2026年12月18日";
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
    q: "プレシャスパートナーズはどんな会社ですか？",
    a: "2008年4月に設立された採用コンサルティングの会社です。求人広告の取り扱い（採用支援サービス）が2026年3月期の売上の88.4%を占め、ほかに新卒採用サービス「WinC」、中途採用サービス「WinC PRO」、人事コンサルティング、採用ブランディングを手がけています。2026年2月に東京証券取引所 TOKYO PRO Market と福岡証券取引所 Fukuoka PRO Market に上場しました。",
  },
  {
    q: "プレシャスパートナーズの平均年収はいくらですか？",
    a: "2026年3月31日現在の発行者情報では、平均年間給与は4,799千円（約479.9万円）です。賞与と基準外賃金を含みます。従業員数は153人、平均年齢は29.1歳、平均勤続年数は4.2年です。",
  },
  {
    q: "有価証券報告書はありますか？",
    a: "TOKYO PRO Market はプロ投資家向けの市場のため、EDINET の有価証券報告書ではなく「発行者情報」を公表しています。当ページの従業員の数値は、2026年6月29日公表の発行者情報から引用しています。",
  },
  {
    q: "転職したい個人が使えるサービスはありますか？",
    a: "中途採用向けに「WinC PRO」があります。年収600万円以上の非公開ポジションを中心としたハイクラス向けの人材紹介で、エントリー後に必ず社長・経営者とのカジュアル面談を行うと説明しています。学生向けには就職支援サイト「WinC」、新卒人材紹介「WinC Agent」、採用イベント「WinC Audition」があります。",
  },
];

const related: [string, string][] = [
  ["人材業界の年収ランキング（有価証券報告書準拠）", "/company/jinzai-salary/"],
  ["転職エージェントの裏事情", "/knowledge/agent-urajijo/"],
  ["ベンチャーに就職するときに確認すること", "/knowledge/venture-shushoku/"],
  ["企業別の転職ガイド一覧", "/company/"],
];

const sources: [string, string][] = [
  ["株式会社プレシャスパートナーズ 発行者情報（2026年6月29日公表・JPX）", "https://www2.jpx.co.jp/disc/501A0/140120260629582700.pdf"],
  ["株式会社プレシャスパートナーズ 2026年3月期 決算短信〔日本基準〕（非連結）（2026年5月15日）", "https://www2.jpx.co.jp/disc/501A0/140120260515536233.pdf"],
  ["株式会社プレシャスパートナーズ 会社概要・沿革", "https://p-partners.co.jp/company/"],
  ["就職支援サイト WinC（ウインク）", "https://winc-career.jp/"],
  ["厚生労働省 人材サービス総合サイト（職業紹介事業の検索・許可番号13-ユ-305254）", "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010"],
  ["人材業界の年収ランキング（当サイト・ディップの値の出典）", "https://tenshoku-agent-lab.com/company/jinzai-salary/"],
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
      <Breadcrumb items={[{ name: "企業別の転職ガイド", href: "/company/" }, { name: "プレシャスパートナーズの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            プレシャスパートナーズの評判は？平均年収479.9万円・平均29.1歳・勤続4.2年を公表資料で確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>株式会社プレシャスパートナーズは、従業員153人・平均年齢29.1歳の若い社員が中心の採用コンサルティング会社です。</strong>2026年3月期の平均年間給与は479.9万円、平均勤続年数は4.2年でした（2026年6月29日公表の発行者情報）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            売上の88.4%は、バイトル・マイナビ・Indeed などの求人広告を企業に提案する「採用支援サービス」です。2026年3月期の売上高は15億3,448万円で、前の期から12.9%増えました。社員として働くことを考えている方は営業職の比重が大きい会社、サービスの利用を考えている方は採用支援が本業の会社として見ると分かりやすくなります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、同社の発行者情報・決算短信（いずれも日本取引所グループの開示）と公式サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>従業員の状況（2026年3月31日現在）</h2>
        <Table
          head={["項目", "プレシャスパートナーズ", "参考：ディップ（2026年2月期）"]}
          rows={[
            ["従業員数", "153人（ほかに臨時雇用者7人）", "2,663人"],
            ["平均年齢", "29.1歳", "30.5歳"],
            ["平均勤続年数", "4.2年", "5.6年"],
            ["平均年間給与", "4,799千円（約479.9万円）", "5,313千円（約531.3万円）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※プレシャスパートナーズは発行者情報、ディップは有価証券報告書の「従業員の状況」の値です。ディップは同じく求人広告「バイトル」を運営する会社として並べています（値は<Link href="/company/jinzai-salary/" className={link}>人材業界の年収ランキング</Link>に掲載しているもの）。</p>
        <p className="mb-10">
          平均年齢が20代のため、全社員の平均年間給与は年齢の高い会社と比べて低く出ます。同じく求人広告を扱うディップと比べると、平均年齢は1.4歳若く、平均年間給与は約51万円低い水準です。
          平均勤続年数4.2年は、2008年設立の会社で若手社員が多いことを反映した値です。職種別・年齢別の給与は公表されていないため、応募する場合は求人票の給与と評価制度をご確認ください。
        </p>

        <h2>事業と業績</h2>
        <Table
          right={false}
          head={["サービス", "内容"]}
          rows={[
            ["採用支援サービス（売上の88.4%）", "バイトル・マイナビ・Indeedなどの求人広告の提案、面接後・内定後のフォロー、HRテックによる採用業務の効率化"],
            ["新卒採用サービス「WinC」", "社長の考え方で企業を探す就職支援サイト、採用イベント「WinC Audition」、新卒人材紹介「WinC Agent」"],
            ["中途採用サービス「WinC PRO」", "2025年7月開始。年収600万円以上の非公開ポジションを中心としたハイクラス向けの人材紹介"],
            ["人事コンサルティング「HRファネル」", "採用戦略の立案から書類選考・面接代行・スカウトまでの伴走支援"],
            ["採用ブランディングサービス", "採用ホームページなどの制作"],
          ]}
        />
        <Table
          head={["決算期", "売上高", "営業利益"]}
          rows={[
            ["2025年3月期", "13億5,957万円", "7,330万円"],
            ["2026年3月期", "15億3,448万円（12.9%増）", "1億596万円（44.6%増）"],
          ]}
        />
        <p className="mb-10">
          会社の沿革では、2012年3月にディップから「バイトル」のTOPパートナーに認定され、2026年4月には Indeed の認定パートナー制度で「ゴールドパートナー」に認定されたと記載しています。支社は名古屋・大阪・福岡にあり、有料職業紹介事業の許可（13-ユ-305254）を2012年4月に取得しています。
        </p>

        <h2>求職者が使えるサービス</h2>
        <Table
          right={false}
          head={["サービス", "対象", "特徴（公表資料の説明）"]}
          rows={[
            ["WinC PRO", "中途（ハイクラス）", "エントリー後に社長・経営者とのカジュアル面談を必ず行う。管理職や即戦力人材の採用が中心"],
            ["WinC Agent", "新卒の学生", "専任のアドバイザーが付き、エントリーシートの添削や面接練習も行う"],
            ["WinC（サイト）", "新卒の学生", "「社長の取り組む社会課題」「社長の出身地」などで企業を探せる。会いたい社長にオファーを送れる"],
            ["WinC Audition", "新卒の学生", "社長・経営者と学生が集まる採用イベント。相互に点数を付けてマッチングする"],
          ]}
        />
        <h3 className="font-bold text-navy mb-2">厚生労働省に届け出た職業紹介の実績</h3>
        <p>厚生労働省の「人材サービス総合サイト」で、許可番号13-ユ-305254（東京都の事業所「東京営業本部」）の公表値を確認しました。新卒・中途の区別はありません。</p>
        <Table
          head={["情報登録年度", "就職者数", "うち無期雇用", "6か月以内の離職者"]}
          rows={[
            ["令和2年度", "20人", "20人", "0人"],
            ["令和3年度", "18人", "18人", "0人"],
            ["令和4年度", "7人", "7人", "0人"],
            ["令和5年度", "20人", "20人", "0人"],
            ["令和6年度", "26人", "26人", "0人"],
            ["令和7年度", "44人", "44人", "2人"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※離職者は無期雇用で就職した人のうち就職後6か月以内に離職した人数です。「離職したか判明しない人」は各年度0人です。令和7年度の手数料実績率は、営業の職業で25.0%と公表されています。</p>
        <p className="mb-10">
          人材紹介で就職した人は令和7年度で44人と、事業全体から見ると小さな規模です。中途採用向けのWinC PROは2025年7月に始まった新しいサービスで、公表資料にはWinC PRO単独の紹介実績の記載がありませんでした。総合型の転職エージェントと比べるときは、扱う求人の業種や地域を面談で確認してください。
          転職エージェントの選び方は<Link href="/knowledge/agent-urajijo/" className={link}>転職エージェントの裏事情</Link>でも解説しています。
        </p>

        <h2>社員・元社員の口コミサイトでの評判</h2>
        <p>就活会議のプレシャスパートナーズのページでは、社員・元社員による総合評価は5点満点中3.0（口コミ回答数92件）と表示されています。この評点と口コミは、転職会議から転載されたものです。</p>
        <Table
          head={["項目", "評点"]}
          rows={[
            ["総合評価", "3.0"],
            ["やりがい", "3.5"],
            ["女性の働きやすさ", "3.6"],
            ["福利厚生", "3.4"],
            ["社員・管理職", "3.3"],
            ["スキルアップ", "3.2"],
            ["成長・将来性", "2.9"],
            ["年収・評価", "2.8"],
            ["入社後のギャップ", "2.4"],
            ["ワークライフ", "2.3"],
          ]}
        />
        <p className="mb-4">項目別では「女性の働きやすさ」「やりがい」の評点が高く、「ワークライフ」「入社後のギャップ」の評点が低くなっています。OpenWorkの企業ページは、社員クチコミの数が足りず評価が表示されていませんでした。いずれも個人の投稿にもとづく評価で、口コミ本文は転載していません。</p>
        <p className="text-xs text-text-muted mb-10">出典：<a href="https://syukatsu-kaigi.jp/companies/88176" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">就活会議「プレシャスパートナーズの新卒採用・就職・企業情報」</a>（評点・口コミは転職会議からの転載）、<a href="https://www.openwork.jp/a0C1000000qcxe6/analysis/" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">OpenWork「プレシャスパートナーズの企業分析」</a>。いずれも2026年12月19日取得。件数・評点は取得日時点の値です。</p>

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
