import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/agc-dai2-shinsotsu/" },
  title: "AGCに第二新卒で入れる？第二新卒採用の枠は受付終了・キャリア採用46件中「社会人経験1〜3年目」は2件【公式求人で確認】",
  description:
    "AGC（旧旭硝子）に第二新卒で応募する方法を、公式採用サイトと募集職種一覧で確認しました。第二新卒採用の枠は「現在募集の予定はございません」と表示され、キャリア採用46件のうち「社会人経験1〜3年目」を条件にした求人は生産技術部の2件でした。46件の必須経験年数の集計、新卒採用の既卒条件、平均年間給与も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "AGCに第二新卒で入れる？キャリア採用46件の必須経験を集計",
    description: "第二新卒採用の枠の状況と、キャリア採用46件の必須経験年数を公式求人で確認しました。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";

// AGC キャリア採用 募集職種一覧（careersaiyo-agc.snar.jp）46件の「専門性（必須）」を当サイトで分類
const REQ = [
  { k: "「社会人経験1〜3年目の方」が必須（求人名に【二卒】）", n: 2 },
  { k: "「第二新卒可」と明記（法人への直接営業経験が必須）", n: 1 },
  { k: "必須の経験年数が3年以上（目安を含む）", n: 10 },
  { k: "必須の経験年数が4年以上（目安）", n: 2 },
  { k: "必須の経験年数が5年以上（目安を含む）", n: 3 },
  { k: "年数の記載なし（特定分野の実務経験が必須）", n: 27 },
  { k: "必須欄が正しく表示されていない", n: 1 },
];
const TOTAL = REQ.reduce((a, b) => a + b.n, 0);

// 第101期 有価証券報告書（2025年12月31日現在・提出会社）
const YUHO = { employees: 8122, age: 43.4, tenure: 17.0, salary: 9053185 };

const faq = [
  {
    q: "AGCに第二新卒の採用枠はありますか？",
    a: `AGCの募集職種一覧には「第二新卒採用」の枠がありますが、${CHECKED}時点では「第二新卒採用（現在募集の予定はございません）」「受付終了」と表示されています。一方で、キャリア採用の個別求人のうち2件（生産技術部の機械設計・電気制御設計エンジニア）は求人名に【二卒】と付き、必須条件に「社会人経験1〜3年目の方」と書かれています。`,
  },
  {
    q: "既卒でもAGCの新卒採用に応募できますか？",
    a: "新卒採用のよくある質問で「既卒の方も、卒業後3年以内かつ正社員としての就労経験がない場合は、新卒としてご応募いただけます」と回答されています。正社員として働いた経験がある人は、キャリア採用の求人に応募することになります。",
  },
  {
    q: "【二卒】の求人はどのような内容ですか？",
    a: "どちらも横浜勤務の生産技術部の求人で、ガラス溶解設備や電子部材・バイオなどの生産設備を、投資計画から設計・据付・立上・保全まで担当します。必須条件は「高専卒以上で機械工学系を専攻」（機械設計）または「高専、大学卒以上で電気工学系を専攻」（電気・制御設計）と「社会人経験1～3年目」で、入社後は新卒採用者と同様に半年〜1年程度の実習期間があると記載されています。",
  },
  {
    q: "AGCの平均年収はいくらですか？",
    a: `第101期 有価証券報告書（2025年12月31日現在）では、提出会社の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}円、平均年齢${YUHO.age}歳、平均勤続年数${YUHO.tenure.toFixed(1)}年です。新卒の総合職初任給（2026年度・基準内賃金）は学部卒305,660円、修士了337,280円、博士了389,980円です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "AGC キャリア採用 募集職種一覧（第二新卒採用・各求人の募集要項）", url: "https://careersaiyo-agc.snar.jp/index.aspx" },
  { label: "AGC 【二卒】自社生産設備の開発・機械設計エンジニア", url: "https://careersaiyo-agc.snar.jp/jobboard/detail.aspx?id=pOwn18G7wq8IrqkqSFsKjg" },
  { label: "AGC 【二卒】自社生産設備の電気・制御設計エンジニア", url: "https://careersaiyo-agc.snar.jp/jobboard/detail.aspx?id=Kwf-Xh7VOITRpKPl_maqKQ" },
  { label: "AGC 採用サイト キャリア採用情報（募集要項・待遇）", url: "https://www.agc.com/recruiting/info/career/" },
  { label: "AGC 採用サイト 新卒採用情報（募集要項・よくある質問）", url: "https://www.agc.com/recruiting/info/new/" },
  { label: "AGC 採用情報（AGCグループ採用情報・国内）", url: "https://www.agc.com/careers/index.html" },
  { label: "EDINET AGC 第101期 有価証券報告書（2026年3月24日提出・S100XSTU）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XSTU.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "AGCに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            AGCに第二新卒で入れる？第二新卒採用の枠は受付終了・キャリア採用46件中「社会人経験1〜3年目」は2件【公式求人で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "受付終了", l: `第二新卒採用の枠の表示（${CHECKED}）` },
              { v: "2件", l: `「社会人経験1〜3年目」が必須の求人（全${TOTAL}件中）` },
              { v: "卒業後3年以内", l: "正社員経験がなければ新卒として応募可" },
              { v: `${Math.floor(YUHO.salary / 10000)}万円`, l: "平均年間給与（第101期 有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            AGCの採用サイトには第二新卒採用の窓口がありますが、募集職種一覧の「第二新卒採用」は<strong>「現在募集の予定はございません」と表示され、受付を終了</strong>しています。
            ただし、キャリア採用の個別求人{TOTAL}件のうち、<strong>生産技術部の2件は「社会人経験1～3年目の方」を必須条件</strong>とする第二新卒向けの募集です。
            また、卒業後3年以内で正社員として働いた経験がない人は、新卒採用に応募できます。
          </p>
          <p className="text-xs text-text-muted mt-3">
            AGCの採用サイト・募集職種一覧の全{TOTAL}件の募集要項・有価証券報告書は、いずれも{CHECKED}に確認しました。求人は随時変わります。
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
                <td className="p-3">卒業後3年以内で、正社員として働いた経験がない</td>
                <td className="p-3 font-bold text-navy">新卒採用</td>
                <td className="p-3 text-text-secondary">「卒業後3年以内かつ正社員としての就労経験がない場合は、新卒としてご応募いただけます」（新卒採用 よくある質問）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社会人経験1〜3年目で、機械系・電気系を専攻</td>
                <td className="p-3 font-bold text-navy">キャリア採用の【二卒】求人（2件）</td>
                <td className="p-3 text-text-secondary">「社会人経験1～3年目の方」（生産技術部・横浜）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">特定分野の実務経験がある</td>
                <td className="p-3 font-bold text-navy">キャリア採用の各求人</td>
                <td className="p-3 text-text-secondary">求人ごとに必須の専門性・経験を記載</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※AGC 採用サイト 新卒採用情報・キャリア採用 募集職種一覧（{CHECKED}確認）。新卒・キャリアとも、二親等以内の親族が当社総合職社員である方は応募できないと記載されています。
        </p>
        <p className="mb-10">
          新卒採用の既卒条件は「正社員としての就労経験がない」ことなので、契約社員やアルバイトとして働いていた人は、卒業後3年以内であれば新卒として応募できると読めます。
          迷う場合は、新卒採用ページに記載の問い合わせ先で確認するのが確実です。
          正社員として就職した人は、キャリア採用の求人から、自分の専攻・経験に合うものを探すことになります。
        </p>

        <h2>キャリア採用46件の必須経験</h2>
        <p className="mb-4">
          {CHECKED}時点で募集職種一覧に掲載されていた{TOTAL}件の募集要項を当サイトで全件開き、「専門性（必須）」欄の経験に関する記載を分類しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須欄の記載</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {REQ.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}件</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.n / TOTAL) * 100).toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="p-3">合計</td>
                <td className="p-3 text-right">{TOTAL}件</td>
                <td className="p-3 text-right">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※AGC キャリア採用 募集職種一覧の各募集要項（{CHECKED}確認・当サイト集計）。「第二新卒採用」の枠（受付終了）は件数に含めていません。年数は「目安」「おおよそ」と書かれたものも含めています。1件は必須欄が「#NAME?」と表示され、内容を確認できませんでした。
        </p>
        <p className="mb-10">
          年数の記載がある15件は、いずれも3年以上（最も短いもので3年）でした。年数の記載がない27件も、GMPの運用経験やERP導入プロジェクトの経験など、特定分野の実務経験を必須としています。
          第二新卒が応募しやすいのは、【二卒】の2件と、営業職で「※第二新卒可」と明記した半導体プロセス向けSiC部材の営業（法人への直接営業経験が必須）の計3件です。
          求人名に「マネージャー」を含む募集も6件あり、全体としては経験者向けの構成です。
        </p>

        <h2>【二卒】求人2件の内容</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">開発・機械設計エンジニア</th>
                <th className="p-3 text-left rounded-tr-lg">電気・制御設計エンジニア</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">必須</td>
                <td className="p-3">高専卒以上で機械工学系を専攻／社会人経験1～3年目</td>
                <td className="p-3">高専、大学卒以上で電気工学系を専攻／社会人経験1～3年目</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">所属・勤務地</td>
                <td className="p-3" colSpan={2}>生産技術部（設備技術・環安品）・神奈川県横浜</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">入社後</td>
                <td className="p-3" colSpan={2}>新卒採用者と同様に半年〜1年程度の実習期間を経て配属先を決定（経験により短縮の場合あり）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">採用背景</td>
                <td className="p-3" colSpan={2}>電子部材・バイオ・ディスプレイ・オートなどで設備投資が拡大する中、将来の中核エンジニアを中長期的に育成するため</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※AGC キャリア採用 募集職種一覧の各募集要項（{CHECKED}確認）。給与は募集要項に記載がありません。</p>
        <p className="mb-10">
          機械設計の求人では、入社後7〜8年目を目安に2つの業務領域を経験し、小規模チームのリーダーとして活躍することを期待すると書かれています。
          同じ部署には経験者向けの求人（【経験者】機械設計・電気制御設計）も並んでおり、【二卒】は経験がなくても専攻が合えば応募できる枠として分けられています。
        </p>

        <h2>給与と待遇</h2>
        <p className="mb-4">
          キャリア採用情報の待遇欄には、2026年度の総合職初任給（基準内賃金）として学部卒305,660円（年収471万円）、修士了337,280円（年収578万円）、博士了389,980円（年収662万円）が記載されています。
          雇用形態は正社員（試用期間は原則3か月）、勤務はフレックスタイム制（コアタイムなし）、年間休日は128日（2026年度）です。
        </p>
        <p className="mb-10">
          第101期 有価証券報告書では、提出会社の従業員{YUHO.employees.toLocaleString("ja-JP")}人の平均年間給与は{YUHO.salary.toLocaleString("ja-JP")}円（賞与・基準外賃金を含む）、平均年齢{YUHO.age}歳、平均勤続年数{YUHO.tenure.toFixed(1)}年です。
          メーカー各社の年収は<Link href="/company/maker-salary/" className={link}>メーカーの年収ランキング</Link>で比較できます。
        </p>

        <h2>第二新卒でAGCを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "正社員経験がなければ新卒採用を検討する", d: "卒業後3年以内で正社員として働いた経験がない場合は、新卒採用に応募できます。新卒採用は技術系が部門・職種別、事務系が原則一括採用です。" },
            { t: "機械系・電気系の専攻なら【二卒】求人を確認する", d: "社会人経験1〜3年目が条件の2件は、生産設備のエンジニア職です。専攻が条件に入っているため、文系出身の人や他分野の専攻の人は対象外です。" },
            { t: "第二新卒採用の枠の再開を待つ", d: "「第二新卒採用」の枠は受付終了の表示です。キャリア登録をしておくと、合う職種が出たときに案内を受けられると採用サイトに記載されています。他の素材・化学メーカーの採用区分も並行して比べておくと選択肢が広がります。" },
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
          <li><Link href="/company/maker-salary/" className={link}>メーカーの年収ランキング</Link></li>
          <li><Link href="/knowledge/fujifilm-dai2-shinsotsu/" className={link}>富士フイルムに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/tobu-dai2-shinsotsu/" className={link}>東武鉄道に第二新卒で入れるか</Link></li>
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
