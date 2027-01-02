import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/calbee/" },
  title: "カルビーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "カルビー（証券コード2229）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約685万円（2026年3月期・有価証券報告書／提出会社）。同期に単体従業員が3,711名へ大幅増となり算入範囲が変わった点も含め、中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "カルビーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "カルビー（2229）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "カルビーの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約685万円（2026年3月期・提出会社）です。2026年3月期から、従来は従業員に含めていなかった無期転換社員1,338名を従業員数に含めています（有価証券報告書の注記）。単体は2,290名から3,711名となり、前期の約819万円とは集計対象が異なります。有価証券報告書に記載された平均年間給与の対前事業年度増減率は0.6%です。職種・役職により実際の年収は異なります。"
  },
  {
    "q": "カルビーは中途採用を行っていますか？",
    "a": "公式FAQでは「既卒（中途）採用に関するお問合せを受け付けておりません」と案内されており、公式サイトからの中途直接応募窓口は確認できません（2026年12月21日確認時点）。公式FAQでは、求人サイト・情報誌などを確認のうえ、掲載元のエージェントへ問い合わせるよう案内されています。"
  },
  {
    "q": "カルビーの転職難易度は高いですか？",
    "a": "中途採用の倍率などは公表されていません。公式サイトに中途採用の直接応募窓口はなく、公式FAQでは求人サイト・情報誌などを確認のうえ掲載元のエージェントへ問い合わせるよう案内されています。まず応募できる求人があるかを確認することになります。"
  },
  {
    "q": "カルビーのどんな職種の募集がありますか？",
    "a": "本体の公式サイトには中途向けの募集職種は掲載されていません（2026年12月21日確認時点）。中途求人は求人サイト等の掲載元・転職エージェント経由で確認する形となり、募集の有無・職種は時期により変動します。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都千代田区丸の内です。工場は北海道・栃木・茨城・岐阜・滋賀・京都・広島・鹿児島の12か所にあり、単体の従業員3,711名のうち2,420名が工場に所属しています（2026年3月31日時点・有価証券報告書をもとに当サイト集計）。応募ポジションにより勤務地は異なります。"
  },
  {
    "q": "平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は約12.6年（2026年3月期・提出会社）です。無期転換社員を従業員数に含めた後の数値で、前期は13.9年でした。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "カルビー" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            カルビーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/calbee.jpg" alt="カルビーの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">カルビー 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            カルビー（証券コード2229）はポテトチップス・じゃがりこ・かっぱえびせん・フルグラなどで知られる大手菓子・食品メーカーです。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">カルビー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">カルビーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">カルビーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">カルビーが確保・育成を進める人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">カルビーの工場・事業所別の従業員数</a></li>
            <li><a href="#s6" className="text-teal hover:underline">カルビーの年収と人事制度</a></li>
            <li><a href="#s7" className="text-teal hover:underline">カルビー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">カルビー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">カルビー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約685万円（2026年3月期・有価証券報告書・提出会社）。2026年3月期から、従来は従業員に含めていなかった無期転換社員1,338名を従業員数に含めています（有価証券報告書の注記）。前期の約819万円（単体2,290名）とは集計対象が異なり、有価証券報告書に記載された対前事業年度増減率は0.6%です。</li>
            <li>平均勤続年数は約12.6年です（前期は13.9年。従業員数の算入範囲が変わった後の数値です）。</li>
            <li>ポテトチップス・じゃがりこ・フルグラなど高い知名度のブランドを多数保有しています。</li>
            <li>2026年4月に新しい人事制度を導入し、役割の大きさと貢献で処遇を決める方針に変えています。</li>
            <li>本体の公式サイトには中途向けの募集職種は掲載されていません（2026年12月21日確認）。</li>
          </ul>
        </div>

        <h2 id="s2">カルビーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "カルビー" },
                { label: "証券コード", value: "2229（東証プライム）" },
                { label: "本社", value: "東京都千代田区丸の内1-8-3" },
                { label: "事業内容", value: "ポテトチップス・じゃがりこ・かっぱえびせん・フルグラ等の菓子・食品の製造販売" },
                { label: "平均年間給与", value: "約685万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約42.2歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約12.6年（同・提出会社）" },
                { label: "従業員数", value: "3,711名（同・提出会社単体）／連結6,974名" },
                { label: "所定外労働時間", value: "月11.9時間（同・提出会社。年俸者を除き、無期転換社員を含む）" },
                { label: "有給休暇の平均取得率", value: "84.5%（同・提出会社）" },
                { label: "男女の賃金の差異", value: "全労働者78.7%、正規雇用労働者81.9%（同・提出会社。男性を100とした女性の賃金の割合）" },
                { label: "管理的地位の女性割合", value: "26.4%（同・提出会社。2031年3月期に30%超が目標）" },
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
          ※2026年3月期の数値は<a href="https://www.calbee.co.jp/ir/pdf/2026/yukasyokenhokokusyo_20260619.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出・2027年1月2日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYXR.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（8,199千円、2026年12月17日にEDINETで確認）に基づく提出会社単体の平均です。2026年3月期の平均年間給与は6,856千円（対前事業年度増減率0.6%）です。有価証券報告書には、従来は従業員に含めていなかった無期転換社員1,338名を2026年3月期から従業員数に含めた旨が注記されています。単体従業員は2,290名から3,711名（+1,421名）となっており、前期の約819万円と約685万円は集計対象が異なる数値です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">カルビーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            カルビー本体の<a href="https://www.calbee.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト</a>は新卒向けの内容で、中途採用（キャリア採用）専用ページや直接応募の窓口は確認できませんでした（2026年12月21日確認時点）。公式FAQには「カルビーでは、既卒（中途）採用に関するお問合せを受け付けておりません。」と明記されており、中途の求人については「求人サイト・情報誌など」を確認のうえ、掲載元の採用エージェントに直接問い合わせるよう案内されています。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>公式サイトからの中途採用の直接応募・問い合わせはできません。公式FAQでは、求人サイト等の掲載元エージェントへ問い合わせるよう案内されています。</li>
            <li>本体公式サイトには中途向けの募集職種・勤務地は掲載されていません（2026年12月21日確認時点）。求人内容は掲載元の求人サイト・転職エージェントでご確認ください。</li>
            <li>グループ会社には別途公式キャリア採用ページがあります。カルビーポテトのキャリア採用ページは「現在募集している職種はありません」との表示でした（2026年12月21日確認）。カルビーロジスティクスは本体とは別法人のため、参考情報としてご覧ください。</li>
            <li>公式FAQが掲載元のエージェントへの問い合わせを案内しているため、カルビー本体の求人を探す場合は転職エージェントで掲載の有無を確認する方法があります。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※2026年12月21日に公式採用サイトと公式FAQで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でカルビーのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">カルビーが確保・育成を進める人材</h2>
        <p className="text-sm text-text-secondary mb-4">中途採用向けの求める人物像は、カルビー本体の公式サイトに掲載されていません（2026年12月21日確認）。有価証券報告書では、成長戦略を支える人材として次の4つを挙げています。採用の条件ではありませんが、職務経歴書でどの経験を示すかを考える材料になります。</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "DX人財", desc: "工場のDXや、販売・生産計画の最適化を進め、生産性と品質の向上を担う人材です。" },
            { title: "アグリ領域専門人財", desc: "品種開発、栽培の省力化、貯蔵・輸送技術など、馬鈴薯をはじめとする原料の安定確保を支える人材です。" },
            { title: "グローバル人財", desc: "カルビーの独自性や強みを海外に伝え、現地とともに戦略を進める人材です。" },
            { title: "枠を超える人財（β人財）", desc: "従来の枠組みにとらわれず、新規事業・市場開拓・新しい技術の開発などを担う人材です。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-8">※<a href="https://www.calbee.co.jp/ir/pdf/2026/yukasyokenhokokusyo_20260619.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書 第77期（2026年3月期）</a>「従業員の状況等」をもとに要約しています（2027年1月2日確認）。</p>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">カルビーの工場・事業所別の従業員数</h2>
        <p className="text-sm text-text-secondary mb-3">単体の従業員3,711名のうち、約65%にあたる2,420名が全国12か所の工場に所属しています（当サイト集計）。生産や品質管理の職種では、勤務地が工場の所在地になる可能性があります。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">事業所</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">所在地</th>
                <th className="text-left py-3 px-3 font-bold min-w-[7rem]">従業員数</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["北海道工場", "北海道千歳市", "224名"],
                ["帯広工場", "北海道帯広市", "215名"],
                ["清原工場", "栃木県宇都宮市", "210名"],
                ["新宇都宮工場", "栃木県宇都宮市", "440名"],
                ["下妻工場", "茨城県下妻市", "100名"],
                ["岐阜かかみがはら工場", "岐阜県各務原市", "249名"],
                ["関西びわこ工場", "滋賀県湖南市", "242名"],
                ["京都工場", "京都府綾部市", "155名"],
                ["広島みやじま工場", "広島県廿日市市", "174名"],
                ["広島はつかいち工場", "広島県廿日市市", "27名"],
                ["せとうち広島工場", "広島県広島市", "225名"],
                ["鹿児島工場", "鹿児島県鹿児島市", "159名"],
                ["研究開発本部", "栃木県宇都宮市", "215名"],
                ["本社、営業所、その他", "東京都千代田区ほか", "1,076名"],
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
        <p className="text-xs text-text-muted mb-8">※同報告書「主要な設備の状況」（2026年3月31日時点）をもとに作成しています。無期転換社員を含みます。</p>
        <p className="text-sm text-text-secondary mb-8">中途採用の選考の流れは、公式サイトに掲載されていません。面接の回数や適性検査の有無は、求人の掲載元または転職エージェントにご確認ください。</p>

        <h2 id="s6">カルビーの年収と人事制度</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約685万円（2026年3月期）は単体3,711名の平均です。前期（約819万円・単体2,290名）とは集計対象が異なります。2026年3月期から、従来は従業員に含めていなかった無期転換社員1,338名を従業員数に含めています（有価証券報告書の注記）。同報告書に記載された対前事業年度増減率は0.6%です。</li>
            <li>2026年4月に新人事制度を導入し、正社員と無期転換社員の人事制度を統合しました。年功的な処遇を見直し、役割の大きさと貢献で処遇を決める方針です。</li>
            <li>基本給は役割の大きさ、賞与は会社業績と個人の貢献で決まります。基本給の比率を高めた構成とし、役割の影響範囲が大きい等級ほど会社業績との連動が強くなります。</li>
            <li>平均年間給与は2026年3月期の実績のため、新人事制度が始まる前の数値です。中途入社時の提示額は、等級と基本給・賞与の内訳をあわせて確認することをおすすめします。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※人事制度は有価証券報告書 第77期の「従業員給与等の決定方針」によります（2027年1月2日確認）。</p>
        </div>

        <h2 id="s7">カルビー転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">カルビー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">カルビー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/toyo-suisan/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東洋水産転職ガイド</Link>
            <Link href="/company/yakult/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ヤクルト本社転職ガイド</Link>
            <Link href="/company/pigeon/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ピジョン転職ガイド</Link>
            <Link href="/company/muji/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">良品計画転職ガイド</Link>
            <Link href="/knowledge/calbee-dai2-shinsotsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カルビーの第二新卒採用</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
