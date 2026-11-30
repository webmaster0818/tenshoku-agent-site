import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/dougyo-tasha-tenshoku/" },
  title: "同業他社への転職は41.8%｜産業別の割合と競業避止義務の有効性の判断基準【雇用動向調査・経済産業省の資料で確認】",
  description:
    "同業他社への転職がどのくらいあるかを、厚生労働省「令和6年 雇用動向調査」の前職の産業と現職の産業の集計で確認しました。前職と同じ産業に転職した人は41.8%です。競業避止義務の誓約書が有効とされやすい条件を経済産業省の資料で整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "同業他社への転職は41.8%｜産業別の割合と競業避止義務の判断基準",
    description: "前職と同じ産業への転職の割合を産業別に集計し、競業避止義務の有効性の判断基準を整理しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const ESTAT_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040305971";
const METI_URL = "https://www.meti.go.jp/policy/economy/chizai/chiteki/pdf/handbook/reference5.pdf";
const KENPO_URL = "https://laws.e-gov.go.jp/law/321CONSTITUTION";
const FUSEI_URL = "https://laws.e-gov.go.jp/law/405AC0000000047";

// 令和6年 雇用動向調査 第11-1表（就業経験有り（入職前1年以内）・調査時在籍者・前職雇用者・前職計→現職計・男女計、単位：千人）
// 同じ産業の割合＝前職と現職の産業（大分類）が同じ人数÷その産業の転職入職者数（当サイト計算）
const rows = [
  { k: "医療，福祉", t: 737.2, s: 472.7 },
  { k: "製造業", t: 410.8, s: 250.1 },
  { k: "情報通信業", t: 131.5, s: 63.8 },
  { k: "宿泊業，飲食サービス業", t: 542.2, s: 248.8 },
  { k: "教育，学習支援業", t: 288.3, s: 131.1 },
  { k: "建設業", t: 193.6, s: 87.5 },
  { k: "金融業，保険業", t: 65.9, s: 27.5 },
  { k: "運輸業，郵便業", t: 197.0, s: 79.9 },
  { k: "卸売業，小売業", t: 777.8, s: 251.5 },
  { k: "生活関連サービス業，娯楽業", t: 176.2, s: 44.7 },
  { k: "サービス業（他に分類されないもの）", t: 643.2, s: 144.3 },
  { k: "不動産業，物品賃貸業", t: 80.9, s: 14.9 },
  { k: "学術研究，専門・技術サービス業", t: 139.5, s: 22.8 },
];
const TOTAL = 4413.1;
const SAME = 1845.6;
const share = (s: number, t: number) => ((s / t) * 100).toFixed(1);

const faq = [
  {
    q: "同業他社への転職は多いですか？",
    a: `厚生労働省「令和6年 雇用動向調査」で、前職も雇用者だった転職入職者${TOTAL.toLocaleString("ja-JP")}千人のうち、前職と同じ産業（大分類）に転職した人は${SAME.toLocaleString("ja-JP")}千人で、${share(SAME, TOTAL)}%です（当サイト計算）。産業の分類は大分類のため、同じ産業でも事業内容が異なる会社への転職を含みます。`,
  },
  {
    q: "同業他社への転職は法律で禁止されていますか？",
    a: "法律で一律に禁止されてはいません。憲法第22条は職業選択の自由を定めています。ただし、在職中や退職時に競業避止義務の誓約書を交わしている場合や、前職の営業秘密を持ち出して使う場合（不正競争防止法）は問題になります。",
  },
  {
    q: "競業避止義務の誓約書にサインしていたら同業他社に転職できませんか？",
    a: "誓約書があっても、内容によっては無効と判断されます。経済産業省の資料では、50以上の判例をもとに、守るべき企業の利益があるか、従業員の地位、地域の限定、期間、禁止される行為の範囲、代償措置の6つの観点で有効性が判断されるとしています。期間が2年を超えるものや、代償措置がないものは有効性が認められない可能性が高いとされています。個別の判断は弁護士などの専門家にご相談ください。",
  },
  {
    q: "同業他社に転職するときに気をつけることは何ですか？",
    a: "前職の顧客情報・技術資料などのデータを持ち出さないこと、入社時や退職時に交わした誓約書・就業規則の競業避止の規定を確認すること、前職の取引先への営業を始める時期に注意することです。転職先の面接で、前職の機密に当たる内容を話さないことも大切です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "e-Stat 令和6年 雇用動向調査 第11-1表「現職産業（大分類）、企業規模、性、年齢階級、就業形態・前従業上の地位、就業経験、前職産業（大分類）、前職企業規模別 入職者数」", url: ESTAT_URL },
  { label: "経済産業省「秘密情報の保護ハンドブック」参考資料5 競業避止義務契約の有効性について", url: METI_URL },
  { label: "e-Gov法令検索 日本国憲法（第22条）", url: KENPO_URL },
  { label: "e-Gov法令検索 不正競争防止法", url: FUSEI_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "同業他社への転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            同業他社への転職は41.8%｜産業別の割合と競業避止義務の有効性の判断基準
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${share(SAME, TOTAL)}%`, l: "前職と同じ産業への転職（令和6年・当サイト計算）" },
              { v: "64.1%", l: "医療，福祉（同じ産業の割合が最も高い）" },
              { v: "1年以内", l: "有効と認められやすい競業避止の期間" },
              { v: "2年超", l: "有効性が認められない可能性が高い期間" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和6年 雇用動向調査」で、前職も雇用者だった転職入職者のうち、<strong>前職と同じ産業に転職した人は{share(SAME, TOTAL)}%</strong>です（当サイト計算）。
            同業他社への転職は法律で一律に禁止されておらず、珍しいことではありません。
            ただし、競業避止義務の誓約書を交わしている場合は内容の確認が必要です。経済産業省の資料では、<strong>期間が1年以内で、代償措置がある</strong>ものは有効と認められやすく、2年を超えるものや代償措置がないものは有効性が認められない可能性が高いと整理されています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}にe-Stat・経済産業省・e-Gov法令検索で確認しています。法的な判断は個別の事情によって異なるため、具体的な事案は弁護士などの専門家にご相談ください。
          </p>
        </div>

        <h2>産業別の前職と同じ産業への転職の割合（令和6年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">現職の産業</th>
                <th className="p-3 text-right">転職入職者</th>
                <th className="p-3 text-right">うち前職も同じ産業</th>
                <th className="p-3 text-right rounded-tr-lg">同じ産業の割合</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.t.toLocaleString("ja-JP")}千人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.s.toLocaleString("ja-JP")}千人</td>
                  <td className="p-3 text-right">{share(x.s, x.t)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">産業計</td>
                <td className="p-3 text-right whitespace-nowrap">{TOTAL.toLocaleString("ja-JP")}千人</td>
                <td className="p-3 text-right whitespace-nowrap">{SAME.toLocaleString("ja-JP")}千人</td>
                <td className="p-3 text-right">{share(SAME, TOTAL)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={ESTAT_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和6年 雇用動向調査 第11-1表</a>（入職前1年以内に就業経験があり、前職も雇用者で、調査時に在籍している入職者・男女計）。
          前職と現職の産業（大分類）が同じ人数を当サイトで抜き出し、割合を計算しています。同じ産業の人数は各産業の値の合計です。転職入職者が少ない産業（鉱業・電気・ガス業・複合サービス事業）は表から省略していますが、産業計には含めています。{CHECKED}確認。
        </p>
        <p className="mb-10">
          前職と同じ産業への転職の割合は、医療，福祉（64.1%）と製造業（60.9%）が6割を超え、資格や専門の技能が求められる産業ほど高い傾向があります。
          情報通信業も48.5%で、IT業界の経験を生かして同じ業界で転職する人が約半数です。
          一方、学術研究，専門・技術サービス業（16.3%）や不動産業，物品賃貸業（18.4%）は、他の産業から転職してくる人が8割を超えています。
          なお、大分類の「同じ産業」には、同じ業界でも事業内容が異なる会社（例：製造業の中で自動車部品から食品へ）への転職が含まれます。
        </p>

        <h2>競業避止義務の有効性の判断基準（経済産業省の資料）</h2>
        <p>
          経済産業省「秘密情報の保護ハンドブック」の参考資料5は、平成24年度の委託調査の委員会で50以上の判例をもとに討議した内容をまとめたものです。
          判例は、次の6つの観点から競業避止義務契約の有効性を判断しているとしています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">観点</th>
                <th className="p-3 text-left">有効と認められやすい</th>
                <th className="p-3 text-left rounded-tr-lg">有効性が認められない可能性が高い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">① 守るべき企業の利益</td><td className="p-3">営業秘密などの守るべき利益がある</td><td className="p-3">—</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">② 従業員の地位</td><td className="p-3">守るべき利益に関係する業務をしていた人が対象</td><td className="p-3">業務内容から競業避止義務が不要な従業員と契約している</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">③ 地域的な限定</td><td className="p-3">—</td><td className="p-3">職業選択の自由を阻害するような広い地理的制限</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">④ 期間</td><td className="p-3">1年以内</td><td className="p-3">2年超</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">⑤ 禁止される行為の範囲</td><td className="p-3">業務内容や職種などで限定している</td><td className="p-3">一般的・抽象的な文言になっている</td></tr>
              <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold">⑥ 代償措置</td><td className="p-3">代償措置（高額な賃金などの「みなし代償措置」を含む）がある</td><td className="p-3">代償措置がない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={METI_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">経済産業省「秘密情報の保護ハンドブック」参考資料5 競業避止義務契約の有効性について</a>の整理を当サイトで表にしています。「—」は資料に該当する記載がない欄です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          同じ資料では、期間について「1年以内の期間については肯定的に捉えられている例が多い」一方、近年は2年の期間を否定的に判断した判例も見られるとしています。
          代償措置は他の要素より判断に直接的な影響を与えていると考えられ、代償措置と呼べるものが何もない場合は有効性を否定されることが多いとされています。
          誓約書がある場合でも、すぐに転職できないと決まるわけではありませんが、判断は個別の事情によるため、不安な場合は弁護士などの専門家に確認してください。
        </p>

        <h2>同業他社に転職するときの注意点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "前職の情報を持ち出さない", d: "顧客名簿・技術資料・営業資料などを退職時に持ち出し、転職先で使うと、不正競争防止法の営業秘密の不正使用に当たるおそれがあります。私物のパソコンやクラウドに保存した業務データも退職前に削除します。" },
            { t: "誓約書と就業規則を確認する", d: "入社時・退職時に交わした誓約書や就業規則に、競業避止の期間・地域・禁止される業務が書かれているかを確認します。退職時に新たな誓約書への署名を求められた場合は、内容を確認してから署名するかを判断してください。" },
            { t: "前職の取引先への営業に注意する", d: "競業避止の規定で前職の顧客への営業を一定期間禁止している場合があります。転職先での担当業務が規定に触れないかを、入社前に転職先と相談しておくと安心です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          同業他社への転職でも、職務経歴書では前職の経験を具体的に書く必要があります。書き方は<Link href="/knowledge/job-history/" className={link}>職務経歴書の書き方</Link>、
          業界に詳しい転職エージェントの選び方は<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>で解説しています。
        </p>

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
          <li><Link href="/knowledge/tenshoku-kaisu-gyokai/" className={link}>業界別の転職回数</Link></li>
          <li><Link href="/knowledge/kaisha-yamekata/" className={link}>会社の辞め方</Link></li>
          <li><Link href="/knowledge/shigoto-yametai-30dai/" className={link}>30代で仕事を辞めたいとき</Link></li>
          <li><Link href="/knowledge/it-consul-yametoke/" className={link}>ITコンサルはやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
