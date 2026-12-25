import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/kinyu-salary/" },
  title: "金融業界の年収ランキング【2026年・有価証券報告書】メガバンク・証券・損保8社を一次データで比較",
  description:
    "メガバンク3グループ・大手証券・大手損保の平均年収を有価証券報告書の記載値（2026年3月期）でランキングしています。大和証券グループ1,793万円・東京海上HD1,487万円・野村HD1,420万円・三井住友FG1,180万円ほか8社を掲載し、持株会社単体の数値の意味と採用の入口まで解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "金融業界の年収ランキング【2026年・有価証券報告書】",
    description: "メガバンク・証券・損保8グループの平均年収を有価証券報告書の記載値でランキングしています。キャリア採用の入口も解説します。",
  },
};

// 年収は各社ページ掲載の有価証券報告書で検証した数値（決算期付き）。各社ページと必ず一致させること。
const ranking = [
  { rank: 1, slug: "daiwa", name: "大和証券グループ本社", salary: "約1,793万円", term: "2026年3月期", note: "2年で+494万円の急上昇です。市況・業績連動の性格が強い持株会社単体の値です。", hd: true, field: "証券" },
  { rank: 2, slug: "tokio-marine", name: "東京海上HD", salary: "約1,487万円", term: "2026年3月期", note: "東京海上日動火災保険を中核とする保険グループです。直近3期は約1,390万〜1,535万円の範囲です。", hd: true, field: "損害保険" },
  { rank: 3, slug: "nomura", name: "野村HD", salary: "約1,420万円", term: "2026年3月期", note: "野村證券を中核とする証券グループです。持株会社単体の従業員は204人、平均勤続年数は4年4ヶ月で、野村證券などとの兼務者690人は含みません。", hd: true, field: "証券" },
  { rank: 4, slug: "sompo", name: "SOMPO HD", salary: "約1,259万円", term: "2026年3月期", note: "損保ジャパンと介護のSOMPOケアを展開しています。2024年3月期の約1,455万円から2025年3月期に約1,218万円へ下がり、直近2期は1,200万円台です。", hd: true, field: "損害保険" },
  { rank: 5, slug: "ms-ad", name: "MS&ADインシュアランスGHD", salary: "約1,237万円", term: "2026年3月期", note: "三井住友海上・あいおいの2大損保を擁するグループです。平均勤続21.7年の長期就業型です。", hd: true, field: "損害保険" },
  { rank: 6, slug: "smfg", name: "三井住友FG", salary: "約1,180万円", term: "2026年3月期", note: "3メガバンクで最高値です。2年連続で上昇しています。", hd: true, field: "銀行" },
  { rank: 7, slug: "mufg", name: "三菱UFJ FG", salary: "約1,170万円", term: "2026年3月期", note: "三菱UFJ銀行を中核とする金融グループです。2年で+123万円上昇しています。", hd: true, field: "銀行" },
  { rank: 8, slug: "mizuho-fg", name: "みずほFG", salary: "約1,166万円", term: "2026年3月期", note: "銀信証一体運営を進めています。2年連続で上昇しています。2026年3月期から海外勤務者を算定対象から除いており、同じ基準での対前事業年度増減率は4.9%です。", hd: true, field: "銀行" },
];

const faqData = [
  {
    q: "金融業界で平均年収が一番高いのはどこですか？",
    a: "各社の有価証券報告書の原本(2026年3月期・2026年12月17日確認)では、大和証券グループ本社が約1,793万円でトップです。東京海上HD 約1,487万円、野村HD 約1,420万円が続きます。ただしいずれも持株会社単体の数値であり、年度により大きく変動します。",
  },
  {
    q: "この数値は銀行員・証券マン全体の平均年収ですか？",
    a: "いいえ。有価証券報告書の平均年間給与は「提出会社(持株会社)単体」の数値で、本社機能に勤務する社員中心の平均です。三菱UFJ銀行や野村證券など事業会社の全行員・全社員の平均とは母集団が異なります。2026年3月期の有価証券報告書には、主な事業会社の平均年間給与も記載されており、三菱UFJ銀行9,143千円・三井住友銀行9,338千円・みずほ銀行8,701千円・野村證券13,253,240円などです。本ページの「主な事業会社の平均年間給与」の表をご覧ください。",
  },
  {
    q: "メガバンク3行の年収に差はありますか？",
    a: "持株会社単体の有価証券報告書の数値では、三井住友FG 約1,180万円・三菱UFJ FG 約1,170万円・みずほFG 約1,166万円と、3グループが1,100万円台後半にほぼ横並びです(2026年3月期)。3行とも2年連続で上昇しています。",
  },
  {
    q: "未経験から金融業界へ転職できますか？",
    a: "職種によります。銀行・証券・損保の中核業務は経験者採用が中心ですが、近年はIT・デジタル・データサイエンス職の職種別採用が全グループで拡大しており、金融未経験のエンジニアの入口が広がっています。損保の損害サポートや介護事業(SOMPOケア等)など、異業種経験が活きる職種もあります。",
  },
  {
    q: "金融業界の中途採用はどこに応募すればいいですか？",
    a: "事業会社(三菱UFJ銀行・三井住友銀行・野村證券・東京海上日動・損保ジャパン・三井住友海上など)が公式のキャリア採用サイトで募集要項や職務一覧を公開しています(2026年12月21日確認)。みずほのキャリア採用サイトは確認時点でメンテナンス中で、内容を確認できませんでした。あわせて転職エージェントやスカウト型サービスで募集状況を確認する方法もあります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "金融業界の年収ランキング【有価証券報告書準拠】",
  dateModified: "2026-12-21",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/kinyu-salary/" },
  inLanguage: "ja",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ItConsultantSalaryRanking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "金融業界の年収ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            金融業界の年収ランキング【2026年・有価証券報告書】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            メガバンク・証券・損保8グループの平均年収を、有価証券報告書の記載値（平均年間給与・決算期明記）のみにもとづいてランキング形式でまとめています。ネット上に多い「推定年収」ではなく、各社がEDINETに提出した一次データにもとづく数値です。持株会社単体と事業会社の違い、中途採用の入口もあわせて解説します。
          </p>
        </div>

        <h2>有価証券報告書準拠 金融業界年収ランキング</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">順位</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">分野</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年間給与（有価証券報告書）</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">決算期</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((r) => (
                <tr key={r.slug} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.rank}位</td>
                  <td className="py-3 px-4">
                    <Link href={`/company/${r.slug}/`} className="text-teal font-bold hover:underline">{r.name}</Link>
                    {r.hd && <span className="ml-2 text-xs bg-warm-gray rounded-full px-2 py-0.5 text-text-muted">HD単体値</span>}
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{r.field}</td>
                  <td className="py-3 px-4 font-bold text-navy">{r.salary}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.term}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各社の有価証券報告書「従業員の状況」記載の平均年間給与（提出会社=持株会社単体・賞与含む）。事業会社(銀行・証券・保険会社本体)の平均とは母集団が異なります。直近3期分を各社の有価証券報告書の原本（EDINET）で2026年12月17日に確認しました。金額は万円未満を切り捨て、増減額は切り捨て後の値の差で示しています。8社とも2026年3月期で時点がそろっています。
        </p>

        <h2>金融8グループの平均年間給与の推移（直近3期・有価証券報告書の原本）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2024年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2025年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2026年3月期</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "大和証券グループ本社", d1: "S100TQDT", v1: "12,998,026円", d2: "S100VYQN", v2: "16,264,750円", d3: "S100YCMP", v3: "17,934,308円" },
                { name: "東京海上HD", d1: "S100TOZP", v1: "13,902,022円", d2: "S100VZFR", v2: "15,356,700円", d3: "S100YLS8", v3: "14,871,103円" },
                { name: "野村HD", d1: "S100TTEY", v1: "14,089,399円", d2: "S100VXTD", v2: "13,761,056円", d3: "S100YC5C", v3: "14,208,790円" },
                { name: "SOMPO HD", d1: "S100TNPG", v1: "14,550,657円", d2: "S100W7EG", v2: "12,183,576円", d3: "S100YC6Z", v3: "12,595,575円" },
                { name: "MS&ADインシュアランスGHD", d1: "S100TPAM", v1: "11,013,096円", d2: "S100W0ZR", v2: "11,435,904円", d3: "S100YNCJ", v3: "12,376,260円" },
                { name: "三井住友FG", d1: "S100TPKY", v1: "10,951千円", d2: "S100W0S7", v2: "11,342千円", d3: "S100YERK", v3: "11,803千円" },
                { name: "三菱UFJ FG", d1: "S100TRA1", v1: "10,477千円", d2: "S100W4FB", v2: "10,933千円", d3: "S100YJQO", v3: "11,702千円" },
                { name: "みずほFG", d1: "S100TNUK", v1: "10,727千円", d2: "S100VYQX", v2: "11,174千円", d3: "S100YF8Y", v3: "11,665千円" },
              ].map((r) => (
                <tr key={r.name} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.name}</td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d1}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v1}</a></td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d2}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v2}</a></td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d3}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v3}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※提出会社の平均年間給与を、各期の有価証券報告書の原本（EDINET、2026年12月17日確認）から記載単位のまま転記しています。金額から原本のPDFを開けます。算定範囲は期によって変わる場合があります。
        </p>

        <h2>主な事業会社の平均年間給与（2026年3月期）</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-4">持株会社の2026年3月期の有価証券報告書には、グループで従業員数が多い事業会社の平均年間給与も記載されています。銀行・証券・損保の現場を含む水準は、こちらの値が参考になります。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">従業員数</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年齢</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均勤続年数</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "大和証券（総合職）", emp: "5,234人", age: "38.7歳", tenure: "15.4年", pay: "14,313,037円", doc: "S100YCMP" },
                { name: "野村證券", emp: "11,076人", age: "42歳2ヶ月", tenure: "15年10ヶ月", pay: "13,253,240円", doc: "S100YC5C" },
                { name: "三井住友銀行", emp: "28,030人", age: "41歳2ヶ月", tenure: "17年6ヶ月", pay: "9,338千円", doc: "S100YERK" },
                { name: "三菱UFJ銀行", emp: "31,691人", age: "40.1歳", tenure: "15.8年", pay: "9,143千円", doc: "S100YJQO" },
                { name: "東京海上日動火災保険", emp: "16,064人", age: "42.6歳", tenure: "13.1年", pay: "9,059,913円", doc: "S100YLS8" },
                { name: "みずほ銀行", emp: "23,356人", age: "40.7歳", tenure: "16.3年", pay: "8,701千円", doc: "S100YF8Y" },
                { name: "三井住友海上火災保険", emp: "12,731人", age: "42.2歳", tenure: "14.8年", pay: "8,148,828円", doc: "S100YNCJ" },
                { name: "損害保険ジャパン", emp: "20,086人", age: "45.6歳", tenure: "16.7年", pay: "7,416,687円", doc: "S100YC6Z" },
              ].map((r) => (
                <tr key={r.name} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.name}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.emp}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.age}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.tenure}</td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.doc}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.pay}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各持株会社の有価証券報告書の原本（EDINET、2026年12月17日確認）の記載値です。平均年間給与は賞与及び基準外賃金を含みます。算定範囲は会社により異なり、大和証券は総合職のみ、銀行3行は海外の現地採用者を除く平均です。
        </p>

        <h2>各社の特徴と転職ガイド</h2>
        <div className="space-y-4 mb-8">
          {ranking.map((r) => (
            <div key={r.slug} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <h3 className="font-bold text-navy">{r.rank}位 {r.name} <span className="text-teal">{r.salary}</span><span className="text-xs text-text-muted ml-1">（{r.term}）</span></h3>
                <Link href={`/company/${r.slug}/`} className="text-teal text-sm hover:underline">転職ガイドを見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{r.note}</p>
            </div>
          ))}
        </div>

        <h2>ランキングを見るときの3つの注意点</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">「HD単体値」は本社の平均</h3>
            <p className="text-xs text-text-secondary leading-relaxed">持株会社の有価証券報告書の数値は、本社機能スタッフを中心とした平均です。事業会社の技術職の水準は求人票・エージェント経由で確認することをおすすめします。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">平均は年齢・勤続で上振れ</h3>
            <p className="text-xs text-text-secondary leading-relaxed">勤続年数が長く平均年齢が高い企業ほど、全社員平均は高く出ます。中途入社時の提示額とは異なる点にご留意ください。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">決算期・業績連動で変動</h3>
            <p className="text-xs text-text-secondary leading-relaxed">平均年間給与は賞与を含むため、年度により大きく動きます(大和証券Gは2年で+494万円、SOMPO HDは2025年3月期に約237万円の減少)。8社の決算期はいずれも2026年3月期です。</p>
          </div>
        </div>

        <h2>金融業界の転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人と情報を幅広く集めやすくなります。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。メガバンクから地銀・保険・証券まで幅広い求人を扱っています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。金融の同業比較・年収レンジ把握がしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。管理職・高度専門職クラスの市場価値の把握に適しています。金融ハイクラス求人が多く集まります。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ハイクラス・金融専門職に強みがあります。銀行・証券・保険のミドル〜ハイクラス層の転職に適しています。" },
          ].map((agent) => (
            <div key={agent.name} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{agent.name}</h3>
                <Link href={agent.href} className="text-teal text-sm hover:underline">詳細を見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{agent.desc}</p>
            </div>
          ))}
        </div>

        <h2>よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">金融業界への転職を考えたら</h2>
          <p className="text-white/70 text-sm mb-6">各社の転職ガイドで一次データを確認したうえで、ポジションごとの詳細は転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/knowledge/nissay-dai2-shinsotsu/" className="btn-outline px-8 py-3">日本生命に第二新卒で入れるか</Link>
            <Link href="/company/maker-salary/" className="btn-outline px-8 py-3">メーカーの年収ランキングも見る</Link>
            <Link href="/company/game-salary/" className="btn-outline px-8 py-3">ゲーム会社の年収ランキングも見る</Link>
            <Link href="/company/" className="btn-accent px-8 py-3">企業別転職ガイド一覧を見る</Link>
          </div>
        </div>
      </article>
    </>
  );
}
