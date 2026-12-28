import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/minkyoku/" },
  title: "民間医局はどんな医師転職サービス？厚労省の就職者数5,956人と6か月以内の離職率を確認【2026年12月】",
  description:
    "医師向けの転職・アルバイト紹介サービス「民間医局」を、厚生労働省の人材サービス総合サイトの就職者数・離職者数・手数料実績率で確認しました。無期雇用の就職者のうち6か月以内の離職は4.7%でした。運営会社・許可番号・全国16拠点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "民間医局の就職者数と6か月以内の離職率を厚労省の公表データで確認",
    description: "株式会社メディカル・プリンシプル社が運営する医師向け紹介サービスを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月29日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");
const rate = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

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

// 厚生労働省 人材サービス総合サイト（許可番号 13-ユ-040295・令和8年12月1日現在の掲載）
// hired＝4か月以上の有期および無期・perm＝うち無期・short＝4か月未満の有期（人日）・quit＝無期雇用のうち就職後6か月以内の離職者
const MHLW = [
  { y: "令和2年度", hired: 5107, perm: 528, short: 69856, quit: 32 },
  { y: "令和3年度", hired: 6024, perm: 542, short: 88121, quit: 34 },
  { y: "令和4年度", hired: 5487, perm: 606, short: 99919, quit: 28 },
  { y: "令和5年度", hired: 5724, perm: 343, short: 78895, quit: 20 },
  { y: "令和6年度", hired: 5540, perm: 309, short: 69279, quit: 14 },
  { y: "令和7年度", hired: 5956, perm: 343, short: 71190, quit: 16 },
];

const BRANCHES = "北海道・東北（仙台）・東京・北関東（さいたま）・南関東（横浜）・上信越（高崎）・名古屋・金沢・大阪・京都・神戸・中国（広島）・四国（高松）・九州（福岡）・南九州（熊本）・沖縄（那覇）";

const faq = [
  { q: "民間医局の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは、民間医局を運営する株式会社メディカル・プリンシプル社（許可番号 13-ユ-040295）の令和7年度の就職者数は5,956人、うち無期雇用は343人で、そのうち就職後6か月以内に離職した人は16人（当サイト計算で4.7%）と掲載されています。" },
  { q: "運営会社はどこですか？", a: "株式会社メディカル・プリンシプル社（1997年1月29日設立・資本金329,750千円・東京都港区新橋）です。主要株主は株式会社クリーク・アンド・リバー社と会社概要に記載されています。" },
  { q: "医師の利用料はかかりますか？", a: "かかりません。会社概要の「手数料に関する事項」に、求職者からは登録および職業紹介において手数料を一切受け取っていないと記載されています。" },
  { q: "アルバイトの紹介も受けられますか？", a: "受けられます。公式サイトでは常勤（転職）のほか、定期非常勤とスポットのアルバイト求人を検索できます。厚労省のサイトでは、4か月未満の有期雇用の就職が令和7年度に71,190人日と掲載されています。" },
  { q: "地方の転職にも対応していますか？", a: "会社概要では全国16拠点を展開しているとし、U・Iターンにも対応すると説明しています。拠点は北海道から沖縄までの各支社・オフィスです。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号 13-ユ-040295）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "民間医局 会社概要（設立・資本金・許可番号・拠点・手数料に関する事項）", url: "https://www.doctor-agent.com/company" },
  { label: "民間医局をはじめてご利用の方へ（サービスの流れ）", url: "https://www.doctor-agent.com/about" },
  { label: "民間医局 全国支社紹介", url: "https://www.doctor-agent.com/branch_office" },
  { label: "民間医局 トップページ（常勤・定期非常勤・スポットの求人検索）", url: "https://www.doctor-agent.com/" },
];

export default function Page() {
  const last = MHLW[MHLW.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "民間医局" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">民間医局はどんな医師転職サービス？厚労省の就職者数と6か月以内の離職率を確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(last.hired)}人`, l: "就職者数（令和7年度・4か月以上の有期と無期）" },
              { v: `${n(last.perm)}人`, l: "うち無期雇用の就職者" },
              { v: rate(last.quit, last.perm), l: "無期雇用のうち6か月以内の離職（当サイト計算）" },
              { v: "20.8%", l: "手数料実績率（医師・令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">民間医局は、株式会社メディカル・プリンシプル社（クリーク・アンド・リバー社グループ）が運営する<strong>医師専門の転職・アルバイト紹介サービス</strong>です。厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数は<strong>{n(last.hired)}人</strong>で、そのうち<strong>無期雇用は{n(last.perm)}人（{rate(last.perm, last.hired)}）</strong>でした。無期雇用で就職した人のうち、<strong>6か月以内に離職したのは{last.quit}人（{rate(last.quit, last.perm)}）</strong>です。就職者の大半は、4か月以上の有期雇用（定期非常勤など）と考えられます。</p>
          <p className="text-xs text-text-muted mt-3">厚生労働省の人材サービス総合サイト（令和8年12月1日現在の掲載）と民間医局の公式サイトを{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>民間医局の基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社メディカル・プリンシプル社（1997年1月29日設立・資本金329,750千円）"],
            ["本社", "東京都港区新橋4-1-1 新虎通りCORE"],
            ["主要株主", "株式会社クリーク・アンド・リバー社"],
            ["有料職業紹介事業の許可", "厚生労働大臣許可 13-ユ-040295（平成9年5月1日許可・取扱職種は専門的・技術的職業）"],
            ["認定", "医療分野（医師）の適正有料職業紹介事業者 認定番号01017(2)（厚労省のサイトの備考欄）"],
            ["拠点", `全国16拠点：${BRANCHES}`],
            ["紹介の種類", "常勤（転職）・定期非常勤・スポットのアルバイト"],
            ["医師の利用料", "無料（会社概要の「手数料に関する事項」）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※民間医局 会社概要・全国支社紹介、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。</p>

        <h2>厚労省に掲載された就職者数と6か月以内の離職者数</h2>
        <p className="mb-4">人材サービス総合サイトの「職業紹介事業の運営（法第32条の16 第3項に関する事項）」の欄に掲載された数字です。離職者数は、無期雇用で就職した人のうち就職後6か月以内に離職した人数です。</p>
        <Table
          head={["情報登録年度", "就職者（4か月以上の有期・無期）", "うち無期", "無期の割合", "6か月以内の離職者", "離職の割合", "4か月未満の有期（人日）"]}
          align="lrrrrrr"
          rows={MHLW.map((r) => [r.y, `${n(r.hired)}人`, `${n(r.perm)}人`, rate(r.perm, r.hired), `${r.quit}人`, rate(r.quit, r.perm), n(r.short)])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-040295、事業所名称：東京支社、令和8年12月1日現在の掲載）。いずれの年度も「離職が判明せず」は0人。割合は当サイトで計算しました。</p>
        <p className="mb-4">
          無期雇用の就職者のうち6か月以内に離職した割合は、令和2〜3年度の6%台から、令和6〜7年度は4%台に下がっています。一方で、無期雇用の就職者数は令和4年度の606人から令和5年度以降は300人台に減り、就職者全体に占める無期雇用の割合は約6%です。
        </p>
        <p className="mb-10">
          4か月未満の有期雇用は人日（のべ勤務日数）で集計されており、令和7年度は71,190人日でした。スポットのアルバイト（健診・当直など）の紹介がこの区分に当たると考えられます。常勤への転職を検討している場合は、無期雇用の人数と離職の割合が参考になります。
        </p>

        <h2>手数料実績率</h2>
        <p className="mb-4">
          人材サービス総合サイトには、取扱職種「医師」の令和7年度の手数料実績率が<strong>20.8%</strong>と掲載されています。手数料は採用した医療機関が支払うもので、医師が負担するものではありません。会社概要では、医療機関との間で取り決めがない場合の手数料の上限を、当該求職者の年間賃金の100%としています。
        </p>
        <p className="mb-10">他の医療系の紹介サービスと比べる場合は、<Link href="/review/doctor-net/" className={link}>ドクターネットエージェント</Link>（放射線科）の解説もあわせてご覧ください。</p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>会員登録が前提</strong>：公式サイトでは、会員登録後にマイページで勤務形態ごとの希望条件を登録すると、担当エージェントから連絡があると説明しています。Zoomでのオンライン面談にも対応しています。</li>
          <li><strong>見学・面接にエージェントが同行</strong>：医療機関の見学や院長・診療科長との面接にはエージェントが同行し、勤務条件の交渉も行うとしています。</li>
          <li><strong>数字は事業所単位の掲載</strong>：厚労省のサイトの数字は許可番号13-ユ-040295の掲載分で、事業所名称は東京支社と表示されています。拠点別の内訳は公表されていません。</li>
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
          <li><Link href="/knowledge/ishi-yametai/" className={link}>医者を辞めたいときの選択肢</Link></li>
          <li><Link href="/review/doctor-net/" className={link}>ドクターネットエージェントの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
