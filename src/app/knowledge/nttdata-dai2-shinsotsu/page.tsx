import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nttdata-dai2-shinsotsu/" },
  title: "NTTデータに第二新卒で入れる？社会人経験1年未満は新卒採用・1年以上は経験者採用【公式採用ページで確認】",
  description:
    "NTTデータに第二新卒で応募する場合の採用区分を、公式採用ページで確認しています。社会人経験満1年未満は新卒採用、満1年以上は経験者採用です。経験者採用の入社数の推移と経験者採用率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "NTTデータに第二新卒で入れる？採用区分を公式採用ページで確認",
    description: "社会人経験1年を境に新卒採用と経験者採用に分かれます。経験者採用の推移も掲載しています。",
  },
};

const CHECKED = "2026年11月29日";
const link = "text-teal font-bold hover:underline";

// NTTデータ 採用サイト「数字で知る」経験者採用入社数推移（人）
const hires = [
  { y: "2018年", n: 96 },
  { y: "2019年", n: 199 },
  { y: "2020年", n: 325 },
  { y: "2021年", n: 314 },
  { y: "2022年", n: 507 },
  { y: "2023年", n: 565 },
  { y: "2024年", n: 587 },
];
const NEW_GRAD = 697;
const EXP = 587;
const expShare = ((EXP / (NEW_GRAD + EXP)) * 100).toFixed(1);

const faq = [
  {
    q: "NTTデータに第二新卒の採用枠はありますか？",
    a: "NTTデータの公式採用ページに「第二新卒」という名前の採用枠は見当たりません。採用区分は社会人経験で分かれており、社会人経験満1年未満の人は新卒採用、満1年以上の人は経験者採用に応募します。",
  },
  {
    q: "既卒でもNTTデータの新卒採用に応募できますか？",
    a: "新卒採用の募集要項には「既卒の方もご応募いただけます」と記載されています。2027年3月末より前に卒業した人の入社時期は「応相談。ただし時期の定め有り。」とされています。",
  },
  {
    q: "社会人2〜3年目でNTTデータに応募するとどの区分になりますか？",
    a: "社会人経験満1年以上のため、経験者採用への応募になります。経験者採用の応募資格は「応募時点で社会人経験満1年以上の方」で、想定年収は550万円〜1,750万円と記載されています。",
  },
  {
    q: "NTTデータは中途採用（経験者採用）が多いですか？",
    a: `採用サイトでは、経験者採用の入社数が2018年の96人から2024年の587人に増えています。同じページの「新卒・経験者採用比率」は新卒697人・経験者587人で、合わせた採用のうち経験者は${expShare}%です（当サイト計算）。NTTデータグループの有価証券報告書（2025年3月期）では、経験者採用率の実績は45.7%（目標30%）と記載されています。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "NTTデータ 採用情報トップ（新卒採用・経験者採用の区分）", url: "https://www.nttdata.com/global/ja/recruit/" },
  { label: "NTTデータ 経験者採用 応募資格", url: "https://www.nttdata.com/global/ja/recruit/careers/recruiting-information/application-requirements/" },
  { label: "NTTデータグループ 新卒採用 募集要項", url: "https://nttdata-recruit.com/recruit/requirements.html" },
  { label: "NTTデータグループ 新卒採用 よくある質問", url: "https://nttdata-recruit.com/recruit/faq.html" },
  { label: "NTTデータ 経験者採用「数字で知る」", url: "https://www.nttdata.com/global/ja/recruit/careers/company/data/" },
  { label: "NTTデータグループ 有価証券報告書（2025年3月期）", url: "https://www.nttdata.com/global/ja/-/media/nttdataglobal-ja/files/investors/library/asr/2025/yuho2025_all.pdf?rev=fdcd8d6dec834f61b5141b58f76c0f81" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "NTTデータに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NTTデータに第二新卒で入れる？社会人経験1年で新卒採用と経験者採用に分かれる
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "満1年", l: "新卒採用と経験者採用の境目（社会人経験）" },
              { v: "587人", l: "経験者採用の入社数（2024年）" },
              { v: "45.7%", l: "経験者採用率の実績（有価証券報告書・2025年3月期）" },
              { v: "550万円〜", l: "経験者採用の想定年収の下限" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            NTTデータには「第二新卒」という名前の採用枠はありませんが、第二新卒でも応募できます。公式採用ページでは、<strong>社会人経験満1年未満の人は新卒採用、満1年以上の人は経験者採用</strong>に応募するよう案内しています。
            新卒採用は既卒の応募も受け付けており、経験者採用の入社数は2018年の96人から2024年の587人に増えています。
            社会人経験が1年を超えている第二新卒の人は、経験者採用の求人の応募資格を確認して応募する流れになります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}にNTTデータの公式採用ページと有価証券報告書で確認しています。募集内容は変わることがあるため、応募前に公式採用ページをご確認ください。
          </p>
        </div>

        <h2>社会人経験別の応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">社会人経験</th>
                <th className="p-3 text-left">応募する区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式採用ページの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">なし（既卒を含む）</td>
                <td className="p-3">新卒採用</td>
                <td className="p-3">「※既卒の方もご応募いただけます」。初任給予定額は学士卒300,000円（2026年4月）</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">満1年未満</td>
                <td className="p-3">新卒採用</td>
                <td className="p-3">「高等専門学校および大学を卒業見込みの方、社会人経験満1年未満の方はこちら」</td>
              </tr>
              <tr className="border-b border-gray-100 align-top bg-teal/5">
                <td className="p-3 font-bold text-navy">満1年以上</td>
                <td className="p-3 font-bold text-navy">経験者採用</td>
                <td className="p-3">「応募時点で社会人経験満1年以上の方」。想定年収550万円〜1,750万円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          一般に第二新卒は卒業後3年以内を指すことが多く、NTTデータでは社会人1年目の途中までが新卒採用、それ以降が経験者採用の対象です。
          新卒採用の募集は「NTTデータグループ採用共同事業体」が行い、入社先は株式会社NTTデータグループ、株式会社NTTデータ、株式会社NTT DATA, Inc.のいずれかです。
          2027年3月末より前に卒業した人の入社時期は「応相談。ただし時期の定め有り。」とされています。
        </p>

        <h2>経験者採用の入社数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年</th>
                <th className="p-3 text-right">経験者採用の入社数</th>
                <th className="p-3 text-right rounded-tr-lg">2018年との比較</th>
              </tr>
            </thead>
            <tbody>
              {hires.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.n}人</td>
                  <td className="p-3 text-right">{(x.n / hires[0].n).toFixed(1)}倍</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.nttdata.com/global/ja/recruit/careers/company/data/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">NTTデータ 経験者採用「数字で知る」</a>（画像で掲載された数値を当サイトで読み取り）。比較の倍率は当サイト計算です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          同じページの「新卒・経験者採用比率」は新卒{NEW_GRAD}人・経験者{EXP}人で、合わせた採用のうち経験者は{expShare}%です（当サイト計算）。
          同じページでは、経験者採用の入社者の職種比率をシステム開発40.6%、コンサルタント24.0%、企画・営業22.5%、スタッフ・その他9.9%、R&D 3.0%と掲載しています。
          NTTデータグループの有価証券報告書（2025年3月期）では、人財戦略の指標として経験者採用率の目標30%に対して実績45.7%と記載されています。
        </p>

        <h2>第二新卒でNTTデータを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "社会人経験の年数で応募区分を確認する", d: "応募時点で社会人経験が満1年に届いているかで、新卒採用と経験者採用のどちらに応募するかが決まります。" },
            { t: "経験者採用は職種ごとの応募資格を確認する", d: "経験者採用は職種ごとに求人が出ます。システム開発・コンサルタント・企画営業など、これまでの業務経験と近い職種から応募資格を確認してください。" },
            { t: "IT業界に強い転職エージェントを併用する", d: "経験者採用の求人は転職エージェント経由でも紹介される場合があります。IT業界に強いエージェントを使うと、職務経歴書の書き方や面接対策の支援を受けられます。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          NTTデータの平均年収は<Link href="/company/nttdata/" className={link}>NTTデータの年収</Link>、IT業界のエージェントは<Link href="/industry/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link>、
          第二新卒向けは<Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link>で解説しています。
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
          <li><Link href="/knowledge/ibm-dai2-shinsotsu/" className={link}>日本IBMに第二新卒で入れるか</Link></li>
          <li><Link href="/company/nttdata/" className={link}>NTTデータの年収</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link></li>
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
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
