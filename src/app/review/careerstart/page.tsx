import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/careerstart/" },
  title: "キャリアスタートはどんな転職エージェント？厚労省の就職者数2,905人と公式の定着率を比較【2026年12月】",
  description:
    "20代・第二新卒向けの転職エージェント「キャリアスタート」を、厚生労働省に登録された就職者数と6か月以内の離職者数で確認しました。公式サイトの定着率・内定率・年収アップ率の集計期間、運営会社の拠点と許可番号もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キャリアスタートはどんな転職エージェント？厚労省の就職者数と公式の定着率を比較",
    description: "厚生労働省の登録情報で就職者数と早期離職の割合を年度ごとに確認し、公式の実績値の集計期間を整理しています。",
  },
};

const CHECKED = "2026年12月27日";
const link = "text-teal font-bold hover:underline";
const n = (x: number) => x.toLocaleString("ja-JP");

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 厚生労働省 人材サービス総合サイト キャリアスタート株式会社（13-ユ-305582）令和8年12月1日現在
const MHLW: [string, number, number, number][] = [
  ["令和2年度", 553, 553, 92],
  ["令和3年度", 1439, 1439, 101],
  ["令和4年度", 1435, 1435, 102],
  ["令和5年度", 1641, 1641, 115],
  ["令和6年度", 2028, 2028, 137],
  ["令和7年度", 2905, 2905, 341],
];
const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-305582%2C1+++++";

const faq = [
  { q: "キャリアスタートの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。厚生労働省の登録情報では、運営会社の就職者数は令和7年度に2,905人で、令和3年度の1,439人から約2倍に増えています。無期雇用で就職した人のうち6か月以内に離職した人の割合は、令和3〜6年度が6.8〜7.1%、令和7年度が11.7%でした。" },
  { q: "公式サイトの「定着率92%」は厚労省のデータと一致しますか？", a: "定義が異なるため単純には比べられません。公式サイトの求職者向けページは定着率92%以上としていますが、集計期間と定着の基準は記載されていません。厚生労働省の登録値から当サイトが「1−6か月以内の離職者の割合」を計算すると、令和6年度は93.2%、令和7年度は88.3%です。" },
  { q: "運営会社はどこですか？", a: "キャリアスタート株式会社（2012年4月11日設立・東京都港区新橋）です。有料職業紹介事業の許可番号は13-ユ-305582、労働者派遣事業の許可番号は派13-318095で、東京・大阪・福岡に拠点があります。" },
  { q: "新卒でも利用できますか？", a: "公式サイトには第二新卒・既卒事業とは別に新卒事業のページがあり、就職活動中の学生向けの支援も行っています。厚生労働省の就職者数は会社全体の職業紹介の数値のため、新卒向けの紹介も含まれると考えられます。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "キャリアスタート 公式サイト", url: "https://careerstart.co.jp/" },
  { label: "キャリアスタート 第二新卒・既卒事業（登録者数・定着率・内定率・年収アップ率）", url: "https://careerstart.co.jp/service/already-graduated" },
  { label: "キャリアスタート 採用企業向けページ（定着率・内定承諾率・受賞実績）", url: "https://careerstart.co.jp/tob/already-graduated" },
  { label: "キャリアスタート株式会社 会社概要", url: "https://careerstart.co.jp/company" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業詳細（キャリアスタート株式会社・13-ユ-305582）", url: MHLW_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "キャリアスタート" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">キャリアスタートはどんな転職エージェント？厚労省の就職者数と公式の定着率を比較</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2,905人", l: "令和7年度の就職者数（厚労省）" },
              { v: "約2.0倍", l: "令和3年度からの就職者数の伸び" },
              { v: "11.7%", l: "6か月以内の離職者の割合（令和7年度）" },
              { v: "3拠点", l: "東京・大阪・福岡" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">キャリアスタートは、キャリアスタート株式会社が運営する<strong>20代・第二新卒・既卒向けの転職エージェント</strong>です。厚生労働省の登録情報では、就職者数は<strong>令和7年度に2,905人</strong>と令和3年度の約2倍に増えました。6か月以内の離職者の割合は令和3〜6年度が7%前後で、<strong>令和7年度は11.7%に上がっています</strong>。公式サイトの定着率・内定率などの実績値は、多くが2020〜2023年の期間の数値です。</p>
          <p className="text-xs text-text-muted mt-3">厚生労働省「人材サービス総合サイト」の登録内容と公式サイトの記載を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>キャリアスタートの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "キャリアスタート株式会社（2012年4月11日設立・資本金700万円）"],
            ["有料職業紹介事業の許可", "13-ユ-305582（平成24年9月1日受理）"],
            ["労働者派遣事業の許可", "派13-318095"],
            ["従業員数", "130名"],
            ["拠点", "東京（港区新橋）・大阪（中央区安土町）・福岡（中央区天神）"],
            ["事業", "第二新卒・既卒事業、新卒事業"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※キャリアスタート株式会社 会社概要、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。</p>

        <h2>厚生労働省の登録情報で見る就職者数と早期離職</h2>
        <p className="mb-4">
          有料職業紹介事業者は、就職者数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省の人材サービス総合サイトに毎年登録しています。キャリアスタート株式会社（許可番号13-ユ-305582）の登録内容は次のとおりです。
        </p>
        <Table
          head={["情報登録年度", "就職者数", "うち無期雇用", "6か月以内の離職者", "離職者の割合（当サイト算出）"]}
          align="lrrrr"
          rows={MHLW.map(([y, a, b, d]) => [y, `${n(a)}人`, `${n(b)}人`, `${d}人`, `${((d / b) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省「人材サービス総合サイト」職業紹介事業詳細（令和8年12月1日現在の掲載情報を{CHECKED}に確認）。就職者数は4か月以上の有期・無期雇用の合計で、4か月未満の有期雇用と「離職が判明せず」は各年度0人です。離職者の割合は「6か月以内の離職者÷うち無期雇用」で当サイトが算出しました。</p>
        <p className="mb-10">
          就職者はすべて無期雇用で、令和5年度1,641人、令和6年度2,028人、令和7年度2,905人と毎年増えています。6か月以内の離職者の割合は令和3年度から令和6年度まで6.8〜7.1%で安定していましたが、令和7年度は341人（11.7%）と大きく上がりました。
          就職者数が1年で877人増えた時期と重なっており、紹介の件数が増えた影響が考えられますが、理由は公表されていません。許可番号は会社全体で1つのため、新卒事業の紹介も含まれると考えられます。
        </p>

        <h2>公式サイトの実績値と集計期間</h2>
        <Table
          head={["公式の表記", "数値", "集計期間・条件（公式の注記）"]}
          align="lrl"
          rows={[
            ["登録者数", "68,165人", "「2022年度3月までの実績」（公式の表記どおり）"],
            ["入社後の定着率（求職者向けページ）", "92%以上", "記載なし"],
            ["内定率", "86%", "記載なし"],
            ["年収が上がった人の割合", "83%", "2020年4月〜2022年3月に、前職年収300万円以下から理論年収300万円以上で転職した人の割合"],
            ["入社後の定着率（採用企業向けページ）", "95%", "2023年1〜6月"],
            ["内定承諾率（採用企業向けページ）", "95%", "2023年1〜6月"],
            ["リクナビNEXT提携エージェントの決定人数ランキング", "上半期2位・下半期3位", "2022年度"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※キャリアスタート公式サイトの第二新卒・既卒事業ページと採用企業向けページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          公式サイトの実績値は2020年〜2023年の期間のものが中心で、2024年以降の値は掲載されていません。定着率は求職者向けページで92%以上、採用企業向けページで95%（2023年1〜6月）と2つの数値があり、定着の基準（入社後何か月か）はいずれも書かれていません。
          より新しい年度の状況を知りたい場合は、上の厚生労働省の登録値（令和7年度まで）が参考になります。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>最新年度の早期離職</strong>：令和7年度は6か月以内の離職者の割合が11.7%と前年度から上がっています。紹介された求人の仕事内容や配属先は、面接の段階で具体的に確認してください。</li>
          <li><strong>年収アップ率の条件</strong>：「83%」は前職年収300万円以下の人が対象の数値です。すでに年収300万円を超えている場合は当てはまりません。</li>
          <li><strong>同じ20代向けのサービスと比べる</strong>：<Link href="/review/20tensyoku/" className={link}>20代の転職相談所</Link>や<Link href="/review/dym-shushoku/" className={link}>DYM就職（現ミーツカンパニー）</Link>も、厚生労働省の登録情報を同じ形で掲載しています。</li>
        </ul>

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
          <li><Link href="/review/20tensyoku/" className={link}>20代の転職相談所はどんな転職エージェント？</Link></li>
          <li><Link href="/review/dym-shushoku/" className={link}>DYM就職（現ミーツカンパニー）の評判</Link></li>
          <li><Link href="/review/uzuz/" className={link}>UZUZ（ウズウズ）の評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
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
