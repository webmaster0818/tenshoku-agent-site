import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ibm-dai2-shinsotsu/" },
  title: "日本IBMに第二新卒で入れる？2028年度新卒採用は11職種中10職種で就業経験があっても応募可・キャリア採用18件の必須経験年数【公式採用ページで確認】",
  description:
    "日本IBMに第二新卒で入れるかを、2028年度新卒採用の職種別募集要項、公開求人18件、中途採用比率で確認しました。新卒採用は11職種中10職種が就業経験・職歴のある方も応募できます。職種別の給与490.2万〜700万円、グループ会社の条件も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "日本IBMに第二新卒で入れる？新卒採用は11職種中10職種で就業経験があっても応募可",
    description: "職種別の募集要項の応募資格と給与、公開求人18件の必須経験年数、中途採用比率を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");
const PDF = "https://www.ibm.com/downloads/documents/jp-ja/";

// 日本IBM 2028年度 新卒採用募集要項（職種別PDF）。s＝Reference Salary（基準給与年額・円）
const ANY = "就業経験の有無に関わらず応募可";
const GRAD = "既卒可。職歴の有無に関わらず新卒入社扱い";
const JOBS = [
  { k: "戦略コンサルタント", c: ANY, s: 4902000, id: "1227c12efab8b261" },
  { k: "デジタルビジネスコンサルタント", c: ANY, s: 4902000, id: "1227c12efab8b265" },
  { k: "ITスペシャリスト（コンサルティング）", c: ANY, s: 4902000, id: "1227c12efab8b263" },
  { k: "デザイナー", c: ANY, s: 4902000, id: "1227c12efab8b25f" },
  { k: "データサイエンティスト", c: ANY, s: 6007200, id: "1227c12efab8b25d" },
  { k: "AIイノベーター", c: "学歴不問。就業経験の有無を問わず応募可", s: 7000000, id: "15db805fff4249c9" },
  { k: "セールス", c: GRAD, s: 4902000, id: "18acdc3ac35606cd" },
  { k: "ソリューションエンジニア", c: GRAD, s: 4902000, id: "18acdc3ac35606cc" },
  { k: "製品開発エンジニア", c: GRAD, s: 6007200, id: "17f55bddaa44ea93" },
  { k: "製品テクニカル・サポートエンジニア", c: GRAD, s: 6007200, id: "17f55bddaa44ea92" },
  { k: "ITスペシャリスト（テクノロジー）", c: "「2027年既卒の方も応募可能」。職歴のある方の扱いは記載なし", s: 4902000, id: "16ddd5a57a3948f7" },
];

// 公開求人（日本勤務18件）のうちプロフェッショナル10件の必須経験年数の最小値
const YEARS = [
  { k: "年数の記載なし", v: 5, d: "Oracle Consultant、金融業界向けコンサルタントなど（導入経験や専門知識は必要）" },
  { k: "1〜2年以上", v: 0, d: "該当なし" },
  { k: "3年以上", v: 1, d: "Government & Regulatory Affairs Professional" },
  { k: "4年以上", v: 1, d: "IBM Quantum Algorithm Researcher" },
  { k: "5年以上", v: 3, d: "データサイエンティスト（金融業界担当）、Senior Attorney、Counsel" },
];

const RATIO = [
  { k: "日本IBM", a: "58%", b: "42%", c: "46%" },
  { k: "IJDS（日本アイ・ビー・エム デジタルサービス）", a: "25%", b: "20%", c: "22%" },
  { k: "ISE（日本アイ・ビー・エム システムズ・エンジニアリング）", a: "47%", b: "22%", c: "31%" },
];

const faq = [
  {
    q: "日本IBMに第二新卒の採用枠はありますか？",
    a: "「第二新卒」という名前の採用枠は、公式採用ページ・募集要項・公開求人18件のいずれにも見当たりませんでした（2026年12月15日確認）。ただし、2028年度新卒採用は、募集要項を確認した11職種のうち10職種で、就業経験や職歴のある方も応募できると明記されています。",
  },
  {
    q: "卒業して何年以内なら日本IBMの新卒採用に応募できますか？",
    a: "確認した2028年度の募集要項には、「卒業後○年以内」という上限は書かれていません。共通の条件は、2028年4月から日本国内でフルタイムで働けること、日本語で就労できる言語能力、英語で就労できる言語能力があるか習得する意思があることです。テクノロジー事業本部のITスペシャリストだけは「2027年既卒の方も応募可能」という書き方のため、それ以前に卒業した方や職歴のある方は事前に確認してください。",
  },
  {
    q: "日本IBMの新卒採用の給与はいくらですか？",
    a: "2028年度の募集要項の基準給与年額は、戦略コンサルタントやセールスなどが4,902,000円（月額408,500円）、データサイエンティストや製品開発エンジニアなどが6,007,200円（月額500,600円）、AIイノベーターが7,000,000円（月額583,334円）です。業績連動型の賞与は別に年1回あります。",
  },
  {
    q: "日本IBMの平均年収は公表されていますか？",
    a: "当サイトが確認した公式資料の範囲では、平均年間給与の公表は見当たりませんでした。日本IBMは上場しておらず、有価証券報告書で平均年間給与を確認することもできません。口コミサイトの値は回答者の集計のため、このページでは掲載していません。",
  },
  {
    q: "日本IBMの中途採用の割合はどのくらいですか？",
    a: "日本IBMの公式FAQでは、労働施策総合推進法に基づく中途採用比率を、2022年度58%、2023年度42%、2024年度46%と公表しています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "日本IBM 新卒採用 募集要項・マイページ登録の案内（2028年度）", url: "https://www.ibm.com/jp-ja/careers/career-opportunities" },
  { label: "IBM 求人検索（勤務地：日本）", url: "https://www.ibm.com/jp-ja/careers/search" },
  { label: "日本IBM 採用FAQ（中途採用比率・勤務場所・ハイブリッド勤務）", url: "https://www.ibm.com/jp-ja/careers/faq" },
  { label: "日本IBM 応募プロセス", url: "https://www.ibm.com/jp-ja/careers/application-process" },
  { label: "日本アイ・ビー・エム システムズ・エンジニアリング 採用情報", url: "https://www.ibm.com/jp-ja/careers/blog/ise-recruitment" },
  { label: "日本アイ・ビー・エム システムズ・エンジニアリング 新卒採用FAQ", url: "https://www.ibm.com/downloads/cas/ERQZNQ4X" },
  { label: "日本アイ・ビー・エム デジタルサービス 採用情報", url: "https://www.ibm.com/jp-ja/careers/blog/ijds-recruitment" },
  { label: "日本アイ・ビー・エム デジタルサービス 2028年度 新卒採用募集要項", url: `${PDF}107a02e957c8f324` },
  { label: "マイナビ2028 IBMグループ（会社提供の採用実績）", url: "https://job.mynavi.jp/28/pc/search/corp38/outline.html" },
  { label: "厚生労働省 女性の活躍推進企業データベース 日本アイ・ビー・エム", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=1217" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "日本IBMに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            日本IBMに第二新卒で入れる？2028年度新卒採用は11職種中10職種で就業経験があっても応募可【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "10／11職種", l: "就業経験・職歴があっても応募できる新卒採用（2028年度）" },
              { v: "490.2万〜700万円", l: "新卒採用の基準給与年額（職種別）" },
              { v: "18件", l: "日本勤務の公開求人（インターン6件を含む）" },
              { v: "46%", l: "中途採用比率（2024年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日本IBMには「第二新卒」という名前の採用枠は見当たりませんが、<strong>新卒採用に第二新卒の方も応募できます</strong>。
            2028年度の職種別募集要項を確認したところ、11職種のうち10職種が、就業経験や職歴のある方の応募を認めていました。
            一方、キャリア採用の公開求人に「第二新卒」「未経験」と書かれたものはなく、年数を示した求人は3年以上の経験が条件です。社会人経験が1〜2年の方には、新卒採用のほうが応募しやすい入口です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            日本IBMの採用ページ、募集要項、公開求人は、いずれも{CHECKED}に確認しました。新卒採用の締切日は公開ページに記載がなく、マイページで案内される内容は確認していません。
          </p>
        </div>

        <h2>2028年度新卒採用の職種別の応募資格と給与</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（募集要項）</th>
                <th className="p-3 text-left">既卒・就業経験のある方の扱い</th>
                <th className="p-3 text-right rounded-tr-lg">基準給与年額</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.id} className="border-b border-gray-100">
                  <td className="p-3"><a href={`${PDF}${x.id}`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x.k}</a></td>
                  <td className="p-3">{x.c}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.s)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本IBM 2028年度 新卒採用募集要項（{CHECKED}確認）。給与は募集要項の「Reference Salary（基準給与年額）」で、12等分した額が毎月支給されます。業績連動型賞与は別に年1回あります。インフラストラクチャーサービスエンジニアと研究員は、採用ページで「2028年度採用は現在未定」とされているため表に含めていません。</p>
        <p className="mb-4">
          セールスとソリューションエンジニアの募集要項には「職歴の有無に関わらず新卒入社扱いとなります」とあり、前職の経験は給与や等級に反映されない可能性があります。
          両職種とテクノロジー事業本部のITスペシャリストは、所定の研修を終えて等級が変わった場合の年収例として6,600,000円を示していますが、確約されるものではありません。
        </p>
        <p className="mb-10">
          共通の応募資格は、2028年4月から日本国内でフルタイムで就労できること、日本語で就労できる言語能力、英語で就労できる言語能力があるか習得する意思があることです。「卒業後○年以内」という上限の記載はありません。
          入社は原則2028年4月で、戦略コンサルタントなどコンサルティング系の4職種は10月入社の記載もあります。<strong>今の会社を辞めてから入社までの期間が長くなる</strong>ため、在職中に応募するほうが収入の面では安心です。
          ほかの大手企業の条件は<Link href="/knowledge/shakaijin-2nenme-tenshoku/" className={link}>社会人2年目の転職</Link>で一覧にしています。
        </p>

        <h2>キャリア採用の公開求人で求められる経験年数</h2>
        <p>日本勤務の公開求人は18件で、内訳はプロフェッショナル10件、エントリーレベル2件、インターンシップ6件でした。プロフェッショナル10件の必須経験年数は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須の経験年数（最も短い記載）</th>
                <th className="p-3 text-right">求人数</th>
                <th className="p-3 text-left rounded-tr-lg">主な求人</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.k}</td>
                  <td className="p-3 text-right">{x.v}件</td>
                  <td className="p-3">{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※IBMの求人検索で勤務地を日本に絞り込み、18件すべての本文を当サイトで確認しました（{CHECKED}時点）。募集会社はいずれも日本IBMです。</p>
        <p className="mb-10">
          エントリーレベルの2件は、テクニカルサポート職（横浜）と、新卒向けの研究員です。テクニカルサポート職は学士号と英語力（CEFR B2）が必須で、経験年数の条件はなく、サポート経験は歓迎要件とされています。英語力に自信のある第二新卒の方は、応募できる可能性がある求人です。
          公開求人の本文に給与の記載はないため（研究インターンを除く）、選考の中で等級と基準給与を確認する必要があります。応募は1件ずつですが、応募する求人の数に制限はありません（公式の応募プロセス）。
        </p>

        <h2>グループ会社（ISE・IJDS）の条件</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "ISE（日本アイ・ビー・エム システムズ・エンジニアリング）：職務経験があっても新卒採用に応募可", d: "新卒採用FAQに「職務経験がある場合でも、新卒者としてご応募いただくことができます。」とあります。2028年度の募集職種はITスペシャリストで、基準給与年額は4,902,000円です。選考はエントリーシート、Webテスト、書類選考、一次面接、二次面接の順です。" },
            { t: "IJDS（日本アイ・ビー・エム デジタルサービス）：既卒者の扱いは募集要項に記載なし", d: "2028年度の募集要項の応募要件は、2028年4月からの就労と日本語能力で、既卒者や就業経験者の可否は書かれていません。基準給与年額はアプリケーション・スペシャリストが3,900,000円、アプリケーション・エンジニアとクラウド・エンジニアが3,200,400円です。キャリア採用の求人は、確認時点でIBMの求人検索に掲載がありませんでした。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>中途採用比率と新卒採用の人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（中途採用比率）</th>
                <th className="p-3 text-right">2022年度</th>
                <th className="p-3 text-right">2023年度</th>
                <th className="p-3 text-right rounded-tr-lg">2024年度</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.a}</td>
                  <td className="p-3 text-right">{x.b}</td>
                  <td className="p-3 text-right">{x.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本IBM 採用FAQの公表値（労働施策総合推進法に基づく中途採用比率）。2025年度の値は確認時点で掲載されていません。</p>
        <p className="mb-10">
          日本IBMの新卒の採用実績は、2023年486名、2024年437名、2025年543名です（マイナビ2028の会社掲載情報）。新卒採用の人数が多く、職種別に応募できるため、第二新卒の方にとっても新卒採用は規模の大きい入口といえます。
          正社員の平均継続勤務年数は男性13.2年・女性9.5年、月平均の残業時間は20.1時間、有給休暇の取得率は62%です（女性の活躍推進企業データベース・2025年12月時点の掲載）。従業員数と平均年間給与の公表は見当たりませんでした。
        </p>

        <h2>第二新卒で応募する前の確認点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>新卒採用で入社すると、職種によっては職歴があっても新卒扱いになります。今の年収と基準給与年額を比べてから応募を決めることをおすすめします。</li>
          <li>AIイノベーター・セールス・ソリューションエンジニアの勤務地は東京です。公式FAQでは、勤務場所の変更範囲を「本社および全国の事業所」としています。</li>
          <li>在宅勤務と出社の割合は事業部門によって異なると公式FAQで説明されています。</li>
          <li>コンサルティング職を志望する方は、<Link href="/knowledge/dai2-shinsotsu-consul/" className="text-teal underline">第二新卒のコンサル転職</Link>で他社の採用区分も比べられます。</li>
        </ul>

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
          <li><Link href="/knowledge/shakaijin-2nenme-tenshoku/" className={link}>社会人2年目の転職</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujitsu-dai2-shinsotsu/" className={link}>富士通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/salesforce-dai2-shinsotsu/" className={link}>セールスフォースに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。職種別の募集要項は、表の職種名のリンク先です。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
