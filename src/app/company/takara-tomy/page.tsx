import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/takara-tomy/" },
  title: "タカラトミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "タカラトミー（証券コード7867）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,038万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "タカラトミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "タカラトミー（7867）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "タカラトミーの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は10,382,618円（約1,038万円・2026年3月期・提出会社単体630人）です。801万円（2024年3月期）→920万円（2025年3月期）→1,038万円（2026年3月期）と推移しています（各期の有価証券報告書の原本をEDINETで2026年12月17日確認）。全職種の平均であり、職種により実際のレンジは異なります。"
  },
  {
    "q": "タカラトミーは中途採用を行っていますか？",
    "a": "はい。確認時点の公式の求人一覧には、グループ4社で16件（タカラトミー12件・タカラトミーマーケティング2件・タカラトミーアーツ1件・タカラトミーアイビス1件）が掲載されています（2026年12月22日確認）。職種は開発・生産技術・品質管理・経理・法務・人事・システムなどです。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "タカラトミーの転職難易度は高いですか？",
    "a": "トミカ・プラレールなどの人気IPを持つ玩具メーカーで応募が集まりやすく、企画・開発職の競争は激しい傾向にあります。玩具・消費財での実務経験を持つ方が有利です。"
  },
  {
    "q": "年収が大きく上がったのはなぜですか？",
    "a": "平均年間給与は前期の9,203,802円から10,382,618円へ、1,178,816円（対前事業年度増減率12.8%）上昇しました。有価証券報告書は、主な要因として、2024年7月に導入した人事制度の改定で役割・等級に応じた報酬水準が見直されたことと、業績連動賞与の支給額が前事業年度より増えたことを挙げています（EDINETで2026年12月17日確認）。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都葛飾区（立石）にあります。応募ポジションにより勤務地が異なります。"
  },
  {
    "q": "平均勤続年数はどのくらいですか？",
    "a": "2026年3月期の有価証券報告書によると、平均勤続年数は12.7年、平均年齢は42.1歳です（提出会社）。2024年3月期は12.8年・44.3歳、2025年3月期は13.2年・42.8歳でした。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "タカラトミー" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            タカラトミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/takara-tomy.jpg" alt="タカラトミーの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">タカラトミー 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            タカラトミー（証券コード7867）はトミカ・プラレール・リカちゃん等で知られる玩具メーカーです。玩具に加えトレーディングカード・ベビー用品等を展開しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">タカラトミー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">タカラトミーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">タカラトミーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">タカラトミーで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">タカラトミーの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">タカラトミーの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">タカラトミー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">タカラトミー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">タカラトミー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,038万円（2026年3月期・有価証券報告書・単体630名）です。前期から約118万円（12.8%）上昇しており、有価証券報告書は人事制度の改定と業績連動賞与の増加を主な要因としています。</li>
            <li>平均勤続約12.7年と長く、定着率の高さがうかがえる点が特徴です。</li>
            <li>トミカ・プラレール・リカちゃん・デュエル・マスターズなどの玩具を展開しています。</li>
            <li>キャリア採用は、公式の求人一覧にグループ4社で16件が掲載されています（2026年12月22日確認）。</li>
          </ul>
        </div>

        <h2 id="s2">タカラトミーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "タカラトミー" },
                { label: "証券コード", value: "7867（東証プライム）" },
                { label: "本社", value: "東京都葛飾区" },
                { label: "事業内容", value: "トミカ・プラレール・リカちゃん・デュエル・マスターズ等の玩具・雑貨の企画・製造・販売" },
                { label: "平均年間給与", value: "約1,038万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約42.1歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約12.7年（同・提出会社）" },
                { label: "従業員数", value: "630名（同・提出会社単体）／連結は公式情報をご確認ください" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHL0.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月24日提出）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W42G.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TVX4.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（いずれもEDINETで2026年12月17日確認）に基づく提出会社単体の平均です。従業員数は630人（臨時雇用者71人は外数）で、平均年間給与は基準外賃金及び賞与を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">タカラトミーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">タカラトミーグループは公式に「タカラトミーグループではキャリア採用をおこなっております。」と明記しており、<a href="https://www.takaratomy.co.jp/company/recruit/career.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用ページ</a>からエントリーできます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種：確認時点の公式の求人一覧には、グループ4社で16件（タカラトミー12件・タカラトミーマーケティング2件・タカラトミーアーツ1件・タカラトミーアイビス1件）が掲載されています。タカラトミー本体は、ホビー・トレーディングカードゲーム・ベイブレードの企画開発、生産技術・管理、品質保証、経理、法務、人事、システム、アジア戦略などです。</li>
            <li>応募方法：キャリア採用ページから会社別の求人一覧へ進み、希望する部門の求人に応募します。タカラトミーとグループ会社の併願応募はできないと案内されています。</li>
            <li>勤務地（公式記載）：立石本社ビル（東京都葛飾区）・青戸オフィス（東京都葛飾区）・市川ロジスティクスセンター（タカラトミーマーケティング）です。</li>
            <li><a href="https://www.takaratomy.co.jp/company/recruit/jobreturn.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「ジョブリターン」制度</a>があります。やむを得ない事情やキャリアアップを理由に退職した社員の再雇用制度です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">※2026年12月22日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でタカラトミーのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">タカラトミーで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "玩具・消費財での企画開発経験", desc: "商品企画・開発設計・品質保証など、玩具または近接する消費財メーカーでの経験が最も評価されます。" },
            { title: "玩具の安全基準への意識", desc: "子どもが使う製品を扱うため、安全基準(ST基準等)への誠実な姿勢が全職種で重視されます。" },
            { title: "現場と連携する調整力", desc: "工場・営業・開発が連携する事業のため、部門を跨ぐコミュニケーション力が求められます。" },
            { title: "IPを育てる長期視点", desc: "定番IPを長く育てる文化のため、ブランドへの理解と愛着が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">タカラトミーの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年12月22日確認）。職種・時期により異なる場合があります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "WEBエントリー", desc: "キャリア採用ページの「エントリー」から応募フォームへ進み、希望部門を選択して応募します。" },
            { step: 2, title: "書類選考", desc: "エントリー内容をもとに書類選考が行われます。" },
            { step: 3, title: "1次面接", desc: "書類選考通過後、1次面接が行われます。" },
            { step: 4, title: "適性検査", desc: "1次面接の後に適性検査が実施されます。" },
            { step: 5, title: "面接1、2回", desc: "適性検査の後、面接が1〜2回行われます。" },
            { step: 6, title: "処遇面談", desc: "面接通過後、処遇面談が行われます。" },
            { step: 7, title: "内定", desc: "処遇面談を経て内定となります。" },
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

        <h2 id="s6">タカラトミーの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,038万円（2026年3月期）は単体全社員の平均です。職種（商品企画・開発・営業など）により水準は異なります。</li>
            <li>前期からの上昇には業績連動賞与の増加が含まれると有価証券報告書に記載されているため、業績により変動する可能性があります。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">タカラトミー転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">タカラトミー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">タカラトミー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/muji/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">良品計画転職ガイド</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">HOYA転職ガイド</Link>
            <Link href="/company/daifuku/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ダイフク転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
