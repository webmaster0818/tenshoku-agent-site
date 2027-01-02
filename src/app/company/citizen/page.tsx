import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/citizen/" },
  title: "シチズン時計への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "シチズン時計（証券コード7762）の平均年間給与は約789万円（2026年3月期・提出会社770名）で、3期続けて前の期を上回っています。公式採用ページで確認した中途採用の募集職種、面接の回数、勤務時間、2025年度のキャリア採用人数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "シチズン時計への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "シチズン時計（7762）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "シチズン時計の平均年収はいくらですか？",
    "a": "有価証券報告書によると、平均年間給与は7,894,999円（約789万円・2026年3月期・提出会社）です。対象は提出会社の770名で、このうち537名が時計事業、233名が管理部門に所属しています。シチズンマシナリーやシチズン時計マニュファクチャリングなど、子会社の従業員は含まれません。"
  },
  {
    "q": "シチズン時計は中途採用を行っていますか？",
    "a": "はい。公式採用サイトでは「積極的にキャリア採用を行っております」と案内しています。2025年度の実績はキャリア採用17人、新卒採用19人です。2027年1月2日時点のエントリーサイトには、キャリア登録を除いて11件の募集が掲載されています。"
  },
  {
    "q": "シチズン時計の転職難易度は高いですか？",
    "a": "応募倍率は公式サイトで確認できませんでした。2025年度のキャリア採用は17人で、採用の人数は多くありません。時計の専門知識は必須ではなく、異業種からの応募も可能と公式の質問ページに記載されています。"
  },
  {
    "q": "シチズン時計のどんな職種の募集がありますか？",
    "a": "2027年1月2日時点では、財務・経理、サステナビリティ推進、海外販売会社の事業管理、国内市場の宣伝、国内営業、社内SE、組込みソフトウェア開発、表面処理開発、化学製品の研究開発、健康保険組合の適用担当が掲載されています。募集は入れ替わるため、応募の前に公式のエントリーサイトでご確認ください。"
  },
  {
    "q": "面接は何回ありますか？",
    "a": "公式採用サイトでは、面接は2〜3回の予定と案内されています。途中で性格適性検査を受けます。一次面接は、来社が難しい場合にオンラインでも実施可能で、最終面接は基本的に対面です。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社・東京事業所は東京都西東京市、所沢事業所は埼玉県所沢市にあります。2026年3月31日時点の従業員数は、本社・東京事業所が667人、所沢事業所が70人、その他が33人です。職種やポジションによっては、国内外への転勤の可能性があります。"
  },
  {
    "q": "平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は17.4年（2026年3月期・提出会社）です。2023年3月期は18.8年で、3年間で1.4年短くなっています。"
  }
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

export default function CompanyCareer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "シチズン時計" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            シチズン時計への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/citizen.jpg" alt="シチズン時計の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">シチズン時計 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            シチズン時計（証券コード7762）は東京都西東京市に本社を置く時計メーカーです。事業持株会社として時計事業を自社で担い、工作機械とデバイスの事業はグループの事業統括会社が運営しています。
            平均年間給与は約789万円（2026年3月期）、2025年度のキャリア採用は17人、面接は2〜3回の予定です。本記事では、有価証券報告書と公式採用サイトをもとに、平均年収・中途採用の状況・選考の流れを整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">シチズン時計転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">シチズン時計の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">シチズン時計の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">シチズン時計の中途採用で求められる経験</a></li>
            <li><a href="#s5" className="text-teal hover:underline">シチズン時計の選考の流れと入社後の支援</a></li>
            <li><a href="#s6" className="text-teal hover:underline">シチズン時計の平均年収の推移</a></li>
            <li><a href="#s7" className="text-teal hover:underline">シチズン時計転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">シチズン時計転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">シチズン時計転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約789万円です（2026年3月期・提出会社）。前期比は2.9%増です。</li>
            <li>提出会社の従業員770名のうち、537名が時計事業、233名が管理部門の所属です。グループの子会社の従業員は含まれません。</li>
            <li>2025年度の採用実績は、キャリア採用17人、新卒採用19人です。</li>
            <li>面接は2〜3回の予定で、時計の専門知識は応募の必須条件ではありません。</li>
            <li>工作機械や電子部品の仕事を希望する場合は、シチズンマシナリーやシチズン電子などグループ各社の募集を確認する必要があります。</li>
          </ul>
        </div>

        <h2 id="s2">シチズン時計の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "シチズン時計" },
                { label: "証券コード", value: "7762（東証プライム）" },
                { label: "本社", value: "東京都西東京市田無町6-1-12" },
                { label: "事業内容", value: "時計事業（事業持株会社。工作機械事業・デバイス事業はグループの事業統括会社が運営）" },
                { label: "平均年間給与", value: "約789万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "43.9歳（同・提出会社）" },
                { label: "平均勤続年数", value: "17.4年（同・提出会社）" },
                { label: "従業員数", value: "提出会社770名（ほかに臨時雇用者237名）／連結12,147名（2026年3月31日時点）" },
                { label: "男女の賃金の差異", value: "全労働者79.4%、正規雇用労働者81.1%（提出会社。男性を100とした女性の賃金の割合）" },
                { label: "管理職に占める女性の割合", value: "10.7%（提出会社）" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">{row.label}</th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※<a href="https://www.citizen.co.jp/cms/cwc/files/141Annual.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書 第141期（2026年3月期）</a>（2026年6月23日提出）の75〜76ページをもとに作成しています。平均年間給与は基準外賃金と賞与を含みます。2027年1月2日に確認しました。
        </p>

        <h3 className="font-bold text-navy mb-3">事業ごと・事業所ごとの従業員数</h3>
        <p className="text-sm text-text-secondary mb-3">応募先の会社によって、担当する事業が異なります。シチズン時計の従業員は時計事業と管理部門に所属しており、工作機械事業とデバイス事業の従業員（連結の約半数）はグループ会社の所属です。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">区分</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">連結</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">うちシチズン時計</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["時計事業", "5,872人", "537人"],
                ["工作機械事業", "2,080人", "—"],
                ["デバイス事業", "3,962人", "—"],
                ["全社（管理部門）", "233人", "233人"],
                ["合計", "12,147人", "770人"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-border">
                  {r.map((c, i) => (
                    <td key={i} className={i === 0 ? "py-3 px-3 font-bold text-navy" : "py-3 px-3 text-text-secondary"}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">※2026年3月31日時点の就業人員（同報告書）。シチズン時計770人の事業所別の内訳は、本社・東京事業所（東京都西東京市）667人、所沢事業所（埼玉県所沢市）70人、その他33人です。</p>
        <h2 id="s3">シチズン時計の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            シチズン時計は公式採用サイトに<a href="https://www.citizen.co.jp/recruit/recruit/career/index.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用のページ</a>を設けています。<strong className="text-navy">2025年度のキャリア採用は17人、新卒採用は19人</strong>でした（公式採用サイト<a href="https://www.citizen.co.jp/recruit/culture/environment/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「はたらく環境」</a>）。有価証券報告書では、新卒採用とキャリア採用を同数程度とする計画を前提に、入社後の支援を拡充していると説明しています。
          </p>
          <p className="text-sm font-bold text-navy mb-2">2027年1月2日時点の募集（<a href="https://citizen-recruit.snar.jp/index.aspx?id=mLqGGGMpvyg" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">エントリーサイト</a>の掲載分・11件）</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><strong>事務系</strong>：財務・経理業務、サステナビリティ推進業務、海外販売会社の事業管理、宣伝担当（国内市場）、腕時計完成品のルート国内営業、健康保険組合の適用担当</li>
            <li><strong>社内SE</strong>：ERP/SAP経験者、AWS・Azure経験者（英語力歓迎）</li>
            <li><strong>技術系</strong>：組込みソフトウェア開発、表面処理開発（腕時計外装部品）、腕時計の製造に関わる化学製品の研究開発</li>
            <li>11件の勤務地は、いずれも東京都西東京市と表示されています。</li>
            <li>希望の職種がない場合は「キャリア登録」ができます。対象は基礎研究・製品設計・生産技術・国内営業・海外営業・デザイナー職で、経歴が募集と合ったときに選考の案内があります。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※募集は時期によって入れ替わります。最新の情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でシチズン時計のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">シチズン時計の中途採用で求められる経験</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><strong>職種に関連する実務経験</strong>：公式の質問ページでは、関連する実務経験や専門スキルのある方を対象としています。応募資格は職種ごとに異なります。</li>
            <li><strong>時計の知識は必須ではない</strong>：異業種からも応募でき、入社時点で時計の専門知識は必須ではないと案内しています。入社後1週間以内に、時計の構造を学ぶ講座があります。</li>
            <li><strong>複数の職種への同時応募</strong>：可能です。選考は職種ごとに行われます。</li>
            <li><strong>海外で就業中の応募</strong>：可能です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※公式採用サイト「キャリア採用」のよくあるご質問によります（2027年1月2日確認）。</p>
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">シチズン時計の選考の流れと入社後の支援</h2>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "応募", desc: "エントリーサイトで職種を選び、履歴書と職務経歴書を提出します。デザイナー職はポートフォリオも必要です。" },
            { step: 2, title: "書類選考", desc: "公式サイトでは、選考結果を必ず連絡すると案内しています。" },
            { step: 3, title: "面接（2〜3回の予定）", desc: "平日9時〜18時の実施が基本です。途中で性格適性検査を受けます。来社が難しい場合、一次面接はオンラインでも実施可能です。最終面接は基本的に対面です。" },
            { step: 4, title: "内定・入社", desc: "入社の時期は相談のうえ決まります。待遇は、経験・スキル・前職の年収などを総合的に考慮して決定されます。" },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <span className="step-number text-base w-10 h-10">{s.step}</span>
              <div>
                <h3 className="font-bold text-navy">{s.title}</h3>
                <p className="text-sm text-text-secondary mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-text-secondary mb-4">入社後は、指導員が作るOJT計画、3か月後の面談、年2回の時計分解・組み立て講座、入社1年以内の社長座談会、同じ年に入社した人との交流会が用意されています。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">働く条件</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["勤務時間", "標準7時間45分。技術系・管理部門などは9時〜17時30分、国内営業などは9時30分〜18時"],
                ["フレックスタイム", "あり（コアタイム10時〜15時）"],
                ["年間休日", "126日（2025年度実績）"],
                ["平均残業時間", "月9.1時間（2025年度実績）"],
                ["有給休暇の平均取得日数", "年13.8日（2025年度実績）"],
                ["住宅手当・家族手当", "なし"],
                ["転勤", "職種やポジションによっては国内外の可能性あり"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-border">
                  {r.map((c, i) => (
                    <td key={i} className={i === 0 ? "py-3 px-3 font-bold text-navy" : "py-3 px-3 text-text-secondary"}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">※公式採用サイトの<a href="https://www.citizen.co.jp/recruit/recruit/career/index.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用</a>・<a href="https://www.citizen.co.jp/recruit/culture/environment/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">はたらく環境</a>をもとに作成しています（2027年1月2日確認）。</p>

        <h2 id="s6">シチズン時計の平均年収の推移</h2>
        <p className="text-sm text-text-secondary mb-3">2023年3月期の約714万円から、2026年3月期の約789万円まで、3年間で約76万円上がりました。平均勤続年数は18.8年から17.4年に短くなっています。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">決算期</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">平均年間給与</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">平均年齢</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">平均勤続年数</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">従業員数</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["2026年3月期", "7,894,999円", "43.9歳", "17.4年", "770人"],
                ["2025年3月期", "7,673,478円", "44.0歳", "18.1年", "788人"],
                ["2024年3月期", "7,458,778円", "44.3歳", "18.5年", "740人"],
                ["2023年3月期", "7,137,506円", "43.4歳", "18.8年", "762人"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-border">
                  {r.map((c, i) => (
                    <td key={i} className={i === 0 ? "py-3 px-3 font-bold text-navy" : "py-3 px-3 text-text-secondary"}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">※シチズン時計の有価証券報告書 第138期〜第141期（<a href="https://www.citizen.co.jp/ir/library.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイトの決算資料</a>に掲載）の提出会社の数値です。</p>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与の増減には、賃金改定のほか、従業員の構成、賞与、時間外勤務手当の変動も影響します。有価証券報告書では、増減率は賃上げ率とは異なると注記しています。</li>
            <li>提出会社の全職種の平均のため、中途入社時の提示額とは異なります。住宅手当と家族手当がないため、基本給・賞与・時間外手当の内訳を条件提示のときに確認することをおすすめします。</li>
            <li>グループ会社の求人では、給与の水準が異なる可能性があります。雇用主となる会社を求人票で確認してください。</li>
          </ul>
        </div>

        <h2 id="s7">シチズン時計転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手からニッチ企業まで幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。市場価値の把握や、管理職・専門職の情報収集に適しています。" },
          ].map((agent) => (
            <div key={agent.name} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{agent.name}</h3>
                <Link href={agent.href} className="text-teal text-sm hover:underline">詳細を見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{agent.desc}</p>
            </div>
          ))}
        </div>

        <h2 id="s8">シチズン時計転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">シチズン時計転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/casio/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カシオ計算機転職ガイド</Link>
            <Link href="/company/yamaha/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ヤマハ転職ガイド</Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">HOYA転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
