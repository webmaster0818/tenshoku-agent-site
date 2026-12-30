import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shagai-torishimariyaku-matching/" },
  title: "社外取締役のマッチングとは？上場会社の独立社外取締役は約1.2万席・1名以下の会社は364社【東証2026年7月の集計で確認】",
  description:
    "東証の2026年7月の集計では、上場会社3,708社の独立社外取締役は1社平均3.3人です。社数×平均人数で約1.2万席になります。市場別の人数の分布、2名に満たない会社数、会社法の要件と、候補者が選ばれる仕組みをまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "社外取締役のマッチングとは？独立社外取締役の席数と選ばれる仕組み",
    description: "東証の集計から市場別の独立社外取締役の人数と2名に満たない会社数を整理し、会社法の要件と選任の流れをまとめています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "社外取締役のマッチングとは何ですか？",
    a: "社外取締役を探している会社と、社外取締役として働きたい人を結び付けることです。法律上の用語ではありません。候補者は最終的に会社の取締役会（指名委員会を置く会社では委員会の審議を経て）が選び、株主総会の決議で選任されます。マッチングのサービスは、その候補者を会社に紹介する役割にとどまります。",
  },
  {
    q: "上場会社の社外取締役の席はどのくらいありますか？",
    a: "東京証券取引所の2026年7月の集計では、上場会社3,708社の独立社外取締役は1社平均3.3人です。社数と平均人数を掛けると約1.2万席になります（当サイトの概算）。1人が複数の会社を兼任する場合があるため、席数と人数は一致しません。",
  },
  {
    q: "社外取締役を増やす必要がある会社はどのくらいありますか？",
    a: "同じ集計では、独立社外取締役が1名以下（2名に満たない）の上場会社は364社で、スタンダード市場211社・グロース市場148社・プライム市場5社です。プライム市場で3分の1に届かない会社は19社でした（いずれも当サイトで社数の差から算出）。",
  },
  {
    q: "社外取締役になるのに資格は要りますか？",
    a: "公的な資格は必要ありません。会社法第2条第15号の要件（その会社や子会社の業務執行取締役・従業員などでないこと、就任前10年間そうでなかったこと、経営陣の近親者でないことなど）を満たす必要があります。東証の「独立役員」は、社外取締役または社外監査役のうち一般株主と利益相反が生じるおそれのない人をいい、会社法の要件とは別に判断されます。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "東京証券取引所「東証上場会社における独立社外取締役の選任状況及び指名委員会・報酬委員会の設置状況」（2026年7月21日）", url: "https://www.jpx.co.jp/equities/listing/ind-executive/nlsgeu000005va0p-att/t13vrt000001jpn9.pdf" },
  { label: "東京証券取引所「同」（2025年7月18日）", url: "https://www.jpx.co.jp/equities/listing/ind-executive/nlsgeu000005va0p-att/mklp77000000c07i.pdf" },
  { label: "日本取引所グループ 独立役員の選任状況", url: "https://www.jpx.co.jp/equities/listing/ind-executive/01.html" },
  { label: "日本取引所グループ 独立役員の確保", url: "https://www.jpx.co.jp/equities/listing/ind-executive/index.html" },
  { label: "東京証券取引所 コーポレートガバナンス・コード（2026年7月21日）", url: "https://www.jpx.co.jp/equities/listing/cg/tvdivq0000008jdy-att/nlsgeu000005lnul.pdf" },
  { label: "e-Gov法令検索 会社法（第2条第15号・第327条の2・第331条）", url: "https://laws.e-gov.go.jp/law/417AC0000000086" },
];

const markets = [
  { name: "プライム市場", n: "1,551社", avg: "4.4人", seats: "約6,800席", short: "5社" },
  { name: "スタンダード市場", n: "1,563社", avg: "2.6人", seats: "約4,100席", short: "211社" },
  { name: "グロース市場", n: "594社", avg: "2.4人", seats: "約1,400席", short: "148社" },
  { name: "全上場会社", n: "3,708社", avg: "3.3人", seats: "約1.2万席", short: "364社" },
];

const dist = [
  { name: "プライム市場", v: ["1社", "4社", "79社", "366社", "458社", "643社"] },
  { name: "スタンダード市場", v: ["21社", "190社", "577社", "495社", "185社", "95社"] },
  { name: "グロース市場", v: ["8社", "140社", "204社", "141社", "81社", "20社"] },
  { name: "全上場会社", v: ["30社", "334社", "860社", "1,002社", "724社", "758社"] },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "社外取締役のマッチング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            社外取締役のマッチングとは？上場会社の独立社外取締役は約1.2万席・1名以下の会社は364社【東証2026年7月の集計で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">3.3人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">上場会社1社あたりの独立社外取締役</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">約1.2万席</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">3,708社×平均人数（当サイト概算）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">29.9%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">プライム市場で過半数を選任する会社</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">364社</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">独立社外取締役が1名以下の会社</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">社外取締役のマッチングとは、社外取締役を探している会社と、社外取締役として働きたい人を結び付けることです。東京証券取引所の2026年7月の集計では、上場会社3,708社の独立社外取締役は<strong>1社平均3.3人</strong>で、社数と掛け合わせると<strong>約1.2万席</strong>になります。プライム市場では独立社外取締役を過半数とする会社が<strong>29.9%</strong>（前年比+3.7ポイント）まで増えており、独立社外取締役が1名以下（2名に満たない）の会社も<strong>364社</strong>あります。ただし、候補者を最終的に選ぶのは会社の取締役会と株主総会であり、マッチングのサービスに登録すれば就任できるわけではありません。</p>
          <p className="text-xs text-text-muted mt-3">数値は、東京証券取引所が2026年7月14日時点のコーポレート・ガバナンスに関する報告書をもとに集計した資料（2026年7月21日公表）によるものです。席数と1名以下の会社数は、この資料の社数・平均人数から当サイトで算出しました。</p>
        </div>

        <h2>市場別の独立社外取締役の人数と席数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">市場</th>
                <th className="p-3 text-right">社数</th>
                <th className="p-3 text-right">1社平均</th>
                <th className="p-3 text-right">席数の概算</th>
                <th className="p-3 text-right">1名以下の会社</th>
              </tr>
            </thead>
            <tbody>
              {markets.map((m) => (
                <tr key={m.name} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{m.name}</td>
                  <td className="p-3 text-right whitespace-nowrap">{m.n}</td>
                  <td className="p-3 text-right whitespace-nowrap">{m.avg}</td>
                  <td className="p-3 text-right whitespace-nowrap">{m.seats}</td>
                  <td className="p-3 text-right whitespace-nowrap">{m.short}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※席数の概算は「社数×1社平均の人数」で、平均人数が小数第1位に丸められているため目安です。1名以下の会社は「社数−2名以上を選任する会社数（プライム1,546社・スタンダード1,352社・グロース446社・全体3,344社）」で算出しました。プライム市場で3分の1以上を選任する会社は1,532社で、3分の1に届かない会社は19社です。</p>
        <p className="mb-10">1人が複数の上場会社の社外取締役を兼ねることがあるため、約1.2万席はそのまま人数にはなりません。2025年7月の集計と比べると、プライム市場の1社平均は4.3人から4.4人に増えました。プライム市場の社数は1,622社から1,551社に減っているため、席数の概算（約7,000席→約6,800席）は小さくなっています。</p>

        <h2>独立社外取締役の人数の分布</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">市場</th>
                <th className="p-3 text-right">0名</th>
                <th className="p-3 text-right">1名</th>
                <th className="p-3 text-right">2名</th>
                <th className="p-3 text-right">3名</th>
                <th className="p-3 text-right">4名</th>
                <th className="p-3 text-right">5名以上</th>
              </tr>
            </thead>
            <tbody>
              {dist.map((d) => (
                <tr key={d.name} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{d.name}</td>
                  {d.v.map((x, i) => (
                    <td key={i} className="p-3 text-right whitespace-nowrap">{x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※1名〜5名以上は東証の資料の値です。0名は、社数から1名〜5名以上の合計を引いて当サイトで算出しました。</p>
        <p className="mb-10">プライム市場では5名以上の会社が643社（41.5%）で最も多く、JPX日経400の構成銘柄では62.7%が5名以上です。一方、スタンダード市場では1名の会社が190社（12.2%）、グロース市場では140社（23.6%）あります。独立社外取締役が1名の会社の割合は、スタンダード市場とグロース市場で高くなっています。</p>

        <h2>選任の基準と推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">プライム市場の会社のうち</th>
                <th className="p-3 text-right">2026年7月</th>
                <th className="p-3 text-right">前年比</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2名以上を選任</td><td className="p-3 text-right">99.7%</td><td className="p-3 text-right whitespace-nowrap">+0.1pt</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3分の1以上を選任</td><td className="p-3 text-right">98.8%</td><td className="p-3 text-right whitespace-nowrap">±0pt</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">過半数を選任</td><td className="p-3 text-right">29.9%（463社）</td><td className="p-3 text-right whitespace-nowrap">+3.7pt</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">任意の指名委員会を設置</td><td className="p-3 text-right">87.2%</td><td className="p-3 text-right whitespace-nowrap">+1.0pt</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※東京証券取引所の2026年7月21日公表資料。任意の指名委員会は、監査役会設置会社または監査等委員会設置会社で設置している会社の割合で、このほかに法定の指名委員会等設置会社が5.4%あります。</p>
        <p className="mb-4">会社法第327条の2は、有価証券報告書を提出する公開会社かつ大会社の監査役会設置会社に、社外取締役を置くことを義務付けています。人数については、東証のコーポレートガバナンス・コード（2026年7月21日版）原則4-10が、プライム市場の会社に<strong>3分の1以上</strong>、その他の市場の会社に<strong>2名以上</strong>の独立社外取締役の選任を求めています。過半数が必要と考える会社には十分な人数の選任を求めており、支配株主のいるプライム市場の会社には過半数を求めています。</p>
        <p className="mb-10">過半数を選任するプライム市場の会社の割合は、2014年（当時の市場第一部）の1.4%から、2026年には29.9%まで増えています。コードは「コンプライ・オア・エクスプレイン」の仕組みで、従わない場合は理由の説明を求めるものです。法律のような罰則で人数を強制するものではありません。</p>

        <h2>社外取締役になるための要件</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">会社法の「社外」の要件</h3>
            <p className="text-sm text-text-secondary leading-relaxed">会社法第2条第15号では、その会社や子会社の業務執行取締役・執行役・従業員でなく、就任前10年間もそうでなかったこと、親会社の取締役・従業員や兄弟会社の業務執行取締役でないこと、その会社の取締役や重要な使用人の配偶者・2親等内の親族でないことなどが要件です。会社を退職した人が、同じ会社の社外取締役になるには10年以上の間隔が必要です。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">取締役になれない場合</h3>
            <p className="text-sm text-text-secondary leading-relaxed">会社法第331条により、法人や、会社法・金融商品取引法・破産法などの所定の罪で刑に処せられ、執行が終わってから2年を経過しない人などは取締役になれません。公的な資格や試験はありません。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">兼任は合理的な範囲で</h3>
            <p className="text-sm text-text-secondary leading-relaxed">コーポレートガバナンス・コードは、他の上場会社の役員を兼任する場合は、その数を合理的な範囲にとどめるべきとしています。複数社を同時に引き受ける場合は、取締役会や委員会に出席できる時間を確保できるかが問われます。</p>
          </div>
        </div>

        <h2>候補者が選ばれる流れ</h2>
        <p className="mb-4">社外取締役の候補者は、会社の取締役会が選び、株主総会の決議で選任されます。プライム市場では、任意の指名委員会を置く会社が87.2%あり、その95.0%は委員の過半数が社外取締役です。候補者の選定には、社外取締役自身も関わっています。</p>
        <p className="mb-4">コーポレートガバナンス・コード原則4-9は、取締役会での建設的な検討に貢献できる資質を備えた人物を候補者として選ぶよう求めています。また、各取締役の知識・経験・能力を一覧にした「スキル・マトリックス」の開示も求めています。候補先が開示しているスキル・マトリックスの項目に、自分の経験がどう当てはまるかを説明できるようにしておくことをおすすめします。</p>
        <p className="mb-10">会社が候補者を探す経路は、取締役や経営陣の人脈、取引のある専門家（弁護士・公認会計士など）、人材紹介会社やエグゼクティブサーチ、顧問・役員の紹介サービスなどがあります。どの経路で探すかは会社ごとに異なり、各経路の利用割合を示す公的な統計は確認できませんでした。紹介サービスに登録する場合は、紹介の対象が上場会社の社外取締役か、非上場会社の顧問や監査役も含むか、登録や成約に費用がかかるかを利用規約で確認することをおすすめします。</p>

        <h2>マッチングを利用する前に確認したい点</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">人数が少ない会社はスタンダード市場・グロース市場に多い</h3>
            <p className="text-sm text-text-secondary leading-relaxed">独立社外取締役が1名以下の会社は、スタンダード市場で211社、グロース市場で148社でした。プライム市場は5社です。ただし、人数が少ないことがそのまま募集中を意味するわけではないため、個別の募集の有無は紹介先や会社に確認が必要です。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">独立性の届け出</h3>
            <p className="text-sm text-text-secondary leading-relaxed">東証は、一般株主と利益相反が生じるおそれのない社外取締役・社外監査役を「独立役員」とし、上場会社に1名以上の確保を求めています。会社は東証に「独立役員届出書」を提出します。会社法の要件を満たしていても独立役員に当たるとは限らないため、過去の勤務先や顧問先と候補先の会社との関係は早めに伝えておくことが大切です。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">報酬の水準は会社ごとに確認</h3>
            <p className="text-sm text-text-secondary leading-relaxed">報酬の水準を示す公的な統計は確認できなかったため、当サイトでは平均額を掲載していません。候補先の会社の有価証券報告書の「役員の報酬等」で確認してください。</p>
          </div>
        </div>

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
          <li><Link href="/review/komon-bank/" className={link}>顧問バンクはどんなサービス？</Link></li>
          <li><Link href="/review/professional-bank/" className={link}>プロフェッショナルバンクの評判</Link></li>
          <li><Link href="/review/spencer-stuart/" className={link}>スペンサースチュアートとは</Link></li>
          <li><Link href="/knowledge/bengoshi-tenshokusaki/" className={link}>弁護士の転職先</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも2026年12月31日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
