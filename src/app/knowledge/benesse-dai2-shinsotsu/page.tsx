import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/benesse-dai2-shinsotsu/" },
  title: "ベネッセに第二新卒で入れる？正社員経験がなければ既卒でも年次を問わず新卒で応募可・中途採用比率は53%【公式採用ページで確認】",
  description:
    "ベネッセコーポレーションに第二新卒で応募する方法を公式採用ページで確認しました。他社での正社員経験がなければ既卒でも年次を問わず新卒採用に応募でき、正社員経験がある人は中途採用が窓口です。正社員の中途採用比率は53%です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ベネッセに第二新卒で入れる？新卒・中途の応募区分を公式で確認",
    description: "ベネッセコーポレーションの新卒採用の既卒条件と中途採用の窓口、初任給・モデル年収を公式採用ページで確認しました。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";

// 女性の活躍推進企業データベース（厚生労働省）オープンデータ ベネッセコーポレーション（法人番号1260001011820）
const DB: [string, string, string][] = [
  ["平均継続勤務年数（正社員）", "男性9.9年・女性12.1年", "2025年4月1日時点"],
  ["月平均残業時間（対象正社員）", "36時間", "2024年度"],
  ["年次有給休暇の取得率（正社員）", "61%", "2025年3月期"],
  ["育児休業取得率（正社員）", "男性73%・女性100%", "2025年3月期"],
  ["採用した正社員に占める女性の割合", "39%", "2024年度 新卒・中途の合計"],
  ["管理職に占める女性の割合", "34.9%", "2025年4月1日時点"],
];

const faq = [
  {
    q: "ベネッセに第二新卒の採用枠はありますか？",
    a: `${CHECKED}時点で確認した公式の採用ページ（採用トップ・新卒採用・中途採用）には、「第二新卒」という名前の採用枠の記載はありません。新卒採用の応募資格は「他社での正社員就業経験のない方」が条件なので、正社員として働いた経験がある人は中途採用の募集職種に応募することになります。`,
  },
  {
    q: "既卒でもベネッセの新卒採用に応募できますか？",
    a: "応募できます。2028年4月入社の募集要項では、応募資格を「2028年3月末までに国内外の大学院、大学等を卒業・修了（見込み）の方（既卒可）」とし、「既卒の方でも他社での正社員就業経験のない方で、2028年4月に入社可能な方であれば年次を問わずご応募が可能です」と記載しています。",
  },
  {
    q: "契約社員やアルバイトの経験があっても新卒で応募できますか？",
    a: "募集要項の条件は「正社員就業経験のない方」ですが、新卒採用のよくある質問では「既卒の方もフルタイムでの就労経験がなければ新卒採用枠で受験していただきます」と書かれており、表現が異なります。契約社員などでフルタイム勤務した経験がある場合の扱いは公式の記載だけでは判断できないため、応募前に採用担当へ確認するのが確実です。",
  },
  {
    q: "ベネッセの新卒の初任給はいくらですか？",
    a: "新卒採用の募集要項では、総合職正社員の初任給は基本給215,000円（所定労働時間7時間）に各種手当が付くと記載されています。モデル年収は1年目4,734,672円、3年目6,318,108円（2024年度実績）です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ベネッセコーポレーション 新卒採用（募集要項・選考フロー・よくある質問）", url: "https://www.benesse.co.jp/fr_s/" },
  { label: "ベネッセコーポレーション 新卒採用 インターンシップ", url: "https://www.benesse.co.jp/fr_s/internship/" },
  { label: "ベネッセコーポレーション 中途採用（よくあるご質問）", url: "https://www.benesse.co.jp/benesseinfo/saiyou/cr_s/" },
  { label: "ベネッセコーポレーション 採用情報 働く環境・制度（中途採用比率）", url: "https://www.benesse.co.jp/benesseinfo/saiyou/support/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
  { label: "EDINET ベネッセホールディングス 第70期 有価証券報告書（2024年6月27日提出・S100TSTV）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TSTV.pdf" },
  { label: "ウォンテッドリー株式会社（不正アクセスに関するお知らせ）", url: "https://wantedlyinc.com/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ベネッセに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ベネッセに第二新卒で入れる？正社員経験がなければ既卒でも年次を問わず新卒で応募可・中途採用比率は53%【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "年次不問", l: "正社員経験のない既卒者の新卒応募" },
              { v: "中途採用", l: "正社員経験がある人の応募窓口" },
              { v: "53%", l: "正社員のうち中途採用の比率（2025年10月）" },
              { v: "473万円", l: "新卒のモデル年収 1年目（2024年度実績）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ベネッセコーポレーションの採用ページには、「第二新卒」という名前の採用枠はありません。
            新卒採用は<strong>「他社での正社員就業経験のない方」であれば、既卒でも卒業年次を問わず応募できます</strong>。
            一方で、<strong>正社員として働いた経験がある人は中途採用の募集職種に応募する</strong>ことになります。中途採用のよくある質問では、教育業界の未経験者も多数入社していると説明されており、正社員のうち中途採用の比率は53%です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            ベネッセコーポレーションの公式採用ページは、{CHECKED}に当サイトで確認しました。中途採用の募集職種一覧は、掲載先のページが開けず確認できませんでした（後述）。
          </p>
        </div>

        <h2>状況別の応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業済みで、他社で正社員として働いた経験がない</td>
                <td className="p-3 font-bold text-navy">新卒採用（2028年4月入社）</td>
                <td className="p-3 text-text-secondary">「既卒の方でも他社での正社員就業経験のない方で、2028年4月に入社可能な方であれば年次を問わずご応募が可能です」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">契約社員などでフルタイム勤務の経験がある</td>
                <td className="p-3 font-bold text-navy">要確認</td>
                <td className="p-3 text-text-secondary">よくある質問は「フルタイムでの就労経験がなければ新卒採用枠」と記載。募集要項（正社員就業経験）と表現が異なる</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">他社で正社員として働いた経験がある</td>
                <td className="p-3 font-bold text-navy">中途採用の各募集職種</td>
                <td className="p-3 text-text-secondary">応募要件は募集職種ごとに記載。教育業界の未経験者も多数入社</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ベネッセコーポレーション 新卒採用・中途採用のページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用で卒業後の年数に上限を設けていない点は、「卒業後3年以内」などの条件を置く企業が多い中で特徴的です。
          ただし、条件は「正社員としての就業経験がないこと」なので、新卒で別の会社に正社員として入社した一般的な第二新卒は、新卒枠ではなく中途採用の対象になります。
        </p>

        <h2>新卒採用の条件（2028年4月入社）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">募集要項の記載</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["雇用形態", "総合職正社員（一般職・地域限定職はなく、全国一括採用）"],
                ["初任給", "基本給215,000円（所定労働時間7時間）＋各種手当"],
                ["モデル年収", "1年目4,734,672円・3年目6,318,108円（2024年度実績）"],
                ["賞与・昇給", "賞与 年2回（6月・12月）・昇給 年1回（4月）"],
                ["任用実績", "課長 最年少28歳・部長 最年少33歳"],
                ["選考の流れ", "インターン（希望者のみ）→一次（エントリーシート・適性テスト）→二次→三次（個人面接）→最終面接"],
                ["配属", "2026年4月入社は東京本部29名、その他の拠点が各1〜3名。転居を伴う転勤は2023年度に合計25名"],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{k}</td>
                  <td className="p-3">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※ベネッセコーポレーション 新卒採用ページ（{CHECKED}確認）。初任給などの条件は同ページで「2026年1月実績」と注記されています。本選考の受付開始日と締切日は、同ページに記載がありませんでした。インターンシップの応募資格は「28卒の学生様」です。
        </p>

        <h2>中途採用の窓口と求人の確認状況</h2>
        <p className="mb-4">
          中途採用のよくある質問では、応募の締め切りは設けず、募集職種ごとに採用が終わると受付を終了すること、選考は「書類選考→1次面接→適性検査＋最終面接」の予定であること、入社日は毎月1日付と15日付であることが説明されています。
          将来の転職を考えている人向けに、合う職種が出たときに案内を受けられる「キャリア登録」も用意されています。
        </p>
        <p className="mb-10">
          中途採用ページの「募集職種一覧」は、ウォンテッドリー社の採用管理サービス（Wantedly Hire）に掲載されています。
          ウォンテッドリー社は2026年12月13日から自社サービスへの不正アクセスについてお知らせを出しており、{CHECKED}時点で一覧のページはエラー（503）で開けなかったため、<strong>当サイトでは中途採用の求人件数や経験年数の条件を集計できていません</strong>。
          第二新卒向けの記載がある求人があるかどうかは、サービスの再開後に募集職種一覧で確認してください。
        </p>

        <h2>働き方の公表データ</h2>
        <p className="mb-4">
          ベネッセホールディングスは2024年5月に上場を廃止しており、最新の有価証券報告書は第70期（2024年3月期）です。同報告書の平均年間給与9,343千円は持株会社の専属出向者68名だけの数値で、ベネッセコーポレーション全体の水準を示すものではありません。
          そこで、厚生労働省の女性の活躍推進企業データベースに、ベネッセコーポレーションが公表している数値をまとめました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">値</th>
                <th className="p-3 text-left rounded-tr-lg">時点</th>
              </tr>
            </thead>
            <tbody>
              {DB.map(([k, v, d]) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{k}</td>
                  <td className="p-3 whitespace-nowrap">{v}</td>
                  <td className="p-3 text-text-secondary">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※厚生労働省 女性の活躍推進企業データベース オープンデータ（法人番号1260001011820・{CHECKED}取得）。企業が自ら公表した値です。
        </p>

        <h2>第二新卒でベネッセを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "正社員経験の有無で応募区分を決める", d: "正社員として働いた経験がなければ、卒業年次にかかわらず新卒採用に応募できます。契約社員などでフルタイム勤務した経験がある場合は、応募前に採用担当へ確認してください。" },
            { t: "正社員経験がある人は中途採用の募集要項を確認する", d: "応募要件は募集職種ごとに記載されています。教育業界の未経験者も多数入社していると説明されているため、前職の職種と近い募集を探すのが近道です。" },
            { t: "キャリア登録で募集の開始を待つ", d: "中途採用の募集職種一覧が開けない間は、公式のキャリア登録を利用すると、合う職種が出たときに案内を受けられます。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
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
          <li><Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/jtb-dai2-shinsotsu/" className={link}>JTBに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mercari-dai2-shinsotsu/" className={link}>メルカリに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで？</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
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
