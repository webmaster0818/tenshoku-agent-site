import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "パソナキャリアの評判は？厚労省の就職者数・早期離職・有価証券報告書で確認【2026年12月】",
  description:
    "パソナキャリアの評判を、厚生労働省「人材サービス総合サイト」の就職者数と早期離職者数、パソナグループの有価証券報告書、公式サイトの表示で確認しました。令和7年度の就職者は8,687人で、令和2年度から41.4%減っています。公式サイトの数値の表記の違いや、利用前に知っておきたい点も整理しています。",
  alternates: { canonical: "/review/pasona-career/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "パソナキャリアの評判は？厚労省の就職者数・早期離職・有価証券報告書で確認【2026年12月】",
    description: "厚生労働省に公開された就職者数・早期離職者数と、有価証券報告書・公式サイトの表示にもとづく注意点をまとめています。",
  },
};

const CHECKED = "2026年12月1日";

// 厚生労働省 人材サービス総合サイト（株式会社パソナ・許可番号13-ユ-010444・令和8年11月1日現在の表示・支社を含む合計）
// quit: null は「-」表示。unk＝離職の有無が判明しない人
const jinzai: { y: string; all: number; mu: number; quit: number | null; unk: number | null }[] = [
  { y: "令和2年度", all: 14821, mu: 10564, quit: 890, unk: 508 },
  { y: "令和3年度", all: 13198, mu: 10509, quit: 1005, unk: 809 },
  { y: "令和4年度", all: 12599, mu: 10480, quit: 737, unk: 1027 },
  { y: "令和5年度", all: 9537, mu: 7309, quit: 636, unk: 833 },
  { y: "令和6年度", all: 9526, mu: 7001, quit: 654, unk: 1061 },
  { y: "令和7年度", all: 8687, mu: 6430, quit: null, unk: null },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const faqData = [
  {
    q: "パソナキャリアの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる数値として、厚生労働省の人材サービス総合サイトでは、運営会社の株式会社パソナ（許可番号13-ユ-010444）の令和7年度の就職者が8,687人と公開されています。令和6年度に無期雇用で就職した7,001人のうち、6か月以内に離職した人は654人（9.3%・当サイト計算）です。いずれもパソナキャリア以外の職業紹介を含む会社全体の値です。",
  },
  {
    q: "パソナキャリアは無料で使えますか？",
    a: "無料です。公式サイトのよくある質問に「登録から、キャリアカウンセリング、応募書類のアドバイス、面接対策、年収交渉、退職・入社のサポートまで、全てのサービスが無料です」と記載されています。手数料は求人企業が負担します。",
  },
  {
    q: "パソナキャリアはどんな人が対象ですか？",
    a: "公式サイトでは「ハイクラス転職エージェント」と案内しており、取り扱いの多い求人年収帯は600〜1,200万円、入社実績が最も多い年齢帯は30〜45歳（いずれも2024年5月時点）と表示しています。社会人経験がない方については、案内できる求人が非常に少ないと記載されています。",
  },
  {
    q: "他の転職エージェントと併用してもよいですか？",
    a: "公式サイトのよくある質問に「複数の紹介会社にご登録いただいても問題はありません」と記載されています。同じ企業に複数の紹介会社から応募すると二重応募になるため、応募先は各社の担当者と共有してください。",
  },
  {
    q: "面談は対面ですか？地方でも利用できますか？",
    a: "公式サイトでは、電話やWebでのカウンセリングにも対応していると案内しています。受付時間は平日9:00〜20:30、土曜日9:00〜18:30です。全国47都道府県に拠点があると表示していますが、希望の地域によっては紹介が難しい場合があるとも記載されています。",
  },
  {
    q: "サポートに期限はありますか？",
    a: "利用規約（2026年7月21日改定）には期間の上限の定めはありませんが、紹介した求人に一定期間応募がない場合はサービスの提供を終了することがあると定められています。入社日をもってサービスは終了します。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "パソナキャリア 公式サイト（トップ・公開求人数・実績の表示）", url: "https://www.pasonacareer.jp/" },
  { label: "パソナキャリア よくあるご質問", url: "https://www.pasonacareer.jp/inquiry/" },
  { label: "パソナキャリア サービス紹介", url: "https://www.pasonacareer.jp/support/pasonacareer/" },
  { label: "パソナキャリア 職業紹介の取扱範囲等", url: "https://www.pasonacareer.jp/support/jobintroduction/" },
  { label: "パソナキャリア 利用規約", url: "https://www.pasonacareer.jp/kiyaku/" },
  { label: "株式会社パソナ 会社概要", url: "https://www.pasona.co.jp/company/outline.html" },
  { label: "パソナグループ 第19期 有価証券報告書（2026年8月14日提出）", url: "https://www.pasonagroup.co.jp/Portals/0/resources/ir/data/pdf/FY2025_securities-report.pdf" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号13-ユ-010444で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "パソナキャリアの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            パソナキャリアの評判は？厚労省の就職者数・早期離職・有価証券報告書で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "54,898件", l: "公開求人数（2026年12月1日の公式サイトの表示）" },
              { v: "8,687人", l: "厚労省に公開された就職者数（令和7年度・会社全体）" },
              { v: pct(654, 7001), l: "無期雇用の6か月以内離職（令和6年度・当サイト計算）" },
              { v: "−41.4%", l: "就職者数の令和2年度からの増減（当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            パソナキャリアは、株式会社パソナ（パソナグループ）が運営する人材紹介サービスで、公式サイトでは「ハイクラス転職エージェント」と案内しています。取り扱いの多い求人年収帯は600〜1,200万円、入社実績が最も多い年齢帯は30〜45歳と表示されています（2024年5月時点）。
            厚生労働省の人材サービス総合サイトでは、株式会社パソナの<strong>令和7年度の就職者が8,687人</strong>と公開されており、令和2年度の14,821人から減っています。パソナグループの有価証券報告書でも、人材紹介事業の成約数が前期から減少したと記載されています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・有価証券報告書・厚生労働省のサイトで確認した内容です。当サイトでは口コミ・数値の創作は行っていません。
          </p>
        </div>

        <h2>パソナキャリアの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社パソナ（パソナグループの子会社・1988年4月設立・資本金1億円）</td></tr>
              <tr><th className={th}>本社</th><td className={td}>東京都港区南青山3-1-30</td></tr>
              <tr><th className={th}>有料職業紹介事業</th><td className={td}>許可番号 13-ユ-010444（労働者派遣事業 派13-304674）。厚生労働省のサイトでは職業紹介優良事業者として表示されています</td></tr>
              <tr><th className={th}>公開求人数</th><td className={td}>54,898件（2026年12月1日更新・うち新着5,961件）</td></tr>
              <tr><th className={th}>対象</th><td className={td}>取り扱いの多い求人年収帯 600〜1,200万円、入社実績が最も多い年齢帯 30〜45歳（2024年5月時点・公式サイト）</td></tr>
              <tr><th className={th}>面談</th><td className={td}>電話・Webにも対応。受付は平日9:00〜20:30、土曜日9:00〜18:30</td></tr>
              <tr><th className={th}>料金</th><td className={td}>求職者は無料（よくある質問）。手数料は求人企業が負担</td></tr>
              <tr><th className={th}>事業の規模</th><td className={td}>パソナグループのキャリアソリューション事業（人材紹介・再就職支援）の売上高は140億33百万円、従業員400人（2026年5月期・有価証券報告書）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：パソナキャリア公式サイト・株式会社パソナ 会社概要・パソナグループ 第19期有価証券報告書。キャリアソリューション事業の売上高は人材紹介と再就職支援の合計で、人材紹介だけの売上高は開示されていません。
        </p>

        <h2>厚生労働省に公開された就職者数と早期離職者数</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介により就職した人の数や、無期雇用で就職した人のうち6か月以内に離職した人の数を公開しています。株式会社パソナ（許可番号13-ユ-010444）の登録内容は次のとおりです（令和8年11月1日現在の表示）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">就職者（4か月以上）</th>
                <th className="p-3 text-right">うち無期雇用</th>
                <th className="p-3 text-right">6か月以内の離職者</th>
                <th className="p-3 text-right">離職者の割合（当サイト計算）</th>
                <th className="p-3 text-right rounded-tr-lg">離職の有無が不明</th>
              </tr>
            </thead>
            <tbody>
              {jinzai.map((x) => (
                <tr key={x.y} className={`border-b border-gray-100 ${x.y === "令和7年度" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.all.toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{x.mu.toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{x.quit === null ? "－" : `${x.quit.toLocaleString("ja-JP")}人`}</td>
                  <td className="p-3 text-right">{x.quit === null ? "－" : pct(x.quit, x.mu)}</td>
                  <td className="p-3 text-right">{x.unk === null ? "－" : `${x.unk.toLocaleString("ja-JP")}人`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※同じ許可番号の事業所は134件あり、数値は「事業主に支社や支所がある場合、その合計」です。パソナキャリアのほか、再就職支援や自治体の委託事業による職業紹介も含まれるため、パソナキャリア単体の実績ではありません。離職者の割合は「6か月以内の離職者 ÷ 無期雇用の就職者」で当サイトが計算した値です。令和7年度の離職者数は「-」と表示されています。
        </p>
        <p className="mb-4">
          就職者数は令和2年度の14,821人から令和7年度の8,687人まで、5年間で41.4%減っています（当サイト計算）。無期雇用で就職した人のうち6か月以内に離職した人の割合は、令和2〜6年度は7.0%〜9.6%で推移しています。
          一方、離職したかどうかが判明しない人は令和2年度の508人から令和6年度の1,061人に増えており、無期雇用の就職者に占める割合は4.8%から15.2%に上がっています（当サイト計算）。
        </p>
        <p className="mb-10">
          パソナグループの有価証券報告書（2026年5月期）では、キャリアソリューション事業の営業利益が前期の50億48百万円から42億44百万円に減少し、その理由として「人材紹介事業では、期初に実施した社内システムのリプレイス影響及び下期にかけては人員の入れ替わりによる営業効率の低下」により成約数が前期から減少したと説明しています。
          担当者が交代する可能性もあるため、面談では担当者の担当領域や、今後の連絡体制を確認しておくと安心です。
        </p>

        <h2>公式サイトの数値は表示する場所によって異なる</h2>
        <p>公式サイトでは、同じ項目について掲載するページによって異なる数値が表示されています（{CHECKED}確認）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">トップページ</th>
                <th className="p-3 text-left rounded-tr-lg">サービス紹介・よくある質問</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">非公開求人の割合</td><td className="p-3">ハイクラスの非公開求人61.0%</td><td className="p-3">非公開求人割合60%（サービス紹介）／約70%が非公開（よくある質問）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">累計の転職支援</td><td className="p-3">59万人（2024年5月時点）</td><td className="p-3">83万人以上（時点の記載なし）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">取引企業数</td><td className="p-3">30,000社以上</td><td className="p-3">33,000社以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">限定・独占求人</td><td className="p-3">パソナキャリア限定求人1,200以上（2024年5月時点）</td><td className="p-3">独占求人は常時1,400件以上</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          このほか、サイト内のバナーには「年収アップ率61.7%」、サービス紹介ページには「顧客満足度94.56%」と表示されていますが、当サイトが確認したページでは、調査期間や母数などの根拠の注記は見当たりませんでした。
          別のページでは、2021年6月1日〜2022年5月31日の調査で「サービス利用者の58.9%が友人や知人にパソナキャリアをすすめたいと評価」と、調査期間を明記した数値も掲載されています。
        </p>
        <p className="text-xs text-text-muted mb-10">※いずれも同社の表示にもとづくもので、当サイトが独自に評価した数値ではありません。集計時点や対象が異なる可能性があります。</p>

        <h2>規約・よくある質問で確認しておきたい点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "社会人経験がない方は紹介できる求人が少ない", d: "よくある質問では、就業経験のない方に案内できる求人は非常に少ないと記載されています。第二新卒・既卒の方は、若手向けの転職エージェントと併用すると選択肢が広がります。" },
            { t: "応募しない状態が続くとサービスが終了することがある", d: "利用規約では、紹介した求人に一定期間応募がない場合、サービスの提供を終了することがあると定められています。期間の日数は記載されていません。" },
            { t: "早期退職時の返戻金は求人企業との取り決め", d: "職業紹介の取扱範囲等のページと厚生労働省のサイトでは、入社後3か月以内に自己都合で退職した場合、求人企業に手数料の50%を返す制度があると記載されています。求人企業と同社の間の取り決めで、求職者の負担はありません。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>パソナキャリアが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>年収600〜1,200万円の求人を中心に探したい30〜40代の方（公式サイトの表示）</li>
              <li>電話・Webで面談を受けたい方、土曜日に相談したい方</li>
              <li>他の転職エージェントと併用しながら進めたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>ハイクラス・外資系で比べたい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link>・<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link></li>
              <li>求人数の多い大手と比べたい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>・<Link href="/review/doda/" className="text-teal underline">doda</Link></li>
              <li>社会人経験が浅い方 →<Link href="/type/second-new-grad/" className="text-teal underline">第二新卒向けの転職エージェント</Link></li>
            </ul>
          </div>
        </div>

        <h2>パソナキャリア よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          パソナキャリアは、年収600〜1,200万円の求人を多く扱うと案内している株式会社パソナの人材紹介サービスで、公開求人は54,898件（2026年12月1日）です。厚生労働省に公開された会社全体の就職者は令和7年度に8,687人で、令和2年度から減少しており、有価証券報告書でも成約数の減少と人員の入れ替わりが説明されています。
          公式サイトの実績の数値は掲載ページによって異なるため、面談で担当者の経験や紹介できる求人を具体的に確認し、他の転職エージェントとも比べることをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/randstad/" className="text-teal font-bold hover:underline">ランスタッドの評判（厚労省の就職者数で確認）</Link></li>
          <li><Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/knowledge/multiple/" className="text-teal font-bold hover:underline">転職エージェントの複数利用・掛け持ちのコツ</Link></li>
          <li><Link href="/age/30s/" className="text-teal font-bold hover:underline">30代におすすめの転職エージェント</Link></li>
          <li><Link href="/review/wantedly/" className="text-teal font-bold hover:underline">Wantedly(ウォンテッドリー)の評判</Link></li>
          <li><Link href="/knowledge/tekishoku-shindan/" className="text-teal font-bold hover:underline">無料の適職診断の比較</Link></li>
          <li><Link href="/knowledge/aichi-heikin-nenshu/" className="text-teal font-bold hover:underline">愛知県の平均年収（47都道府県中3位）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
