import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "陸運・物流の年収ランキング【2026年・有価証券報告書】ヤマト・日通ほか8社を一次データで比較",
  description:
    "陸運・物流8社の平均年収を有価証券報告書の記載値でランキングしています。ヤマトホールディングス1,248万円・三菱倉庫943万円・住友倉庫844万円・NIPPON EXPRESSホールディングス833万円ほかを掲載し、持株会社単体値とドライバー職の水準の違い、2024年問題以降の推移まで解説します。",
  alternates: { canonical: "/company/butsuryu-salary/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "陸運・物流の年収ランキング【2026年・有価証券報告書】",
    description: "陸運・物流8社の平均年収を有価証券報告書の記載値でランキングしています。持株会社単体値の注意点とキャリア採用の入口も解説します。",
  },
};

// 年収は各社ページ掲載の有価証券報告書で検証した数値（決算期付き）。各社ページと必ず一致させること。
const ranking = [
  { rank: 1, slug: "yamato-hd", name: "ヤマトホールディングス", salary: "約1,248万円", term: "2026年3月期", note: "宅急便のヤマト運輸を中核とする持株会社です。8社で唯一の1,000万円台ですが、持株会社単体の値です（平均36.4歳・勤続10.3年）。", field: "持株会社(宅配)" },
  { rank: 2, slug: "mitsubishi-logistics", name: "三菱倉庫", salary: "約943万円", term: "2026年3月期", note: "倉庫・港湾運送に加えて不動産事業を併営しています。倉庫系で最高水準です。", field: "倉庫・不動産" },
  { rank: 3, slug: "sumitomo-soko", name: "住友倉庫", salary: "約844万円", term: "2026年3月期", note: "倉庫・港湾運送・国際輸送を手がけています。2025年3月期・2026年3月期と2期続けて上昇しています(790→814→844万円)。", field: "倉庫・国際輸送" },
  { rank: 4, slug: "nippon-express", name: "NIPPON EXPRESSホールディングス", salary: "約833万円", term: "2025年12月期", note: "日本通運を中核とする持株会社です。8社で唯一減少しており(937→891→833万円)、12月期決算のため他社と時点が異なります。", field: "持株会社(総合物流)" },
  { rank: 5, slug: "sg-holdings", name: "SGホールディングス", salary: "約786万円", term: "2026年3月期", note: "佐川急便を中核とする持株会社です。平均勤続9.9年と短めです。", field: "持株会社(宅配)" },
  { rank: 6, slug: "sankyu", name: "山九", salary: "約730万円", term: "2026年3月期", note: "プラント機工と物流を一体で運営しています。最新期は+89万円と、8社で最大の上げ幅です。", field: "プラント・物流" },
  { rank: 7, slug: "seino-hd", name: "セイノーホールディングス", salary: "約711万円", term: "2026年3月期", note: "西濃運輸(カンガルー便)の持株会社です。660万円まで下げた後、3期連続で回復しています。", field: "持株会社(特別積合せ)" },
  { rank: 8, slug: "kamigumi", name: "上組", salary: "約703万円", term: "2026年3月期", note: "港湾運送の専業大手です。2025年3月期・2026年3月期と2期続けて上昇しています(637→661→703万円)。", field: "港湾運送" },
];

const faqData = [
  {
    q: "陸運・物流で平均年収が一番高いのはどこですか？",
    a: "各社の有価証券報告書の原本（2026年12月19日確認）では、ヤマトホールディングスが約1,248万円(2026年3月期)でトップです。ただしこれは持株会社単体の値で、宅急便ドライバーを含むヤマト運輸(事業会社)の水準とは異なります。事業会社の実態に近いのは、単体で事業を行っている三菱倉庫 約943万円・住友倉庫 約844万円・山九 約730万円・上組 約703万円のほうです。",
  },
  {
    q: "なぜ持株会社の平均年収は高く出るのですか？",
    a: "有価証券報告書の平均年間給与は「提出会社」に在籍する従業員が対象です。持株会社にはグループ運営に関わる本社機能のスタッフが中心に在籍し、現場職は事業会社側に所属します。そのため持株会社単体の平均は高く出やすくなります。今回の8社ではヤマトホールディングス・NIPPON EXPRESSホールディングス・SGホールディングス・セイノーホールディングスの4社が持株会社です。求人票の年収レンジと有価証券報告書の数値がかけ離れて見えるのは、多くの場合この構造が理由です。",
  },
  {
    q: "2024年問題のあと、物流の年収は上がっていますか？",
    a: "8社中7社が最新期に前期比で上昇しています。とくに山九は641万円→730万円と最新期だけで89万円増、上組は637→661→703万円、住友倉庫は790→814→844万円と連続して上昇しました。一方でNIPPON EXPRESSホールディングスは937万円(2023年12月期)→891→833万円と唯一減少しています。業界全体が一律に上がっているわけではない、というのが有価証券報告書の数値から読み取れる実態です。",
  },
  {
    q: "有価証券報告書の平均年収はドライバー職も含んだ数字ですか？",
    a: "提出会社に在籍する従業員の平均です。持株会社(ヤマトHD・NX HD・SGHD・セイノーHD)の場合、ドライバー職は事業会社に所属するため基本的に含まれません。一方、山九・上組・三菱倉庫・住友倉庫のように事業会社そのものが上場している場合は現業職を含む平均になります。同じ「物流業界」でも数字の意味が異なる点にご留意ください。職種別の水準は、募集要項や転職エージェント経由でご確認ください。",
  },
  {
    q: "陸運・物流の中途採用はどこに応募すればいいですか？",
    a: "8社とも公式サイトに採用ページがあり、2026年9月22日に実在を確認しています(ヤマトHD・NIPPON EXPRESS HD・SGHD・山九・西濃運輸・三菱倉庫・住友倉庫・上組)。物流業界は総合職と現業職で募集の出方が大きく異なり、管理系・国際輸送・IT系のポジションは非公開求人の比率も高いため、公式採用ページの定期的な確認と転職エージェントの併用が有効です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "陸運・物流の年収ランキング【有価証券報告書準拠】",
  dateModified: "2026-12-19",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/butsuryu-salary/" },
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

export default function ButsuryuSalaryRanking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "陸運・物流の年収ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            陸運・物流の年収ランキング【2026年・有価証券報告書】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            陸運・物流8社の平均年収を、有価証券報告書の記載値（平均年間給与・決算期明記）だけでランキングしました。ネット上に多い「推定年収」ではなく、各社がEDINETに提出した一次データにもとづく数値です。
            物流は<strong>持株会社と事業会社で数字の意味が大きく異なる</strong>業界です。8社中4社が持株会社で、現場職は事業会社に所属します。単年の数字だけでなく直近3期の推移まで併記し、持株会社単体値の注意点や中途採用の入口もあわせて解説します。
          </p>
        </div>

        <h2>有価証券報告書準拠 陸運・物流 年収ランキング</h2>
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
          ※各社の有価証券報告書「従業員の状況」記載の平均年間給与（提出会社・全社員平均・賞与含む）。2024年3月期・2025年3月期（NIPPON EXPRESSホールディングスは2023年12月期・2024年12月期）の値も、各社の有価証券報告書の原本で確認しています（EDINETで2026年12月8日・9日確認。各期の原本は各社ページに掲載しています）。最新期（2026年3月期、NIPPON EXPRESSホールディングスは2025年12月期）の8社の値は、2026年12月19日に原本で再確認しました。物流会社は総合職・ドライバー職・現業職で処遇体系が異なり、提出会社に在籍する従業員の構成も会社ごとに違うため、社間の単純比較には幅がある点にご留意ください。とくにヤマトHD・NIPPON EXPRESS HD・SGHD・セイノーHDは持株会社単体の値です。
        </p>

        <h2>直近3期の推移（7社が上昇、1社が下落）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2024年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2025年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2026年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">前期比</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "ヤマトホールディングス", y24: "1,191万円", y25: "1,226万円", y26: "1,248万円", diff: "+22万円" },
                { name: "三菱倉庫", y24: "938万円", y25: "912万円", y26: "943万円", diff: "+31万円" },
                { name: "住友倉庫", y24: "790万円", y25: "814万円", y26: "844万円", diff: "+30万円" },
                { name: "NIPPON EXPRESS HD", y24: "937万円(2023年12月期)", y25: "891万円(2024年12月期)", y26: "833万円(2025年12月期)", diff: "▲58万円" },
                { name: "SGホールディングス", y24: "738万円", y25: "769万円", y26: "786万円", diff: "+17万円" },
                { name: "山九", y24: "616万円", y25: "641万円", y26: "730万円", diff: "+89万円" },
                { name: "セイノーホールディングス", y24: "671万円", y25: "691万円", y26: "711万円", diff: "+20万円" },
                { name: "上組", y24: "637万円", y25: "661万円", y26: "703万円", diff: "+42万円" },
              ].map((r) => (
                <tr key={r.name} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">{r.name}</th>
                  <td className="py-3 px-4 text-text-secondary">{r.y24}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.y25}</td>
                  <td className="py-3 px-4 font-bold text-navy">{r.y26}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※NIPPON EXPRESSホールディングスは12月期決算のため、列の見出し(3月期)とは時点が異なります。山九の+89万円が最大の上げ幅で、NIPPON EXPRESSホールディングスの▲58万円が唯一の下落です。「2024年問題で物流は一律に給与が上がった」とは言えないことが、有価証券報告書の数値から読み取れます。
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
            <h3 className="font-bold text-navy mb-2 text-sm">持株会社か事業会社かで意味が異なる</h3>
            <p className="text-xs text-text-secondary leading-relaxed">8社中4社が持株会社で、現場職は事業会社に所属します。求人票の年収と有価証券報告書の数値がかけ離れて見える最大の理由は、この構造にあります。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">決算期が揃っていない点</h3>
            <p className="text-xs text-text-secondary leading-relaxed">NIPPON EXPRESSホールディングスだけが12月期決算です。同じ「最新期」でも時点が3ヶ月ずれるため、単純比較には注意が必要です。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">年齢・勤続年数による平均値の上振れ</h3>
            <p className="text-xs text-text-secondary leading-relaxed">平均年齢が高く勤続が長い会社ほど全社員平均は高く出ます。8社では平均36.4〜47.5歳と幅があります。中途入社時の提示額とは異なります。</p>
          </div>
        </div>

        <h2>陸運・物流業界への転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          物流業界は総合職と現業職で求人の出方が大きく異なり、管理系ポジションは非公開求人の比率も高い領域です。複数の転職エージェントに登録し、求人と情報を幅広く集めることをおすすめします。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "業界最大級の求人数を有するエージェントです。物流・倉庫・3PL領域の求人も幅広く扱っています。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ハイクラス・グローバル転職に強みがあります。国際線・海外拠点を持つ企業のポジション紹介に定評があります。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。市場価値の把握や、管理職・専門職ポジションの情報収集に適しています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社との年収レンジ比較がしやすい点が特長です。" },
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
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">陸運・物流業界への転職を検討する方へ</h2>
          <p className="text-white/70 text-sm mb-6">各社の転職ガイドで一次データを確認したうえで、ポジションごとの詳細は転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/shosha-salary/" className="btn-outline px-8 py-3">総合商社の年収ランキングも見る</Link>
            <Link href="/company/kuuun-salary/" className="btn-outline px-8 py-3">航空会社の年収ランキングも見る</Link>
            <Link href="/company/" className="btn-accent px-8 py-3">企業別転職ガイド一覧を見る</Link>
          </div>
        </div>
      </article>
    </>
  );
}
