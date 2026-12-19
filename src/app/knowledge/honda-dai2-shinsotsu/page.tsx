import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/honda-dai2-shinsotsu/" },
  title: "ホンダに第二新卒で入れる？新卒採用は2023年4月以降の卒業なら職歴があっても応募可・キャリア採用547件中「第二新卒歓迎」は4件【公式で確認】",
  description:
    "ホンダ（本田技研工業）に第二新卒で入れるかを公式採用サイトで確認しました。新卒採用は2023年4月〜2026年3月に卒業した方も応募でき、短期間の職歴があっても応募資格を満たせば対象です。キャリア採用の掲載求人547件のうち「第二新卒歓迎」と書かれた4件と、「未経験歓迎」のタグ50件もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ホンダに第二新卒で入れる？新卒採用・キャリア採用の条件を公式採用サイトで確認",
    description: "ホンダの新卒採用の応募資格（卒業時期）と、キャリア採用547件の「第二新卒歓迎」「未経験歓迎」の件数をまとめています。",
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
    q: "社会人経験があってもホンダの新卒採用に応募できますか？",
    a: "卒業時期の条件を満たせば応募できます。新卒採用の募集要項（2027年度入社）では、4年制大学・大学院・高等専門学校（専攻科）を2023年4月〜2026年3月に卒業・修了した方も応募資格に含めています。公式の採用FAQでも「短期間の職歴がありますが、応募できますか」に対し、応募資格を満たす方であれば新卒採用での応募が可能と回答しています。",
  },
  {
    q: "ホンダのキャリア採用に「第二新卒歓迎」の求人はありますか？",
    a: `${CHECKED}にキャリア採用サイトの求人一覧に掲載されていた547件のうち、求人名に「第二新卒歓迎」と書かれていたのは4件です。経理・財務（ポテンシャル・第二新卒歓迎）、次世代パワートレインの適合・検証、大型二輪ICEの制御システム開発、大型二輪ICEの電装システム開発の設計・研究業務でした。`,
  },
  {
    q: "未経験の職種に応募できる求人はありますか？",
    a: `キャリア採用の求人一覧には「未経験歓迎」のタグが付いた求人が50件ありました（${CHECKED}時点・547件中）。新卒採用にも、入社後の配属面談で初期配属先を決める「ポテンシャル採用コース」があり、職種別採用コースと併願できます。`,
  },
  {
    q: "ホンダの新卒採用はどの会社の採用ですか？",
    a: "新卒採用は、本田技研工業・本田技術研究所・ホンダ・レーシング・ホンダアクセスの4社が合同で行っていると募集要項に記載されています。",
  },
];

const related: [string, string][] = [
  ["ホンダ（本田技研工業）への転職は難しい？平均年収と中途採用", "/company/honda/"],
  ["トヨタに第二新卒で入れるか", "/knowledge/toyota-dai2-shinsotsu/"],
  ["日立に第二新卒で入れるか", "/knowledge/hitachi-dai2-shinsotsu/"],
  ["メーカーの年収ランキング", "/company/maker-salary/"],
  ["第二新卒で大手企業に転職できるか", "/knowledge/dai2-shinsotsu-ote/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];

const sources: [string, string][] = [
  ["Honda新卒採用サイト 採用情報（応募コース・募集要項）", "https://www.honda-recruit.jp/information/recruiting/index.html"],
  ["Honda新卒採用サイト 応募コース（技術系の活かせる学問・初期配属地）", "https://www.honda-recruit.jp/information/job/index.html"],
  ["Honda新卒採用サイト 採用に関するFAQ", "https://www.honda-recruit.jp/information/faq/index.html"],
  ["Honda 採用情報（新卒・キャリア）", "https://global.honda/jp/jobs/"],
  ["Honda キャリア採用サイト", "https://www.honda-jobs.com/"],
  ["Honda キャリア採用 募集職種一覧", "https://honda-career.snar.jp/index.aspx"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ホンダに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ホンダに第二新卒で入れる？卒業後3年以内なら新卒採用、それ以降はキャリア採用が入口
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>ホンダには第二新卒でも応募できます。</strong>新卒採用（2027年度入社）の応募資格には、2026年4月〜2027年3月に卒業見込みの方に加えて、<strong>2023年4月〜2026年3月に卒業・修了した方</strong>が含まれています。公式の採用FAQでは、短期間の職歴があっても応募資格を満たせば新卒採用で応募できると回答しています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            キャリア採用では、{CHECKED}に求人一覧に掲載されていた547件のうち、求人名に「第二新卒歓迎」と書かれていたのは4件、「未経験歓迎」のタグが付いていたのは50件でした。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、Hondaの新卒採用サイトとキャリア採用サイトで確認した内容です。求人は随時入れ替わります。</p>
        </div>

        <h2>新卒採用の応募資格（2027年度入社）</h2>
        <Table
          right={false}
          head={["項目", "募集要項の記載"]}
          rows={[
            ["卒業時期", "4年制大学・大学院・高等専門学校（専攻科）を2026年4月〜2027年3月に卒業・修了見込み、または2023年4月〜2026年3月に卒業・修了"],
            ["その他の条件", "国内外を問わず勤務可能な方。卒業が2027年4月〜9月の方も応募可（入社時期は個別相談）"],
            ["職歴", "採用FAQで「短期間の職歴」があっても応募資格を満たせば新卒採用で応募可と回答"],
            ["応募コース", "総合職職種別採用コース（初期配属の職種が決まっている）と総合職ポテンシャル採用コース（内定後の配属面談で決定）。併願可"],
            ["募集会社", "本田技研工業・本田技術研究所・ホンダ・レーシング・ホンダアクセスの4社合同"],
          ]}
        />
        <p className="mb-4">
          2023年4月以降に卒業した方は、社会人1〜3年目でも新卒採用の対象です。同じ自動車メーカーの<Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタ</Link>も、2027年度入社の新卒採用で2023年4月以降の卒業を条件にしています。
          なお、博士課程後期を修了見込みの方は、キャリア（中途）採用での応募を推奨すると書かれています。
        </p>
        <Table
          head={["待遇（職種別採用コース）", "募集要項の記載"]}
          rows={[
            ["初任給（学部・高専専攻科卒）", "270,000円（2025年度実績）"],
            ["初任給（修士了）", "295,700円（2025年度実績）"],
            ["賞与", "年2回・6.9か月（2025年度実績）"],
            ["年間休日", "121日"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※ポテンシャル採用コースの募集要項には2023年度実績（学部卒251,000円・賞与6.3か月）が記載されています。最新の金額は公式の募集要項で確認してください。</p>

        <h2>キャリア採用547件のうち第二新卒・未経験に関係する求人</h2>
        <Table
          head={["区分", "求人数"]}
          rows={[
            ["求人一覧に掲載された求人（合計）", "547件"],
            ["「未経験歓迎」のタグ付き", "50件"],
            ["「ミドルシニア」のタグ付き", "29件"],
            ["求人名に「第二新卒歓迎」と記載", "4件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、キャリア採用の募集職種一覧（honda-career.snar.jp）に表示された求人を当サイトで集計しました。タグは求人一覧に表示されたものです。</p>
        <Table
          right={false}
          head={["「第二新卒歓迎」と書かれた求人", "職種の領域"]}
          rows={[
            ["経理・財務（ポテンシャル・第二新卒歓迎）", "経理・財務（勤務地：東京都港区・埼玉県和光市）"],
            ["次世代パワートレイン（実車/エンジン）システムにおける適合、検証", "研究開発"],
            ["制御システム開発業務（大型二輪ICE）", "二輪の研究開発"],
            ["電装システム開発における設計/研究業務（大型二輪ICE〈内燃機関〉）", "二輪の研究開発"],
          ]}
        />
        <p className="mb-10">
          キャリア採用の求人の多くは、研究開発や生産技術などの経験者を対象にしています。社会人経験が3年を超えた方は、「第二新卒歓迎」や「未経験歓迎」の求人を中心に、自分の経験と近い職種から探すと条件に合う求人を見つけやすくなります。
          ホンダの平均年収や中途採用の全体像は、<Link href="/company/honda/" className={link}>ホンダへの転職ガイド</Link>で解説しています。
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
