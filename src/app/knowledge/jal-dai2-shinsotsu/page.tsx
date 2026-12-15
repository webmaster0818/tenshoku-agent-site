import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jal-dai2-shinsotsu/" },
  title: "JALに第二新卒で入れる？新卒採用は「正社員としての就業経験のない方」が条件・社会人経験者はキャリア採用が入口【公式募集要項で確認】",
  description:
    "JAL（日本航空）に第二新卒で入れるかを、2027年度新卒採用とキャリア採用の募集要項、有価証券報告書で確認しました。職種別の応募資格、初任給、職種別の中途採用比率、日本航空の平均年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "JALに第二新卒で入れる？職種別の応募資格を公式募集要項で確認",
    description: "業務企画職の新卒採用は既卒可・正社員経験なしが条件です。正社員経験のある方はキャリア採用で応募します。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 日本航空 有価証券報告書（提出会社・常勤社員）
const YUHO = [
  { k: "2026年3月期（第77期）", emp: 14627, age: 40.2, tenure: 14.9, salary: 10112 },
  { k: "2025年3月期（第76期）", emp: 14431, age: 39.7, tenure: 15.2, salary: 9494 },
];

// 職種別の正規雇用労働者の中途採用比率（2024年10月25日公表・job-jal.com 各募集要項ページ）
const RATIO = [
  { role: "業務企画職", hire: "2021年度 採用活動なし／2022年度 33%／2023年度 40%", join: "2021年度 0%／2022年度 100%／2023年度 58%" },
  { role: "運航乗務職", hire: "2021年度 5%／2022年度 8%／2023年度 8%／2024年度 2%", join: "2021年度 6%／2022年度 8%／2023年度 8%／2024年度 2%" },
  { role: "客室乗務職", hire: "2021年度 採用活動なし／2022年度 0%／2023年度 50%", join: "2021年度 入社なし／2022年度 入社なし／2023年度 81%" },
];

const ROLES = [
  {
    role: "業務企画職（コーポレート／オペレーション／ビジネス・マーケティング／データサイエンス・デジタルテクノロジー／エアラインエンジニアコース）",
    cond: "学位等を「2027年3月末までに取得見込みの方（既卒も可）」かつ「企業での正社員としての就業経験のない方」。「※就業経験のある方は、キャリア採用の募集要項をご確認ください。」",
    work: "正社員経験ありは不可（卒業後の年数の上限は記載なし）",
    pay: "大卒 273,000円／修士 300,983円／博士 336,939円",
    num: "合計100名程度（障がい者選考を含む）",
  },
  {
    role: "自社養成パイロット（運航乗務員訓練生）",
    cond: "「2026年4月～2027年3月までの間に」学位を取得予定の方。「※就業経験のある方は、キャリア採用の募集要項をご確認ください。」",
    work: "既卒・就業経験ありはキャリア採用で応募",
    pay: "263,000円",
    num: "新卒・キャリア合計50名程度",
  },
  {
    role: "客室乗務職",
    cond: "「2026年4月～2027年3月までの間に」専門学校・短大・高専・大学・大学院を卒業見込みの方。「※上記以外の方は、キャリア採用の募集要項をご確認ください。」",
    work: "既卒は新卒採用の対象外",
    pay: "基本給233,000円＋乗務手当 約56,000円（月70時間乗務の場合）",
    num: "300名程度",
  },
];

const faq = [
  {
    q: "JALの新卒採用に第二新卒は応募できますか？",
    a: "正社員として働いた経験がある方は応募できません。日本航空の2027年度新卒採用では、業務企画職は「既卒も可」とされていますが、同時に「企業での正社員としての就業経験のない方」が条件で、就業経験のある方はキャリア採用の募集要項を確認するよう案内されています。自社養成パイロットと客室乗務職の新卒採用は、2026年4月〜2027年3月に卒業（学位取得）する方が対象です（2026年12月14日確認）。",
  },
  {
    q: "ANAとJALでは第二新卒の扱いはどう違いますか？",
    a: "全日本空輸のグローバルスタッフ職は卒業後3年以内（新卒II）を対象とし、条件は「エントリー時に他社に就業されていない方」です（当サイト2026年12月10日確認）。日本航空の業務企画職は卒業後の年数の上限を設けていない一方で、「企業での正社員としての就業経験のない方」を条件としています。このため、正社員として就職したことがある方は、退職後であってもJALの新卒採用（業務企画職）の対象になりません。",
  },
  {
    q: "社会人経験が浅くてもJALのキャリア採用に応募できますか？",
    a: "業務企画職のキャリア採用の応募資格は、学士号以上（または高専専攻科修了）と国内外で勤務できることで、経験年数の下限は募集要項に書かれていません。ただし、採用は部門別採用型で、部門ごとに求める経験が異なります。2026年12月14日時点で掲載されていた20件の募集部門には「第二新卒」「未経験」の記載はなく、経理部のように「少なくとも3年以上」の実務経験を必須とする部門もあります。",
  },
  {
    q: "JALのパイロットには第二新卒で応募できますか？",
    a: "自社養成パイロットのキャリア採用があります。応募資格は学士号以上を取得済みであること、「30歳程度までの方」、2027年4月1日に入社できることなどで、事業用操縦士免許を持っている方・過去に取得した方は応募できません。採用予定数は2027年度入社の新卒採用とキャリア採用の合計で50名程度、WEBエントリーシートの提出期限は2026年3月22日でした。",
  },
  {
    q: "JALの客室乗務職（CA）は既卒でも応募できますか？",
    a: "新卒採用は卒業見込みの方が対象で、それ以外の方はキャリア採用を確認するよう案内されています。客室乗務職のキャリア採用ページは2025年度の募集（2025年3月までに卒業済みの方が対象・60名程度）の内容で「2025年度の募集は終了いたしました」と表示されており、2026年12月14日時点で次回の募集は公式に記載がありません。",
  },
  {
    q: "JALグループで既卒者を募集している会社はありますか？",
    a: "JALグループ採用情報の各社募集要項（2026年12月14日確認）で「既卒」に区分されていたのは、JALスカイエアポート沖縄株式会社の総合職（応募期間2026年12月1日〜2027年1月12日）の1件です。高校・専門学校・短大・大学・大学院を卒業済みで、2027年4月以降に入社できる方が対象です。また、JALスカイの2027年度総合職は「2024年4月～2027年3月に」大学院・大学を卒業または卒業見込みの方が対象です。",
  },
  {
    q: "日本航空の平均年収はいくらですか？",
    a: `日本航空の有価証券報告書（2026年3月31日現在）では、提出会社の常勤社員の平均年間給与は${n(YUHO[0].salary)}千円（${n(YUHO[0].emp)}名・平均年齢${YUHO[0].age}歳・平均勤続年数${YUHO[0].tenure}年）で、前期の${n(YUHO[1].salary)}千円から6.5%増えています。グループ連結の参考値では、地上社員7,002千円・運航乗務員21,527千円・客室乗務員6,327千円です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "日本航空 職種別募集要項 業務企画職（コーポレートコース）｜新卒", url: "https://www.job-jal.com/recruit/requirement/new-graduate01.html" },
  { label: "日本航空 職種別募集要項 パイロット｜新卒", url: "https://www.job-jal.com/recruit/requirement/new-graduate05.html" },
  { label: "日本航空 職種別募集要項 客室乗務職｜新卒", url: "https://www.job-jal.com/recruit/requirement/new-graduate06.html" },
  { label: "日本航空 採用FAQ", url: "https://www.job-jal.com/recruit/faq/" },
  { label: "日本航空 キャリア採用情報", url: "https://www.job-jal.com/career/" },
  { label: "日本航空 職種別募集要項 業務企画職（コーポレート／オペレーション／ビジネス・マーケティングコース）｜キャリア", url: "https://www.job-jal.com/recruit/requirement/career01.html" },
  { label: "日本航空 職種別募集要項 業務企画職（エアラインエンジニアコース）｜キャリア", url: "https://www.job-jal.com/recruit/requirement/career05.html" },
  { label: "日本航空 職種別募集要項 自社養成パイロット｜キャリア", url: "https://www.job-jal.com/recruit/requirement/career06.html" },
  { label: "日本航空 職種別募集要項 客室乗務職｜キャリア", url: "https://www.job-jal.com/recruit/requirement/career07.html" },
  { label: "日本航空 採用事務局 職種一覧（キャリア採用の募集部門）", url: "https://job.axol.jp/jn/c/jal/job/list" },
  { label: "JALグループ採用情報 各社募集要項", url: "https://www.job-jal.com/group/requirements/" },
  { label: "JALグループ採用情報 JALスカイエアポート沖縄 募集要項詳細（既卒・中途）", url: "https://www.job-jal.com/group/requirements/detail.html?no=0046" },
  { label: "JALスカイ 募集要項・よくある質問", url: "https://www.jalsky.co.jp/recruit/information/index.html" },
  { label: "日本航空 有価証券報告書 2026年3月期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YFIO.pdf" },
  { label: "日本航空 有価証券報告書 2025年3月期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W1KL.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "JALに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            JALに第二新卒で入れる？新卒採用は「正社員としての就業経験のない方」が条件・社会人経験者はキャリア採用が入口【公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "既卒可", l: "業務企画職の新卒採用（正社員の就業経験がない方に限る）" },
              { v: "30歳程度", l: "自社養成パイロット キャリア採用の年齢の目安" },
              { v: "40%", l: "業務企画職の中途採用比率（2023年度・採用実績）" },
              { v: `${n(YUHO[0].salary)}千円`, l: "日本航空の平均年間給与（2026年3月期）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日本航空（JAL）の2027年度新卒採用では、業務企画職は「既卒も可」とされていますが、<strong>「企業での正社員としての就業経験のない方」</strong>が条件です。正社員として就職した経験のある第二新卒の方は、退職後であっても新卒採用の業務企画職には応募できず、募集要項でもキャリア採用を確認するよう案内されています。
            自社養成パイロットと客室乗務職の新卒採用は卒業（学位取得）見込みの方が対象のため、社会人経験のある方の入口は<strong>キャリア採用</strong>になります。業務企画職のキャリア採用は通年で選考を行っており、{CHECKED}時点で20件の募集部門が掲載されていました。
          </p>
          <p className="text-xs text-text-muted mt-3">
            日本航空の採用サイト・採用応募システム・JALグループ採用情報・有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>2027年度新卒採用の職種別の応募資格</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">応募資格（抜粋）</th>
                <th className="p-3 text-left">既卒・就業経験</th>
                <th className="p-3 text-left">初任給（月額）</th>
                <th className="p-3 text-left rounded-tr-lg">採用予定数</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((x) => (
                <tr key={x.role} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.role}</td>
                  <td className="p-3 text-text-secondary">{x.cond}</td>
                  <td className="p-3">{x.work}</td>
                  <td className="p-3">{x.pay}</td>
                  <td className="p-3">{x.num}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本航空 職種別募集要項｜新卒（{CHECKED}確認）。初任給は「2026年3月27日時点」と記載されています。業務企画職のWEBエントリーシート提出期限は2026年3月15日、自社養成パイロットは2026年3月22日でした。業務企画職の障がい者選考も同じく「企業での正社員としての就業経験のない方」が条件です。</p>
        <p className="mb-10">
          業務企画職の応募資格には、卒業後何年以内という上限は書かれていません。その代わりに「企業での正社員としての就業経験のない方」と定めており、判断の基準は卒業年ではなく<strong>正社員として働いた経験の有無</strong>です。
          全日本空輸（ANA）のグローバルスタッフ職が「卒業後3年以内」かつ「エントリー時に他社に就業されていない方」を条件としているのに対し（<Link href="/knowledge/ana-dai2-shinsotsu/" className={link}>ANAに第二新卒で入れるか</Link>で確認）、JALは過去の正社員経験そのものを対象外としている点が異なります。
          また、ANAでは就業経験があっても新卒採用の自社養成パイロットに応募できますが、JALの新卒採用のパイロットは2026年4月〜2027年3月の学位取得予定者に限られ、既卒の方はキャリア採用で応募します。採用FAQには、第二新卒・既卒に関する設問はありませんでした。
        </p>

        <h2>社会人経験のある方が応募できるキャリア採用</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集</th>
                <th className="p-3 text-left">募集期間</th>
                <th className="p-3 text-left rounded-tr-lg">応募資格・状況</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">業務企画職 キャリア採用（部門別採用型）</td>
                <td className="p-3">通年（入社は原則4月・7月・10月・1月の各1日付）</td>
                <td className="p-3 text-text-secondary">エントリー時点で学士号・修士号・博士号のいずれかを取得済み（または高専専攻科修了）で、国内外で勤務できる方。想定年収は一般職で420万〜900万円（エアラインエンジニアコースは450万〜950万円）。{CHECKED}時点で20部門を募集</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">自社養成パイロット キャリア採用</td>
                <td className="p-3">WEBエントリーシート提出期限 2026年3月22日（2027年4月1日入社）</td>
                <td className="p-3 text-text-secondary">学士号以上を取得済み、「30歳程度までの方（長期勤続によるキャリア形成を図るため）」、事業用操縦士免許の保有・取得歴がない方。受験は2027年度入社募集で1回のみ。新卒・キャリア合計50名程度</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">客室乗務職 キャリア採用</td>
                <td className="p-3">直近の掲載は2025年度募集（WEBエントリーシート提出期限 2025年3月19日）</td>
                <td className="p-3 text-text-secondary">「2025年3月までに」専門学校・短大・高専・大学・大学院を卒業済みの方が対象で、就業経験の条件はありませんでした。60名程度。「2025年度の募集は終了いたしました」と表示。次回の募集は公式に記載がありません</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本航空 職種別募集要項｜キャリア、日本航空 採用事務局の職種一覧（{CHECKED}確認）。</p>
        <p className="mb-10">
          業務企画職のキャリア採用は、募集中の部門から初期配属先を選んで応募する「部門別採用型」で、各部門とも募集人数に達し次第締め切られます。
          {CHECKED}時点の募集部門は、コーポレートコース2件（経理部・監査部）、オペレーションコース1件（運航訓練部）、ビジネス・マーケティングコース7件、データサイエンス・デジタルテクノロジーコース3件、エアラインエンジニアコース7件の計20件でした。
          いずれの募集にも「第二新卒」「未経験」の記載はなく、経理部は「事業会社・監査法人等での経理業務の実務経験（少なくとも3年以上）」を必須としています。社会人1〜3年目の方は、応募したい部門の必須経験を自分の職務経歴と照らし合わせて確認する必要があります。
          JALグループ会社では、JALスカイエアポート沖縄株式会社が「既卒・中途」向けの総合職（沖縄県内空港の旅客サービス・グランドハンドリングなど、大学卒の初任給214,000円）を2026年12月1日〜2027年1月12日に募集しています。JALスカイの2027年度総合職（初任給255,000円）は「2024年4月～2027年3月に」大学院・大学を卒業または卒業見込みの方が対象で、就業経験の条件は記載されていませんが、JALスカイの採用ページには「現在、既卒採用は行っておりません」とも書かれています。
        </p>

        <h2>中途採用比率と平均年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">採用実績比率（内定者数）</th>
                <th className="p-3 text-left rounded-tr-lg">入社実績比率（新入社員数）</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x) => (
                <tr key={x.role} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.role}</td>
                  <td className="p-3">{x.hire}</td>
                  <td className="p-3">{x.join}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本航空「正規雇用労働者の中途採用比率（2024年10月25日公表）」。各職種のキャリア採用の募集要項ページに掲載されています（{CHECKED}確認）。運航乗務職の表には2024年度の値も記載されています。これより新しい公表値は採用サイトに記載がありません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業年度</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}名</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本航空 有価証券報告書（2026年3月期・2025年3月期）「提出会社の状況」の常勤社員。平均年間給与は基準外賃金・各種手当を含み、国内雇用社員と海外雇用社員の平均です。平均年齢・平均勤続年数は海外現地雇用社員を母数に含みません。2026年3月期の平均年間給与の対前事業年度増減率は6.5%です。</p>
        <p className="mb-10">
          業務企画職の採用実績比率は2022年度33%、2023年度40%で、採用サイトでは「年間採用数の50%をキャリア採用へ」（業務企画職）という方針を掲げています。一方で、運航乗務職の中途採用比率は2〜8%で、パイロットは新卒中心の採用です。
          日本航空の平均年間給与10,112千円は運航乗務員を含む全職種の平均です。有価証券報告書の参考情報（グループ連結）では、2026年3月期の平均年間給与は地上社員7,002千円・運航乗務員21,527千円・客室乗務員6,327千円で、職種によって大きく異なります。
          日本航空の中途採用全般は<Link href="/company/jal/" className={link}>日本航空(JAL)への転職ガイド</Link>、航空会社の年収比較は<Link href="/company/kuuun-salary/" className={link}>空運(航空) 年収ランキング</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/jal/" className={link}>日本航空(JAL)への転職ガイド</Link></li>
          <li><Link href="/knowledge/ana-dai2-shinsotsu/" className={link}>ANAに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/jtb-dai2-shinsotsu/" className={link}>JTBに第二新卒で入れるか</Link></li>
          <li><Link href="/company/ana-hd/" className={link}>ANAホールディングスへの転職ガイド</Link></li>
          <li><Link href="/company/kuuun-salary/" className={link}>空運(航空) 年収ランキング</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/olc-dai2-shinsotsu/" className={link}>オリエンタルランドに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
