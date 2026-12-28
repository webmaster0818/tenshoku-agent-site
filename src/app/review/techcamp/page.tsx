import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "テックキャンプの評判は？厚労省に公開された修了者数・就職者数と料金・返金保証の条件で確認【2026年12月】",
  description:
    "テックキャンプ エンジニアの評判を、厚生労働省の教育訓練講座検索システムに公開された入講者数・修了者数・就職者数と、公式サイトの料金・返金保証の条件で確認しました。給付金を使った場合の負担額も段階別に計算しています。",
  alternates: { canonical: "/review/techcamp/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "テックキャンプの評判は？厚労省の修了者数・就職者数で確認【2026年12月】",
    description: "厚生労働省に公開された講座の実績と、公式サイトの料金・返金保証の条件にもとづく注意点をまとめています。",
  },
};

const CHECKED = "2026年12月4日";

// 厚生労働省 教育訓練講座検索システム「テックキャンプ　エンジニア」（実施者 株式会社　ｄｉｖ）過去の実績（教育訓練施設からの報告値）
type Row = { y: string; enter: number; done: number; job: number; zai: number; rate: number };
const SHORT: Row[] = [
  { y: "令和5年度", enter: 295, done: 248, job: 179, zai: 0, rate: 60.7 },
  { y: "令和6年度", enter: 151, done: 122, job: 80, zai: 0, rate: 53.0 },
  { y: "令和7年度", enter: 93, done: 74, job: 47, zai: 0, rate: 50.5 },
];
const NIGHT: Row[] = [
  { y: "令和5年度", enter: 214, done: 162, job: 0, zai: 102, rate: 47.7 },
  { y: "令和6年度", enter: 167, done: 106, job: 0, zai: 104, rate: 62.3 },
  { y: "令和7年度", enter: 78, done: 51, job: 0, zai: 46, rate: 59.0 },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

// 同 講座修了後の賃金の状況（令和7年度・回答者の人数）
const WAGE = [
  { k: "短期集中スタイル", up: 2 + 3 + 5, same: 6, down: 4 + 3 + 2 },
  { k: "夜間・休日スタイル", up: 1 + 4 + 2, same: 11, down: 1 + 3 + 0 },
];

// 専門実践教育訓練給付金（ハローワーク）の段階別 支給額＝min(受講料×率, 年間上限)
const PLANS = [
  { k: "短期集中スタイル（10週間）", fee: 657800 },
  { k: "夜間・休日スタイル（約6か月）", fee: 877800 },
];
const STEPS = [
  { k: "受講修了（50%・年間上限40万円）", r: 0.5, cap: 400000 },
  { k: "資格取得等＋1年以内に就職（70%・上限56万円）", r: 0.7, cap: 560000 },
  { k: "さらに賃金が5%以上上昇（80%・上限64万円）", r: 0.8, cap: 640000 },
];
const pay = (fee: number, r: number, cap: number) => fee - Math.min(Math.round(fee * r), cap);

const faqData = [
  {
    q: "テックキャンプの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる数値として、厚生労働省の教育訓練講座検索システムでは、短期集中スタイルの令和7年度の入講者93名のうち修了者74名・就職者47名、夜間・休日スタイルの入講者78名のうち修了者51名・在職者46名と公開されています（教育訓練施設からの報告値）。公式サイトの「転職成功率98%」とは分母が異なるため、両方の定義を確かめて判断することをおすすめします。",
  },
  {
    q: "テックキャンプの料金はいくらですか？",
    a: "テックキャンプ エンジニアの受講料は、短期集中スタイル（オンライン）が657,800円（税込）、夜間・休日スタイル（オンライン）が877,800円（税込）です。クレジットカードは一括払いのみで、口座振替による分割払いも案内されています。学習期間を延長する場合は別途料金がかかり、延長料金は返金保証の対象外です。",
  },
  {
    q: "給付金を使うと実質いくらになりますか？",
    a: "両プランとも厚生労働大臣指定の専門実践教育訓練（指定期間は令和9年9月30日まで）です。給付率は条件により50%・70%・80%と段階があり、公式サイトの「実質131,560円」「実質237,800円」は最大の80%を受け取った場合の金額です。修了のみ（50%）の場合の負担額は、当サイト計算で短期集中スタイル328,900円、夜間・休日スタイル477,800円です。受給には雇用保険の加入期間が原則3年以上（初めての方は2年以上）などの条件があります。",
  },
  {
    q: "転職できなかった場合は返金されますか？",
    a: "個別規約では、就職支援ありを選んだ方が選考の結果1社も内定を得られなかった場合に受講料を返金するとしています。ただし、期間内に学習を修了し、キャリアサポート開始日から182日間が経過した方が対象です。最終課題の未完了、5日以上連絡が取れない、企業の選考の無断キャンセルなどは対象外と定められています。対象地域は東京都・愛知県・大阪府・福岡県です（よくある質問）。",
  },
  {
    q: "途中でやめたら返金されますか？",
    a: "受講開始日から14日以内に退会を申し出た場合は、事務手数料相当55,000円（税込）を除いた額が返金されます。14日を過ぎて学習をやめた場合は、この返金保証の対象外です。",
  },
  {
    q: "20代は無料で受講できると聞きましたが本当ですか？",
    a: "公式サイトに、原則20代・就業経験あり・学生ではないことなどを条件とする受講料無料の転職プログラムが掲載されています。期間は学習1か月（転職支援は最大3か月）で、選考制・人数限定です。紹介先の企業から受け取る採用紹介料で運営しているとし、転職できなかった場合や途中でやめた場合も違約金はないと記載されています。有料のテックキャンプ エンジニアとは別の内容です。",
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
  { label: "テックキャンプ エンジニア 公式サイト（料金・学習スタイル・給付金・返金保証の表示）", url: "https://tech-camp.in/expert" },
  { label: "テックキャンプ エンジニア よくある質問", url: "https://tech-camp.in/expert/faq" },
  { label: "テックキャンプ 個別規約（2026年10月1日改定）", url: "https://tech-camp.in/expert/plan/individual" },
  { label: "テックキャンプ 返金保証に関する個別規程", url: "https://tech-camp.in/expert/plan/term/refund" },
  { label: "テックキャンプ 特定商取引法に基づく表記", url: "https://tech-camp.in/tokusho/expert" },
  { label: "テックキャンプ エンジニア 20代限定の受講料無料プログラム", url: "https://tech-camp.in/lps/expert/20career" },
  { label: "テックキャンプ ポータルサイト", url: "https://tech-camp.in/" },
  { label: "株式会社div 会社概要", url: "https://di-v.co.jp/company" },
  { label: "株式会社div お知らせ「テックキャンプ エンジニア」への名称変更（2026年10月1日）", url: "https://di-v.co.jp/press/20261001" },
  { label: "厚生労働省 教育訓練給付制度 講座検索システム（「テックキャンプ」で検索・指定番号1310271-2120021-0／1310271-2120041-6）", url: "https://www.kyufu.mhlw.go.jp/kensaku/" },
  { label: "ハローワークインターネットサービス 教育訓練給付制度", url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

function ResultTable({ rows, label }: { rows: Row[]; label: string }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            <th className="p-3 text-left rounded-tl-lg">年度</th>
            <th className="p-3 text-right">入講者</th>
            <th className="p-3 text-right">修了者</th>
            <th className="p-3 text-right">修了率（当サイト計算）</th>
            <th className="p-3 text-right">{label}</th>
            <th className="p-3 text-right rounded-tr-lg">就職・在職者率</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((x) => (
            <tr key={x.y} className={`border-b border-gray-100 ${x.y === "令和7年度" ? "bg-teal/5 font-bold text-navy" : ""}`}>
              <td className="p-3">{x.y}</td>
              <td className="p-3 text-right">{x.enter}名</td>
              <td className="p-3 text-right">{x.done}名</td>
              <td className="p-3 text-right">{pct(x.done, x.enter)}</td>
              <td className="p-3 text-right">{x.job + x.zai}名</td>
              <td className="p-3 text-right">{x.rate.toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "テックキャンプの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            テックキャンプの評判は？厚労省に公開された修了者数・就職者数と料金・返金保証の条件で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: pct(74, 93), l: "短期集中スタイルの修了率（令和7年度・当サイト計算）" },
              { v: "50.5%", l: "短期集中スタイルの就職・在職者率（令和7年度・入講者に対する割合）" },
              { v: "657,800円", l: "短期集中スタイルの受講料（税込）" },
              { v: "55,000円", l: "14日以内の退会でも返金されない事務手数料相当（税込）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            テックキャンプ エンジニアは、株式会社divが運営する未経験者向けのITエンジニア養成スクールです（2026年10月1日に「テックキャンプ」から名称変更）。
            厚生労働省の教育訓練講座検索システムでは、<strong>短期集中スタイルの令和7年度の入講者93名のうち修了者74名・就職者47名（就職・在職者率50.5%）</strong>と公開されています。
            公式サイトの「転職成功率98%」は、学習を全て終え、所定の転職活動をした方だけを分母にした割合で、厚生労働省の数値とは定義が異なります。
            受講料は65万〜88万円台で、給付金の受給額は就職や賃金上昇の有無によって変わるため、段階ごとの負担額を確かめてから申し込むことをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・株式会社div・厚生労働省のサイトで確認した内容です。当サイトでは口コミ・数値の創作は行っていません。
          </p>
        </div>

        <h2>テックキャンプ エンジニアの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社div（2012年3月22日設立・資本金1億円・東京都港区赤坂）</td></tr>
              <tr><th className={th}>サービス名</th><td className={td}>テックキャンプ エンジニア。2026年10月1日に「テックキャンプ」から名称変更し、「テックキャンプ」は同社のAI・IT教育サービスの総称になりました。カリキュラム・サポート体制・URLは変わらないと発表されています</td></tr>
              <tr><th className={th}>学習スタイル</th><td className={td}>短期集中スタイル：10週間（70日）・週42時間を推奨／夜間・休日スタイル：約6か月（182日）・週17.5時間を推奨。いずれもオンライン</td></tr>
              <tr><th className={th}>受講料（税込）</th><td className={td}>短期集中スタイル 657,800円／夜間・休日スタイル 877,800円</td></tr>
              <tr><th className={th}>支払方法</th><td className={td}>銀行一括振込・クレジットカード（一括のみ）・口座振替による分割</td></tr>
              <tr><th className={th}>給付金</th><td className={td}>専門実践教育訓練の指定講座（指定期間 令和6年10月1日〜令和9年9月30日）。目標は「第四次産業革命スキル習得講座（IT分野・ITSSレベル3以上）」</td></tr>
              <tr><th className={th}>学習サポート</th><td className={td}>講師への質問は毎日14:00〜22:00（土日含む）で回数制限なし。専属トレーナーとの面談。ソフトウェア開発会社DIVXの開発プロジェクトに最大1か月参加できる制度あり</td></tr>
              <tr><th className={th}>返金保証</th><td className={td}>14日以内の退会（事務手数料相当55,000円を除き返金）／内定が1社も出なかった場合（条件あり・対象地域は東京都・愛知県・大阪府・福岡県）</td></tr>
              <tr><th className={th}>修了後</th><td className={td}>追加カリキュラムを1年間無償で提供。教材は学習期間終了日から365日間閲覧のみ可能（個別規約）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：テックキャンプ エンジニア公式サイト・よくある質問・個別規約・特定商取引法に基づく表記、株式会社div 会社概要・お知らせ、厚生労働省 教育訓練講座検索システム。
        </p>

        <h2>厚生労働省に公開された入講者数・修了者数・就職者数</h2>
        <p>
          専門実践教育訓練の指定講座は、入講者数・修了者数・就職者数などの実績が厚生労働省の教育訓練講座検索システムに掲載されます。テックキャンプ エンジニア（実施者 株式会社ｄｉｖ）の2講座の掲載内容は次のとおりです。
        </p>
        <h3 className="font-bold text-navy mb-2">短期集中スタイル（指定番号 1310271-2120021-0）</h3>
        <ResultTable rows={SHORT} label="就職者" />
        <h3 className="font-bold text-navy mb-2">夜間・休日スタイル（指定番号 1310271-2120041-6）</h3>
        <ResultTable rows={NIGHT} label="在職者" />
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 教育訓練講座検索システム「過去の実績」の掲載値です（教育訓練施設から報告された内容）。就職・在職者率は「（就職者数＋在職者数）÷入講者数」で、当サイトで再計算して掲載値と一致することを確認しました。修了率は「修了者÷入講者」で当サイトが計算した値です。夜間・休日スタイルは働きながら受講する方が中心のため、就職者ではなく在職者として計上されています。
        </p>
        <p className="mb-4">
          短期集中スタイルの修了率は令和5年度{pct(248, 295)}・令和6年度{pct(122, 151)}・令和7年度{pct(74, 93)}で、入講した方の約8割が修了しています。
          就職・在職者率は60.7%から50.5%へ下がっており、入講した方のおよそ半数が就職者として計上されています。入講者数も令和5年度の295名から令和7年度は93名に減っています。
          夜間・休日スタイルの修了率は{pct(51, 78)}（令和7年度）で、短期集中スタイルより低い水準です。
        </p>
        <p className="mb-10">
          公式サイトのよくある質問では「転職成功率98%」と案内しています。この分母は「転職を希望している」「学習を全て終了した」「サービス内容に沿って学習と転職活動をした」の条件を全て満たした方で、集計期間は2016年9月1日〜2023年6月30日です。
          厚生労働省の数値は入講者全体が分母で、年度も異なるため、両者を単純に比べることはできません。途中でやめる可能性も含めて判断したい方は、入講者を分母にした厚生労働省の数値も確認することをおすすめします。
        </p>

        <h2>給付金を使った場合の負担額（段階別）</h2>
        <p>
          専門実践教育訓練給付金は、受講修了で受講料の50%、資格取得等をして修了後1年以内に就職すると70%、さらに受講前より賃金が5%以上上がると80%と、条件に応じて段階的に支給されます（ハローワークの案内）。公式サイトの「実質131,560円」「実質237,800円」は80%を受け取った場合の金額です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">給付の段階</th>
                {PLANS.map((p, i) => (
                  <th key={p.k} className={`p-3 text-right ${i === PLANS.length - 1 ? "rounded-tr-lg" : ""}`}>{p.k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">給付金なし</td>
                {PLANS.map((p) => <td key={p.k} className="p-3 text-right">{yen(p.fee)}</td>)}
              </tr>
              {STEPS.map((s) => (
                <tr key={s.k} className="border-b border-gray-100">
                  <td className="p-3">{s.k}</td>
                  {PLANS.map((p) => <td key={p.k} className="p-3 text-right">{yen(pay(p.fee, s.r, s.cap))}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※当サイト計算。「受講料−min（受講料×給付率, 年間上限額）」で算出しています。受給には、受講開始日に雇用保険の加入期間が3年以上（初めて受給する方は2年以上）あることや、受講開始の2週間前までにハローワークで訓練前キャリアコンサルティングと受給資格確認の手続きを行うことなどの条件があります。受給の可否は必ずハローワークでご確認ください。
        </p>
        <p className="mb-4">
          修了しただけで就職しなかった場合の負担額は、短期集中スタイルで{yen(pay(657800, 0.5, 400000))}、夜間・休日スタイルでは50%が年間上限40万円を超えるため{yen(pay(877800, 0.5, 400000))}です。
          80%の給付を受けるには修了後の賃金が受講前より5%以上上がる必要があります。教育訓練講座検索システムの令和7年度の回答では、修了後に賃金が増えた方は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">講座（令和7年度）</th>
                <th className="p-3 text-right">増加した</th>
                <th className="p-3 text-right">変わらない</th>
                <th className="p-3 text-right rounded-tr-lg">減少した</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((w) => {
                const n = w.up + w.same + w.down;
                return (
                  <tr key={w.k} className="border-b border-gray-100">
                    <td className="p-3">{w.k}（回答{n}名）</td>
                    <td className="p-3 text-right">{w.up}名（{pct(w.up, n)}）</td>
                    <td className="p-3 text-right">{w.same}名（{pct(w.same, n)}）</td>
                    <td className="p-3 text-right">{w.down}名（{pct(w.down, n)}）</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※厚生労働省 教育訓練講座検索システム「講座修了後の賃金の状況」の人数を、増加（3割以上・1割以上3割未満・1割未満の合計）、変わらない、減少（同）に分けて当サイトが集計しました。回答者は修了者の一部で人数が少ないため、目安としてご覧ください。「1割未満増加」には5%未満の上昇も含まれるため、80%給付の対象者数とは一致しません。
        </p>

        <h2>返金保証の条件</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "14日間返金保証", d: "受講開始日から14日以内に所定の退会申請フォームで申し出た場合、支払った受講料から事務手数料相当55,000円（税込）を除いた額が返金されます。14日を過ぎて学習をやめた場合は対象外です。一度この保証を使った方は、再受講時に同じ保証を使えません。" },
            { t: "転職できなかった場合の返金保証", d: "就職支援ありを選んだ方が、選考の結果1社も内定を得られなかった場合に受講料を返金するとしています。ただし、期間内に学習を修了し、キャリアサポート開始日（受講期間終了日の翌日）から182日間が経過した方が対象です。振込手数料・分割手数料は利用者の負担です。" },
            { t: "返金保証の対象外になる主な場合", d: "返金保証に関する個別規程では、指定期日までに最終課題が完了しない、指定の提出物を期日までに出さない、学習期間・キャリアサポート期間中に5日以上連絡が取れない、企業の選考を無断でキャンセルする、選んだコースの職種で就職する意思がないと判断される、などの場合を対象外としています。" },
            { t: "対象地域と期間延長", d: "よくある質問では、転職返金保証の対象地域を東京都・愛知県・大阪府・福岡県としています。学習が期間内に終わらない場合は有料で延長でき（135期以降は受講期間終了日の翌日から168日まで）、延長料金は返金保証の対象外です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>20代向けの受講料無料プログラム</h2>
        <p className="mb-10">
          公式サイトには、テックキャンプ エンジニアの20代向け転職プログラムとして、受講料無料のコースが掲載されています。対象は、原則20代であること、企業での就業経験があること、東京都・大阪府・愛知県・福岡県のIT関連業界・職種への転職を希望すること、1か月（合計40時間程度）の学習時間を確保できること、学生ではないことの全てに当てはまる方で、選考制・人数限定です。
          学習期間は1か月、転職支援は最大3か月です。受講生が紹介先の企業に入社した際に企業から受け取る「採用紹介料」で運営しているとし、転職できなかった場合や途中でやめた場合も違約金はないと記載されています。
          有料プランの給付金や返金保証とは仕組みが異なるため、対象条件に当てはまる方は個別相談会で両方の違いを確かめることをおすすめします。
        </p>

        <h2>テックキャンプが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>未経験からITエンジニアへの転職を目指し、10週間〜6か月の学習時間を確保できる方</li>
              <li>雇用保険の加入期間が2〜3年以上あり、専門実践教育訓練給付金を使える方</li>
              <li>東京都・愛知県・大阪府・福岡県で転職先を探す方（転職返金保証の対象地域）</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>受講料をかけずに未経験可の求人を探したい方 →<Link href="/type/inexperienced/" className="text-teal underline">未経験向けの転職エージェント</Link>・<Link href="/review/rework/" className="text-teal underline">Re:WORK</Link></li>
              <li>すでに実務経験がある方 →<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>・<Link href="/review/kikkake-agent/" className="text-teal underline">キッカケエージェント</Link>・<Link href="/type/it-engineer/" className="text-teal underline">ITエンジニア向けの転職エージェント</Link></li>
              <li>IT特化のエージェントで未経験から相談したい方 →<Link href="/review/unison-career/" className="text-teal underline">ユニゾンキャリア</Link></li>
            </ul>
          </div>
        </div>

        <h2>テックキャンプ よくある質問</h2>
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
          テックキャンプ エンジニアは、株式会社divが運営する未経験者向けのITエンジニア養成スクールで、専門実践教育訓練の指定講座です。厚生労働省に公開された令和7年度の実績は、短期集中スタイルで入講者93名・修了者74名・就職者47名でした。
          公式サイトの転職成功率98%とは分母が異なること、給付金の80%は就職と賃金上昇が条件であること、返金保証には修了や連絡などの条件があることを踏まえ、無料カウンセリングで条件を書面で確認してから申し込むことをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/mensetsu-tsuyomi-yowami/" className="text-teal font-bold hover:underline">面接の強み・弱みの答え方</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className="text-teal font-bold hover:underline">IT営業の転職エージェント</Link></li>
          <li><Link href="/type/inexperienced/" className="text-teal font-bold hover:underline">未経験向け転職エージェントの比較</Link></li>
          <li><Link href="/review/dpro/" className="text-teal font-bold hover:underline">ディープロ（DPro）の修了者数・就職者数（厚労省の公表データ）</Link></li>
          <li><Link href="/review/rework/" className="text-teal font-bold hover:underline">Re:WORK（リワーク）エージェントの評判</Link></li>
          <li><Link href="/review/tsuginoshigoto/" className="text-teal font-bold hover:underline">ツギノシゴト（未経験・初学者向けエンジニア転職支援）の評判</Link></li>
          <li><Link href="/type/it-engineer/" className="text-teal font-bold hover:underline">ITエンジニアにおすすめの転職エージェント</Link></li>
          <li><Link href="/review/levtech/" className="text-teal font-bold hover:underline">レバテックキャリアの評判</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className="text-teal font-bold hover:underline">フリーランスエンジニアはやめとけと言われる理由</Link></li>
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
