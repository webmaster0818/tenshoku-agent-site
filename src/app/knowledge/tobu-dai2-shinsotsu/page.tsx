import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tobu-dai2-shinsotsu/" },
  title: "東武鉄道に第二新卒で入れる？総合職は2023年3月以降の卒業なら応募可・鉄道専門職は経験者採用で第二新卒歓迎【公式採用ページで確認】",
  description:
    "東武鉄道に第二新卒で応募する方法を公式採用ページで確認しました。総合職の応募資格は2023年3月〜2028年3月の卒業・修了で、第二新卒採用は年度により実施です。鉄道専門職の経験者採用は「第二新卒者歓迎」としています。コース別の採用人数と中途採用比率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "東武鉄道に第二新卒で入れる？総合職と鉄道専門職の応募区分を公式で確認",
    description: "総合職・鉄道専門職の応募資格と、コース別の新卒・経験者の採用人数を掲載しています。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";

// ポテンシャル採用（総合職）募集要項の採用実績（2026年4月1日現在・中途採用比率は第二新卒を含む）
const GENERAL = [
  { y: "2024年", n: 20, mid: 35 },
  { y: "2025年", n: 25, mid: 32 },
  { y: "2026年", n: 25, mid: 20 },
];

// プロフェッショナル採用 募集要項のコース別採用実績（2026年4月1日現在）
// newGrad: 2024年4月・2025年4月・2026年4月入社／exp: 2023年度・2024年度・2025年度入社（経験者）／mid: 中途採用比率 2023・2024・2025年度
const PRO = [
  { c: "駅・乗務員", newGrad: [77, 97, 117], exp: [12, 54, 50], mid: ["55%", "41%", "34%"] },
  { c: "保線・土木", newGrad: [15, 12, 5], exp: [3, 2, 5], mid: ["23%", "12%", "29%"] },
  { c: "電気", newGrad: [14, 11, 3], exp: [4, 4, 4], mid: ["14%", "22%", "27%"] },
  { c: "車両", newGrad: [15, 20, 17], exp: [null, 5, null], mid: ["0%（採用活動なし）", "25%", "0%（採用活動なし）"] },
  { c: "建築", newGrad: [5, 3, 4], exp: [0, 0, 2], mid: ["0%", "0%", "40%"] },
];
const sum = (a: (number | null)[]) => a.reduce<number>((s, v) => s + (v ?? 0), 0);

const faq = [
  {
    q: "東武鉄道に第二新卒の採用枠はありますか？",
    a: "ポテンシャル採用の採用FAQで「第二新卒採用につきましては、2024年度入社より実施しております」と回答されています。ただし「毎年必ず行うものではなく、実施の有無は年度によって異なります」とされ、実施する場合は当社ホームページやマイナビ転職で案内し、例年10〜11月頃に情報を公開することが多いと書かれています。",
  },
  {
    q: "社会人1〜3年目でも総合職の新卒採用に応募できますか？",
    a: "ポテンシャル採用（総合職）の応募資格は「2023年3月～2028年3月に4年制大学を卒業（卒業見込み）、または大学院を修了（修了見込み）の方」で、就業経験の有無についての条件は募集要項に書かれていません。卒業時期が範囲内であれば応募資格を満たすと読めますが、職歴がある場合の扱いは採用担当に確認するのが確実です。",
  },
  {
    q: "駅員や運転士に第二新卒で応募できますか？",
    a: "駅スタッフ・乗務員（車掌・運転士）などの鉄道専門職は「プロフェッショナル採用」で募集しています。経験者採用の応募資格は「学歴不問／職種・業界未経験者、第二新卒者歓迎」で、初任給は227,990〜258,300円（年齢により異なる）です。駅・乗務員コースでは2025年度に50人が経験者採用で入社しています。",
  },
  {
    q: "総合職とプロフェッショナル採用は併願できますか？",
    a: "ポテンシャル採用の採用FAQで「併願できます」と回答されています。マイページへの登録時に希望コースを選ぶ形です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "東武鉄道 ポテンシャル採用 募集要項（応募資格・初任給・採用実績）", url: "https://www.tobu.co.jp/recruit/general/requirements/" },
  { label: "東武鉄道 ポテンシャル採用 採用FAQ（第二新卒採用・併願）", url: "https://www.tobu.co.jp/recruit/general/faq/" },
  { label: "東武鉄道 プロフェッショナル採用 募集要項（新卒採用・経験者採用・コース別採用実績）", url: "https://www.tobu.co.jp/recruit/pro-railway/recruit/" },
  { label: "東武鉄道 プロフェッショナル採用 選考フロー", url: "https://www.tobu.co.jp/recruit/pro-railway/recruit/flow.html" },
  { label: "東武鉄道 採用情報", url: "https://www.tobu.co.jp/recruit/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "東武鉄道に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            東武鉄道に第二新卒で入れる？総合職は2023年3月以降の卒業なら応募可・鉄道専門職は経験者採用で第二新卒歓迎【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2023年3月〜", l: "総合職（ポテンシャル採用）の応募資格の卒業時期" },
              { v: "年度により実施", l: "第二新卒採用（2024年度入社から・例年10〜11月頃に告知）" },
              { v: "第二新卒者歓迎", l: "鉄道専門職の経験者採用の応募資格" },
              { v: `${sum(PRO[0].exp)}人`, l: "駅・乗務員コースの経験者採用（2023〜2025年度の合計）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            東武鉄道に第二新卒で入る道は3つあります。<strong>総合職のポテンシャル採用は2023年3月〜2028年3月の卒業・修了が応募資格</strong>で、卒業後数年の人も卒業時期が範囲内なら対象です。
            総合職の<strong>第二新卒採用は2024年度入社から実施していますが、毎年行うものではありません</strong>。
            駅スタッフ・乗務員や鉄道設備のメンテナンスなどの<strong>鉄道専門職は、経験者採用で「職種・業界未経験者、第二新卒者歓迎」</strong>としています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            東武鉄道の採用ページ（ポテンシャル採用・プロフェッショナル採用）は、いずれも{CHECKED}に確認しました。応募資格と募集の有無は年度ごとに変わります。
          </p>
        </div>

        <h2>状況別の応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">希望する仕事</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">総合職（鉄道事業の企画・開発・管理部門など）</td>
                <td className="p-3 font-bold text-navy">ポテンシャル採用</td>
                <td className="p-3 text-text-secondary">「2023年3月～2028年3月に4年制大学を卒業（卒業見込み）、または大学院を修了（修了見込み）の方」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">総合職（上の卒業時期に当てはまらない社会人）</td>
                <td className="p-3 font-bold text-navy">第二新卒採用（実施年度のみ）</td>
                <td className="p-3 text-text-secondary">「2024年度入社より実施」「実施の有無は年度によって異なります」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">駅・乗務員、車両・保線・電気・建築のメンテナンス</td>
                <td className="p-3 font-bold text-navy">プロフェッショナル採用（経験者採用）</td>
                <td className="p-3 text-text-secondary">「学歴不問／職種・業界未経験者、第二新卒者歓迎」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東武鉄道 ポテンシャル採用 募集要項・採用FAQ、プロフェッショナル採用 募集要項（{CHECKED}確認）。ポテンシャル採用とプロフェッショナル採用は併願できます。
        </p>
        <p className="mb-10">
          ポテンシャル採用の募集要項には卒業時期の条件だけが書かれ、就業経験がある人を除く記載はありません。2023年3月に卒業した人は、2026年12月時点で社会人4年目にあたります。
          職歴がある場合の扱いが気になる人は、募集要項に記載の人事部採用担当（採用専用電話 03-3621-5122）に確認してから応募すると確実です。
          本選考のエントリー受付は3月1日からと採用FAQに書かれています。
        </p>

        <h2>総合職の採用人数と中途採用比率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年</th>
                <th className="p-3 text-right">採用人数</th>
                <th className="p-3 text-right rounded-tr-lg">中途採用比率（第二新卒を含む）</th>
              </tr>
            </thead>
            <tbody>
              {GENERAL.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.n}人</td>
                  <td className="p-3 text-right">{x.mid}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※東武鉄道 ポテンシャル採用 募集要項「採用実績」（2026年4月1日現在・{CHECKED}確認）。</p>
        <p className="mb-10">
          総合職の採用は年20〜25人で、中途採用（第二新卒を含む）の比率は2024年の35%から2026年は20%に下がっています。
          第二新卒採用は実施しない年度もあるため、総合職を目指す社会人は、例年10〜11月頃の告知を当社ホームページとマイナビ転職で確認する必要があります。
          初任給は学部卒22歳260,000円、大学院修了24歳263,270円（2026年度実績）です。
        </p>

        <h2>鉄道専門職のコース別採用人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">コース</th>
                <th className="p-3 text-right">新卒（2024・2025・2026年4月入社）</th>
                <th className="p-3 text-right">経験者（2023・2024・2025年度入社）</th>
                <th className="p-3 text-right rounded-tr-lg">中途採用比率（2023・2024・2025年度）</th>
              </tr>
            </thead>
            <tbody>
              {PRO.map((x) => (
                <tr key={x.c} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.c}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newGrad.join("・")}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.exp.map((v) => (v === null ? "−" : v)).join("・")}人</td>
                  <td className="p-3 text-right">{x.mid.join("・")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東武鉄道 プロフェッショナル採用 募集要項の各コースの「採用実績」（2026年4月1日現在・{CHECKED}確認）。車両コースの経験者採用は2024年度入社5人のみ記載され、2023・2025年度は「採用活動実施なし」です（表では「−」）。
        </p>
        <p className="mb-10">
          経験者採用の人数が多いのは駅・乗務員コースで、2023〜2025年度の3年間に{sum(PRO[0].exp)}人が入社し、中途採用比率は34〜55%でした。
          駅・乗務員コースは駅の出改札や案内業務から始まり、業務を習得した後に車掌・運転士へステップアップする流れです。
          保線・土木、電気、建築のコースも毎年数人の経験者を採用しています。
        </p>

        <h2>鉄道専門職の経験者採用の条件</h2>
        <p className="mb-4">
          プロフェッショナル採用の各コース共通の募集要項では、経験者採用の応募資格を「学歴不問／職種・業界未経験者、第二新卒者歓迎」としています。
          初任給は227,990〜258,300円で年齢により異なり、昇給・賞与・退職金制度、通勤手当・子育て手当・時間外勤務手当などの諸手当があります。
          新卒採用の初任給は大学卒246,500円、短大・高専・専門卒231,500円、高校卒226,500円（2026年入社実績）です。
        </p>
        <p className="mb-10">
          勤務時間はコースにより異なり、駅・乗務員コースは9時〜翌9時の一昼夜勤務（休憩・仮眠を含み、労働時間は1日平均8時間）の例が示されています。
          選考はエントリーシート選考・Webテスト・適性検査・面接で進みます。
          鉄道会社各社の年収は<Link href="/company/tetsudo-salary/" className={link}>鉄道会社の年収ランキング</Link>で比較できます。
        </p>

        <h2>第二新卒で東武鉄道を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "卒業時期を確認する", d: "総合職のポテンシャル採用は、2023年3月〜2028年3月の卒業・修了が条件です。範囲内であれば、3月1日からの本選考エントリーを検討できます。" },
            { t: "総合職の第二新卒採用は秋の告知を待つ", d: "第二新卒採用は実施しない年度もあります。例年10〜11月頃に、当社ホームページとマイナビ転職で情報が公開されることが多いと採用FAQに書かれています。" },
            { t: "鉄道の現場で働きたいなら経験者採用を見る", d: "駅スタッフ・乗務員やメンテナンス職は、業界未経験でも第二新卒歓迎の経験者採用があります。総合職との併願もできるため、両方に登録しておく方法もあります。" },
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
          <li><Link href="/company/tetsudo-salary/" className={link}>鉄道会社の年収ランキング</Link></li>
          <li><Link href="/company/jr-east/" className={link}>JR東日本への転職</Link></li>
          <li><Link href="/knowledge/jal-dai2-shinsotsu/" className={link}>JALに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/agc-dai2-shinsotsu/" className={link}>AGCに第二新卒で入れるか</Link></li>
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
