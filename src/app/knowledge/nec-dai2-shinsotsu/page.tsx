import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nec-dai2-shinsotsu/" },
  title: "NECに第二新卒で入れる？新卒採用は職歴の有無を問わず応募可・キャリア採用369件中「第二新卒歓迎」は10件【公式で確認】",
  description:
    "NEC（日本電気）に第二新卒で入れるかを公式採用サイトで確認しました。新卒採用は既卒の方も職歴の有無を問わず応募できます。キャリア採用の公開求人369件のうち「第二新卒歓迎」は10件で、その必須経験と想定年収を一覧にしています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "NECに第二新卒で入れる？新卒採用とキャリア採用の入口を公式で確認",
    description: "NECの新卒採用の応募資格と、キャリア採用で「第二新卒歓迎」と表示された10件の必須経験・想定年収をまとめています。",
  },
};

const CHECKED = "2026年12月19日";
const R = "https://group.nec/global/ja/recruit";
const J = "https://jobs.nec-careers.com/u/job.phtml";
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

const jobs: [string, string, string, string, string][] = [
  ["4596", "営業推進リーダー（防衛省向け大規模ITプラットフォームシステム）", "担当〜主任", "450万〜650万円", "関連業界での営業・インフラSE・営業推進・調達のいずれか5年以上"],
  ["4718", "ソリューション営業（大手保険会社向け）", "担当〜主任", "480万〜660万円", "ITソリューション営業3年以上"],
  ["4633", "ITインフラ技術スペシャリスト（航空・宇宙・防衛領域）", "担当〜主任", "480万〜660万円", "ITシステムの設計または構築の実務経験（年数の記載なし）"],
  ["2855", "DXアプリケーションエンジニア（メガバンク向け）", "担当", "450万〜650万円", "設計・コーディング・テストまでの一連の経験3年以上"],
  ["4578", "ITインフラエンジニア（海上自衛隊 艦内ITインフラシステム）", "担当〜主任", "400万〜560万円", "担当は設計工程・要件整理・顧客との打ち合わせ参加などのいずれかの経験（年数の記載なし）"],
  ["4501", "研究職（AI・ロボット向けICTプラットフォーム）", "担当〜主任", "570万〜790万円", "AIを含むシステムの開発経験・プログラミングスキル・ネットワークスペシャリスト試験相当の知識（年数の記載なし）"],
  ["4334", "ファシリティマネジメント（航空宇宙・防衛領域の事業所）", "担当〜課長相当", "480万〜660万円", "製造業での施設・設備管理またはファシリティマネジメントの実務経験（年数の記載なし）"],
  ["4409", "プロジェクトマネージャ（国家安全保障領域のシステム開発）", "主任〜課長相当", "主任 680万〜930万円", "主任はPM経験3年以上（5人以上のプロジェクト）"],
  ["4583", "プロジェクトマネージャー（情報処理・作戦支援システム）", "課長相当", "930万〜1,200万円", "PMまたはリーダーとして開発を推進した経験"],
  ["4577", "プロジェクトマネージャー（海上自衛隊 艦内ITインフラシステム）", "課長相当", "930万〜1,200万円", "PMまたはリーダーとして開発を推進した経験"],
];

const faq = [
  {
    q: "NECの新卒採用に、働いている人は応募できますか？",
    a: "応募できます。新卒採用の募集対象には「既卒の方で新規卒業予定者と同等の枠組みでの採用を希望される方（職歴の有無不問）」が含まれています。公式FAQでは、職歴がある方は原則キャリア採用としたうえで、新卒採用の入社条件に納得できる方は卒業後の年数にかかわらず新卒採用に応募できると説明しています。給与などの制度はすべて新卒採用のものが適用されます。",
  },
  {
    q: "NECのキャリア採用に「第二新卒歓迎」の求人はありますか？",
    a: `あります。${CHECKED}に公式のキャリア採用サイトで「第二新卒歓迎」のタグを選ぶと、公開求人369件のうち10件が表示されました。ただし10件のうち2件は課長相当、1件は主任以上の募集で、経験年数3年以上・5年以上を必須とする求人もあります。`,
  },
  {
    q: "NECのキャリア採用の年収はどのくらいですか？",
    a: "公式のキャリア採用FAQでは、年収水準を担当級450万〜620万円程度、主任級650万〜880万円程度と案内しています。グレードは経験とポテンシャルをもとに設定されます。求人ごとの想定年収は求人票に記載されています。",
  },
  {
    q: "新卒採用で入るといくらもらえますか？",
    a: "新卒採用の募集要項（2026年4月時点の予定）では、月額給与の例として、指導を受けながら実務経験を積む段階の職務が300,000円、入社後早期から自発的な業務遂行を期待される職務が320,800円と書かれています。給与は選考を通じて決まる担当職務で個別に設定されます。",
  },
];
const related: [string, string][] = [
  ["NECへの転職は難しい？平均年収と中途採用", "/company/nec/"],
  ["富士通に第二新卒で入れるか", "/knowledge/fujitsu-dai2-shinsotsu/"],
  ["日立製作所に第二新卒で入れるか", "/knowledge/hitachi-dai2-shinsotsu/"],
  ["NTTデータに第二新卒で入れるか", "/knowledge/nttdata-dai2-shinsotsu/"],
  ["サイボウズに第二新卒で入れるか", "/knowledge/cybozu-dai2-shinsotsu/"],
  ["第二新卒はいつまでか", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];
const sources: [string, string][] = [
  ["NEC 新卒採用 募集要項", `${R}/nec-newgraduate/recruitinfo`],
  ["NEC 新卒採用 FAQ", `${R}/nec-newgraduate/faq`],
  ["NEC 新卒採用トップ（2028新卒採用のマイページ登録）", `${R}/nec-newgraduate/`],
  ["NEC キャリア採用トップ", `${R}/nec-career/`],
  ["NEC キャリア採用 FAQ", `${R}/nec-career/faq`],
  ["NEC キャリア採用 職種一覧（タグ「第二新卒歓迎」「業界・領域未経験者OK」で絞り込み）", J],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "NECに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NECに第二新卒で入れる？新卒採用は職歴の有無を問わず応募でき、キャリア採用には「第二新卒歓迎」の求人が10件
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>NEC（日本電気）には第二新卒でも応募できます。</strong>入口は2つあります。1つは新卒採用で、募集対象に「既卒の方（職歴の有無不問）」が含まれています。もう1つはキャリア採用で、公開求人369件のうち10件に「第二新卒歓迎」のタグが付いていました。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            ただし、キャリア採用の「第二新卒歓迎」10件のうち、担当レベル（最も若手の区分）を含む求人は7件です。経験年数3年以上・5年以上を必須とする求人もあるため、社会人1〜2年目の方は新卒採用とあわせて検討することをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、NECの公式採用サイト（新卒採用・キャリア採用）で確認した内容です。求人の件数は日々変わります。</p>
        </div>

        <h2>新卒採用とキャリア採用の違い</h2>
        <Table
          right={false}
          head={["項目", "新卒採用", "キャリア採用"]}
          rows={[
            ["応募できる人", "大学・大学院・高専を卒業見込みの方と、新卒と同じ枠組みでの採用を希望する既卒の方（職歴の有無不問）", "求人票のMUST要件を満たす方。経験年数が浅い方はポテンシャルも見ると案内"],
            ["公式FAQの区分", "職務経験がない方は新卒採用", "職歴がある方はキャリア採用"],
            ["職種の決まり方", "エントリー時に領域・部門・職種を選ぶジョブマッチング採用", "求人ごとに応募（同時に3職種まで希望を出せる）"],
            ["給与", "月額300,000円・320,800円が例（2026年4月時点の予定）。制度はすべて新卒のもの", "担当級450万〜620万円程度・主任級650万〜880万円程度（公式FAQ）"],
            ["入社時期", "原則として卒業年の4月1日", "応募から内定まで1〜1か月半、内定受諾から入社まで2〜3か月程度"],
          ]}
        />
        <p className="mb-10">
          公式の新卒採用FAQは、職歴がある方には原則としてキャリア採用への応募を案内しています。そのうえで、職務経験の有無や卒業後の年数にかかわらず、新卒と同じ入社条件に納得できる方は新卒採用に応募できるとしています。
          新卒採用で入社すると給与体系などはすべて新卒の制度になるため、前職での経験を給与に反映させたい方はキャリア採用が合います。
        </p>

        <h2>キャリア採用の公開求人をタグで数えた結果</h2>
        <Table
          head={["タグ", "求人数"]}
          rows={[
            ["公開求人の合計", "369件"],
            ["第二新卒歓迎", "10件"],
            ["業界・領域未経験者OK", "28件"],
            ["課長職相当以上", "83件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、公式のキャリア採用サイトの職種一覧でタグを1つずつ選んで表示された件数です（当サイト集計）。「第二新卒歓迎」と「業界・領域未経験者OK」を同時に選ぶと38件となり、両方に該当する求人はありませんでした。</p>
        <p className="mb-10">
          公開求人のうち「第二新卒歓迎」は約2.7%、「業界・領域未経験者OK」は約7.6%です。一方で「課長職相当以上」は83件（約22.5%）あり、キャリア採用の中心は経験者の募集といえます。公式FAQでは、常時約300のポジションで採用していると説明しています。
        </p>

        <h2>「第二新卒歓迎」の10件の必須経験と想定年収</h2>
        <p>求人票ごとに、募集するランクと必須の経験（MUST要件）を確認しました。想定年収は、募集ランクのうち最も若手の区分の金額です。</p>
        <Table
          right={false}
          head={["求人番号", "職種", "募集ランク", "想定年収", "必須の経験"]}
          rows={jobs.map(([c, t, r, p, m]) => [c, t, r, p, m])}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}時点。求人番号4334は、ランクの記載が「課長相当〜主任」で、想定報酬には担当の金額も載っていたため「担当〜課長相当」としています。</p>
        <p className="mb-10">
          10件のうち7件は航空・宇宙・防衛や国家安全保障の領域の求人で、勤務地は9件が東京都（港区・品川区・府中市）、1件が神奈川県川崎市でした。
          担当レベルを含む7件のうち、経験年数を数字で求めているのは3件（3年以上が2件、5年以上が1件）です。残りの4件は年数の記載がなく、ITシステムの設計・構築、AIを含むシステム開発、施設・設備管理など、職種に関する実務経験を求めています。
          社会人経験が1〜2年で、IT・インフラ系の実務経験がある方は、年数の記載がない求人から確認すると探しやすくなります。
        </p>

        <h2>応募前に確認したい3つの点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>どちらの入口で応募するか</strong>：新卒採用とキャリア採用では給与制度も入社時期も異なります。新卒採用は原則として卒業年の4月入社です。</li>
          <li><strong>求人ごとのMUST要件</strong>：書類選考ではMUST要件に合うかを見ると公式FAQに書かれています。すべてを満たしていなくても面接に進む場合があるとも案内されています。</li>
          <li><strong>出社の頻度</strong>：防衛関連の求人の中には、リモートワークを「原則不可」としているものがあります。働き方の条件は求人票で確認してください。</li>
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
