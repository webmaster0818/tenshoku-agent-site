import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/cybozu-dai2-shinsotsu/" },
  title: "サイボウズに第二新卒で入れる？新卒採用は就業経験1年未満まで・キャリア採用36件中「第二新卒歓迎」は2件【公式で確認】",
  description:
    "サイボウズに第二新卒で入れるかを公式採用サイトで確認しました。新卒採用は既卒でも就業経験1年未満なら応募でき、年齢制限はありません。キャリア採用の公開求人36件を全件開き、必須の経験年数と「第二新卒歓迎」の求人を集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "サイボウズに第二新卒で入れる？新卒採用は就業経験1年未満まで・キャリア採用36件中「第二新卒歓迎」は2件【公式で確認】",
    description: "サイボウズの採用区分（新卒・キャリア・ポテンシャル）と、キャリア採用36件の必須経験年数を公式情報でまとめています。",
  },
};

const CHECKED = "2026年12月19日";
const R = "https://cybozu.co.jp/recruit";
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
    q: "サイボウズの新卒採用に、働いたことがある人は応募できますか？",
    a: "就業経験が1年未満であれば応募できます。公式の募集要項一覧では、新卒採用の対象を「就業経験なし、または就業経験が1年未満の方」としています。就業経験は原則として正社員や契約社員などでの勤務を指し、アルバイトやインターンシップは含まれません。年齢制限は特に定めていないと案内されています。",
  },
  {
    q: "サイボウズのキャリア採用に第二新卒で応募できますか？",
    a: `公式のよくある質問で「第二新卒での応募は可能ですか？」に「はい、可能です」と回答しています。ただし、${CHECKED}に公開されていたサイボウズ本体のキャリア採用36件のうち、募集要項に「第二新卒歓迎」と書かれていたのは営業（広島）と営業（福岡）の2件で、どちらも法人営業などの経験2年以上が必須でした。`,
  },
  {
    q: "未経験の職種に挑戦できる採用枠はありますか？",
    a: `「ポテンシャル採用」という、IT業界・職種未経験の方向けのチャレンジ採用枠があります。ただし${CHECKED}の時点では「現在募集中の職種はございません」と表示されていました。キャリア採用では、営業（茨城・栃木／新潟・長野）が「企業での就業経験（職種・業界不問）」を必須条件とし、営業未経験者の想定年収を560万円からとしています。`,
  },
  {
    q: "サイボウズはキャリア採用の比率が高いのですか？",
    a: "公式のよくある質問に掲載された実績では、キャリア採用の比率は2023年72%（163名中117名）、2024年65%（101名中66名）、2025年62%（101名中63名）です。採用の6割以上をキャリア採用が占めています。",
  },
];
const related: [string, string][] = [
  ["サイボウズへの転職は難しい？平均年収と中途採用", "/company/cybozu/"],
  ["SaaS企業の年収ランキング", "/company/saas-salary/"],
  ["NECに第二新卒で入れるか", "/knowledge/nec-dai2-shinsotsu/"],
  ["富士通に第二新卒で入れるか", "/knowledge/fujitsu-dai2-shinsotsu/"],
  ["第二新卒はいつまでか", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];
const sources: [string, string][] = [
  ["サイボウズ 募集要項一覧（エントリー条件・キャリア採用の求人一覧）", `${R}/entry/`],
  ["サイボウズ 採用に関するよくあるご質問", `${R}/entry/faq/`],
  ["サイボウズ ポテンシャル採用", `${R}/entry/potential/`],
  ["サイボウズ 新卒採用", `${R}/entry/newgrad/`],
  ["サイボウズ キャリア採用 営業（広島）", `${R}/entry/career/sales-hiroshima.html`],
  ["サイボウズ キャリア採用 営業（福岡）", `${R}/entry/career/sales-fukuoka.html`],
  ["サイボウズ キャリア採用 営業（茨城・栃木／新潟・長野）", `${R}/entry/career/sales-kitakanto-tokyo.html`],
  ["サイボウズ キャリア採用 iOSエンジニア", `${R}/entry/career/ios-engineer.html`],
  ["サイボウズ キャリア採用 Androidエンジニア", `${R}/entry/career/android-engineer.html`],
  ["サイボウズ キャリア採用 エンジニアマーケティング", `${R}/entry/career/engineer-marketing.html`],
  ["サイボウズ キャリア採用 クラウド基盤エンジニア（Platform QA）", `${R}/entry/career/cloudplatform-qa-engineer.html`],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "サイボウズに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            サイボウズに第二新卒で入れる？就業経験1年未満なら新卒採用、1年以上ならキャリア採用が入口
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>サイボウズには第二新卒でも応募できます。</strong>どの採用に応募するかは就業経験の長さで分かれます。公式の募集要項一覧では、就業経験が1年未満の方は新卒採用、就業経験があり希望職種が決まっている方はキャリア採用と案内しています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            当サイトでキャリア採用の公開求人36件を全件開いたところ、必須条件に経験年数の記載がない求人が11件、1〜2年以上が9件、3年以上が11件、5年以上が5件でした。「第二新卒歓迎」と明記していたのは2件です。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、サイボウズの公式採用サイトで確認した内容です。求人は随時入れ替わります。</p>
        </div>

        <h2>採用区分ごとの応募条件</h2>
        <Table
          right={false}
          head={["採用区分", "対象（公式の募集要項一覧）", "第二新卒に関係する点"]}
          rows={[
            ["新卒採用", "就業経験なし、または就業経験が1年未満の方", "既卒でも応募可。アルバイト・インターンは就業経験に含まない。4月入社のみ"],
            ["キャリア採用", "就業経験があり、希望職種が決まっている方", "公式FAQで第二新卒の応募は「可能」。入社は原則オファーレター発行から6か月以内"],
            ["ポテンシャル採用", "就業経験はあるが希望職種の要件に満たない方、新しい職種に挑戦したい方", `${CHECKED}時点で募集中の職種なし`],
            ["障害者採用", "障害者採用の職種に限らず、どの職種にも応募可能", "—"],
          ]}
        />
        <p className="mb-10">
          社会人1年目の途中で転職を考えている方は、新卒採用の対象に入ります。新卒採用のエントリーは例年10月に始まり、締切は入社年の前年12月末と案内されています（採用状況により早く締め切る場合あり）。
          就業経験が1年を超えると新卒採用の対象から外れるため、キャリア採用の求人ごとの必須条件を確認することになります。
        </p>

        <h2>キャリア採用36件の必須経験年数</h2>
        <Table
          head={["必須条件にある経験年数", "求人数"]}
          rows={[
            ["年数の記載なし", "11件"],
            ["1年以上", "2件"],
            ["2年以上", "7件"],
            ["3年以上（目安を含む）", "11件"],
            ["5年以上（目安を含む）", "5件"],
            ["合計", "36件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、募集要項一覧に掲載されたサイボウズ本体のキャリア採用36件を当サイトで1件ずつ開き、「必須スキル・条件」に書かれた経験年数のうち最も短いものを数えました。グループ会社の求人9件とキャリア登録は含みません。</p>
        <p className="mb-4">
          経験年数の条件が2年以下の求人は36件中9件です。内訳は、iOSエンジニアとAndroidエンジニアが1年以上、営業職の多くが法人営業経験2年以上でした。
          年数の記載がない11件には、エンジニアリングマネージャーやシニアエンジニアなど、年数ではなく役割の経験を求める求人も含まれています。一方で、エンジニアマーケティングは「システム開発の基礎実務または学習経験」、クラウド基盤エンジニア（Platform QA）は「個人学習/活動レベルでも可」としており、実務年数が短い方でも条件を満たせる場合があります。
        </p>
        <p className="mb-10">
          想定年収の下限は、デザイナー職などの500万円から、シニアエンジニアの1,000万円まで求人によって異なります。営業職の多くは600万〜1,000万円で、営業未経験者を想定する営業（茨城・栃木／新潟・長野）は560万円からでした。
        </p>

        <h2>「第二新卒歓迎」と書かれた2件</h2>
        <Table
          right={false}
          head={["求人", "必須条件", "想定年収"]}
          rows={[
            ["営業（広島）", "法人営業経験2年以上（有形・無形、業界は不問）", "600万〜1,000万円"],
            ["営業（福岡）", "IT業界またはITコンサルティング業界での法人営業またはシステムエンジニアの実務経験2年以上など", "600万〜1,000万円"],
          ]}
        />
        <p className="mb-10">
          どちらの求人も「第二新卒歓迎」としながら、必須条件は経験2年以上です。社会人2〜3年目で法人営業やシステムエンジニアの経験がある方が対象になります。
          就業経験が1〜2年で職種を変えたい方は、ポテンシャル採用の再開や、就業経験があれば職種・業界を問わない営業（茨城・栃木／新潟・長野）のような求人を確認するとよいでしょう。
        </p>

        <h2>選考について公式に書かれていること</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>新卒採用</strong>：筆記テストはなく、書類選考と面接のみ。面接は基本的にオンラインで、職種によっては最終面接を対面で行う場合があります。</li>
          <li><strong>キャリア採用</strong>：書類選考→面接→内定の流れで、書類提出から約1か月半。面接は2〜3回を想定し、最終面接の前にバックグラウンドチェックがあります。</li>
          <li><strong>再応募</strong>：新卒・キャリアともに、前回のエントリーから1年以内の再応募は無効です（職種を変えても同じ）。</li>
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
