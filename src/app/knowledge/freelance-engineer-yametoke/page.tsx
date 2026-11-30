import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/freelance-engineer-yametoke/" },
  title: "フリーランスエンジニアはやめとけと言われる理由｜収入の不安定さ59.0%・取引トラブル37.7%と会社員との保険の違い【政府調査】",
  description:
    "フリーランスエンジニアはやめとけと言われる理由を、内閣官房と公正取引委員会の調査で確認しました。収入の不安定さを障壁に挙げた人は59.0%、取引先とのトラブル経験は37.7%です。保険の違いと法律上の保護も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "フリーランスエンジニアはやめとけと言われる理由【政府調査で確認】",
    description: "収入・取引トラブル・社会保険の違いを、政府の調査と公式資料で確認しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const CAS = "https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/freelance/dai1/siryou13.pdf";
const JFTC26 = "https://www.jftc.go.jp/houdou/pressrelease/2026/jun/260610_FL.html";

// 内閣官房「フリーランス実態調査結果」（令和2年5月）取引先とのトラブルの内容（トラブル経験者 n=1,220・複数回答・%）
const TROUBLE = [
  { k: "発注の時点で、報酬や業務の内容などが明示されなかった", v: 37.0 },
  { k: "報酬の支払が遅れた・期日に支払われなかった", v: 28.8 },
  { k: "報酬の未払いや一方的な減額があった", v: 26.3 },
  { k: "仕様や作業期間・納品日を一方的に変更された", v: 24.4 },
  { k: "業務内容・範囲について揉めた", v: 23.5 },
  { k: "不利な条件での取引を求められた", v: 22.8 },
];

const KOKUNEN = 17920; // 国民年金保険料 月額（令和8年度）
const kokunenYear = KOKUNEN * 12;

const faq = [
  {
    q: "フリーランスエンジニアはやめとけと言われるのはなぜですか？",
    a: "内閣官房「フリーランス実態調査」（令和2年）では、フリーランスとして働く上での障壁として「収入が少ない・安定しない」を挙げた人が59.0%で最も多くなっています。事業者から仕事を受けるフリーランスの37.7%は取引先とのトラブルを経験しており、収入と取引の不安定さが主な理由と考えられます。",
  },
  {
    q: "フリーランスになると社会保険はどう変わりますか？",
    a: `会社員の厚生年金と健康保険は、保険料を事業主と本人が半分ずつ負担します。フリーランスは国民年金と国民健康保険に加入し、保険料は全額自己負担です。国民年金保険料は令和8年度で月額${KOKUNEN.toLocaleString()}円（年${kokunenYear.toLocaleString()}円、当サイト計算）です。`,
  },
  {
    q: "フリーランスを守る法律はありますか？",
    a: "フリーランス・事業者間取引適正化等法（令和5年法律第25号）が令和6年11月から施行されています。発注者は取引条件を書面やメールで明示し、報酬は給付を受け取った日から60日以内のできる限り短い期間内に支払う必要があります。公正取引委員会は令和7年度に10件の勧告と1,542件の指導を行っています。",
  },
  {
    q: "フリーランスでも労災保険に入れますか？",
    a: "令和6年11月1日から、事業者から業務委託を受けるフリーランスは労災保険の特別加入の対象になりました。特別加入団体を通じて申し込みます。消費者からの仕事だけを受けている人は対象外です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "内閣官房 日本経済再生総合事務局「フリーランス実態調査結果」（令和2年5月）", url: CAS },
  { label: "公正取引委員会・厚生労働省「フリーランス取引の状況についての実態調査（法施行前の状況調査）」（令和6年10月）", url: "https://www.jftc.go.jp/file/2024flsurvey.pdf" },
  { label: "公正取引委員会「令和7年度におけるフリーランス・事業者間取引適正化等法の執行状況」（令和8年6月10日）", url: JFTC26 },
  { label: "公正取引委員会「フリーランス・事業者間取引適正化等法」特設ページ", url: "https://www.jftc.go.jp/freelancelaw_2024/index.html" },
  { label: "e-Gov法令検索「特定受託事業者に係る取引の適正化等に関する法律」", url: "https://laws.e-gov.go.jp/law/505AC0000000025" },
  { label: "日本年金機構「国民年金保険料」", url: "https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html" },
  { label: "日本年金機構「厚生年金保険の保険料」", url: "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" },
  { label: "e-Gov法令検索「健康保険法」第161条", url: "https://laws.e-gov.go.jp/law/211AC0000000070" },
  { label: "厚生労働省「令和6年11月1日から「フリーランス」が労災保険の「特別加入」の対象となりました」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/rousai/kanyu_r3.4.1_00010.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "フリーランスエンジニアはやめとけと言われる理由" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            フリーランスエンジニアはやめとけと言われる理由｜収入・取引トラブル・保険の違いを政府調査で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "59.0%", l: "障壁に「収入が少ない・安定しない」を挙げたフリーランス" },
              { v: "37.7%", l: "取引先とのトラブルを経験したフリーランス" },
              { v: `${KOKUNEN.toLocaleString()}円`, l: "国民年金保険料の月額（令和8年度・全額自己負担）" },
              { v: "1,542件", l: "フリーランス法違反の指導件数（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            フリーランスエンジニアが「やめとけ」と言われる主な理由は、<strong>収入が安定しにくいこと、取引先とのトラブルが起きやすいこと、会社員より社会保険の自己負担が大きいこと</strong>の3点です。
            内閣官房の調査では、フリーランスの59.0%が収入の少なさ・不安定さを障壁に挙げ、事業者から仕事を受ける人の37.7%が取引先とのトラブルを経験しています。
            一方で、令和6年11月からはフリーランス・事業者間取引適正化等法が施行され、取引条件の明示や60日以内の報酬支払いが発注者の義務になりました。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に内閣官房・公正取引委員会・厚生労働省・日本年金機構の公表資料で確認しています。調査はエンジニア以外の職種を含むフリーランス全体の結果です。
          </p>
        </div>

        <h2>理由1：収入が少ない・安定しない（59.0%）</h2>
        <p className="mb-4">
          内閣官房「フリーランス実態調査」（令和2年・回答したフリーランス7,478人）では、フリーランスとして働く上での障壁として「収入が少ない・安定しない」が59.0%で最も多くなっています。
          会社員の給与と違い、フリーランスの収入は契約の継続や案件の単価に左右されます。案件が途切れた期間は収入がなくなり、雇用保険の失業給付も原則として受けられません。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※出典：<a href={CAS} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">内閣官房「フリーランス実態調査結果」</a>（調査期間：2020年2月10日〜3月6日・Webモニター調査）。{CHECKED}確認。
        </p>

        <h2>理由2：取引先とのトラブル（37.7%が経験）</h2>
        <p className="mb-4">
          同じ調査で、事業者から仕事を受けるフリーランス3,234人のうち1,220人（37.7%）が取引先とのトラブルを経験しています。トラブルの内容は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">トラブルの内容（複数回答）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {TROUBLE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right font-bold text-navy">{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：内閣官房「フリーランス実態調査結果」。トラブルを経験した1,220人に対する割合で、上位6項目を掲載しています。{CHECKED}確認。
        </p>
        <p className="mb-10">
          トラブルへの対応では、21.3%が「交渉せず、受け入れた」と回答しています。受け入れた理由は「取引が打ち切られたり、減らされたりする」おそれが41.2%で最も多くなっています。
          法施行前の令和6年に公正取引委員会と厚生労働省が行った調査でも、情報通信業のフリーランスの31.3%が「報酬が60日以内に支払われなかったことがある」と回答しています。
        </p>

        <h2>理由3：社会保険の自己負担が大きい</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">会社員</th>
                <th className="p-3 text-left rounded-tr-lg">フリーランス</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">年金</td>
                <td className="p-3">厚生年金（保険料率18.3%を事業主と本人で半分ずつ負担）</td>
                <td className="p-3">国民年金（月額{KOKUNEN.toLocaleString()}円・全額自己負担）</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">医療保険</td>
                <td className="p-3">健康保険（保険料を事業主と本人で2分の1ずつ負担・健康保険法161条）</td>
                <td className="p-3">国民健康保険（全額自己負担・保険料は市区町村ごとに異なる）</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">労災保険</td>
                <td className="p-3">事業主が加入（保険料は事業主負担）</td>
                <td className="p-3">特別加入団体を通じて任意で特別加入（令和6年11月から対象）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：日本年金機構「国民年金保険料」「厚生年金保険の保険料」、e-Gov法令検索「健康保険法」、厚生労働省の労災保険特別加入の案内。{CHECKED}確認。
        </p>
        <p className="mb-10">
          国民年金保険料は年間で{kokunenYear.toLocaleString()}円（当サイト計算）になり、厚生年金に比べて将来受け取る年金額も少なくなります。
          会社員からフリーランスになると、これまで会社が負担していた保険料の半分が実質的に自己負担に変わる点を、単価を決める際に考慮する必要があります。
        </p>

        <h2>フリーランスを守る法律（令和6年11月施行）</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "取引条件の明示", d: "発注者は、業務の内容・報酬の額・支払期日などを、書面やメールなどで直ちに明示する必要があります。口頭だけの明示は認められていません。" },
            { t: "報酬の60日以内の支払い", d: "報酬は、発注した物品等を受け取った日から数えて60日以内のできる限り短い期間内に支払う必要があります。" },
            { t: "禁止行為（1か月以上の業務委託）", d: "受領拒否・報酬の減額・返品・買いたたき・購入や利用の強制・不当な経済上の利益の提供要請・不当な給付内容の変更ややり直しの7つが禁止されています。" },
            { t: "契約解除の予告（6か月以上の業務委託）", d: "契約を解除する場合や更新しない場合は、30日前までに予告する必要があり、フリーランスが求めた場合は理由を開示する必要があります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          公正取引委員会によると、令和7年度には法違反の申出が604件あり、勧告10件・指導1,542件の措置が取られています。勧告10件はいずれも取引条件の明示義務違反を含んでいます。
          トラブルに備えて、契約前に取引条件がメールや契約書で示されているかを確認してください。
        </p>

        <h2>やめておいたほうがよいか判断するための確認点</h2>
        <ul className="mb-4">
          <li>案件が途切れた場合に備えて、数か月分の生活費を用意できるか</li>
          <li>国民年金・国民健康保険の保険料を含めても、会社員の手取りを上回る単価で契約できるか</li>
          <li>取引条件（報酬・支払期日・業務範囲）を契約前に書面やメールで受け取れるか</li>
          <li>会社員として正社員の求人と比較したうえで判断しているか</li>
        </ul>
        <p className="mb-10">
          案件を探す場合は<Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link>、
          正社員として働く選択肢は<Link href="/industry/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link>や<Link href="/type/freelance/" className={link}>フリーランスから正社員へ</Link>で解説しています。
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
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
          <li><Link href="/knowledge/tenshoku-tekisei-kensa/" className={link}>転職の適性検査の種類と対策</Link></li>
          <li><Link href="/knowledge/tenshoku-nanenme/" className={link}>転職は何年目が多いか</Link></li>
          <li><Link href="/review/webfree/" className={link}>ウェブフリの評判・料金（Web未経験者向けの有料フリーランス育成スクール）</Link></li>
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
