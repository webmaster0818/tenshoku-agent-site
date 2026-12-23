import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/yakult/" },
  title: "ヤクルト本社への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ヤクルト本社（証券コード2267）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約854万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ヤクルト本社への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ヤクルト本社（2267）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ヤクルト本社の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約854万円（2026年3月期・単体）です。当サイトが有価証券報告書の原本で確認した食品・飲料大手9社の中では6番目の水準です（2026年12月18日確認）。職種により実際のレンジは異なります。"
  },
  {
    "q": "ヤクルト本社は中途採用を行っていますか？",
    "a": "はい。2026年12月19日にHRMOSの募集職種一覧で確認した時点では、海外駐在前提の3職種（海外工場管理者候補・海外事業所管理部門責任者候補・海外事業所営業部門の将来の幹部候補）と、物流戦略マネージャー（物流統括部・東京）の計4職種が掲載されていました。募集状況は時期により変動するため、最新の情報は公式の募集職種一覧でご確認ください。"
  },
  {
    "q": "ヤクルト本社の転職難易度は高いですか？",
    "a": "2026年12月19日時点のキャリア採用の掲載は4職種で、うち3職種は海外駐在が前提です。求人の必須要件には、海外拠点への赴任や、消費財メーカーでの営業経験・物流企画やSCMの業務経験など、募集職種に直結する実務経験が挙げられています。"
  },
  {
    "q": "ヤクルトレディの募集とは違うのですか？",
    "a": "本ページはヤクルト本社（メーカー）の社員採用に関する解説です。宅配のヤクルトレディは各地の販売会社との契約で、本社の有価証券報告書に記載の平均年収（約854万円）とは雇用形態・待遇が全く異なります。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都港区にあります。研究所（国立）・全国の工場勤務の職種もあり、勤務地は応募ポジションにより異なります。"
  },
  {
    "q": "定着率は高いですか？",
    "a": "有価証券報告書の平均勤続年数は約17.7年（2026年3月期）です（有価証券報告書の提出会社の値）。平均年齢は約41.7歳で、勤続年数の長い社員が多い構成です。なお、離職率そのものは有価証券報告書の従業員の状況には記載されていません。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ヤクルト本社" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ヤクルト本社への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/yakult.jpg" alt="ヤクルト本社の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ヤクルト本社 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ヤクルト本社（証券コード2267）は乳酸菌飲料「ヤクルト」で知られる食品・飲料大手です。国内に加え、アジア・米州など海外事業の比重が大きいのが特徴です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ヤクルト本社転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ヤクルト本社の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ヤクルト本社の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ヤクルト本社で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ヤクルト本社の選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ヤクルト本社の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ヤクルト本社転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ヤクルト本社転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ヤクルト本社転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約854万円（2026年3月期・有価証券報告書・単体2,912名）。当サイトの食品・飲料業界の年収ランキング（9社）では6位です。従業員数には出向者413人・嘱託145人が含まれます。</li>
            <li>平均勤続年数は約17.7年です（2026年3月期・提出会社）。</li>
            <li>「Yakult1000」がヒットした国内事業に加え、アジア・米州の海外事業が利益の柱となっています。</li>
            <li>生産技術・品質管理・研究開発・営業などメーカー系職種の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">ヤクルト本社の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ヤクルト本社" },
                { label: "証券コード", value: "2267（東証プライム）" },
                { label: "本社", value: "東京都港区" },
                { label: "事業内容", value: "乳酸菌飲料・食品・化粧品・医薬品の製造・販売（「Yakult(ヤクルト)1000」等・海外事業が柱）" },
                { label: "平均年間給与", value: "約854万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約41.7歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約17.7年（同・提出会社）" },
                { label: "従業員数", value: "2,912名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YCBJ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W0D2.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（8,384,792円、いずれもEDINETで2026年12月17日確認）に基づく提出会社単体の平均です。2026年3月期の平均年間給与は8,549,009円（従業員2,912人・対前事業年度増減率1.96%）です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ヤクルト本社の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            ヤクルト本社は<a href="https://www.yakult.co.jp/saiyou/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報サイト</a>に<a href="https://www.yakult.co.jp/saiyou/career-info/index.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「キャリア採用」区分</a>を設けており、募集職種は公式案内先の<a href="https://hrmos.co/pages/yakult" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">HRMOSの募集職種一覧</a>に掲載されます。2026年12月19日にHRMOSの募集職種一覧で確認したキャリア採用求人は、「☆海外駐在前提☆海外工場管理者候補」「☆海外駐在前提☆海外事業所管理部門責任者候補」「☆海外駐在前提☆海外事業所営業部門　将来の幹部候補」「物流戦略マネージャー（DX・ネットワーク最適化）」（物流統括部・東京）の4職種でした（公式表記のまま）。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>採用区分は新卒／高専／障がい者／キャリアの4区分です。キャリア採用の求人はHRMOSの掲載分で確認できます。</li>
            <li>2026年7月31日の確認時は海外駐在前提の2職種のみでしたが、12月19日時点では海外駐在前提の3職種と、東京勤務の物流戦略マネージャー1職種が掲載されていました（勤務地等の詳細は各求人ページで確認できます）。</li>
            <li>応募には顔写真付き履歴書と職務経歴書の提出が必須です。書類選考の通過者にのみ連絡する旨が公式に記載されています。</li>
            <li>採用に関する問い合わせはメールのみで受け付けています（電話不可）。ヤクルトグループ関連会社や販売会社でも社員やヤクルトスタッフの募集を行っている場合があります（詳細は各社へ直接お問い合わせください）。ヤクルトレディの募集は別枠です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※2026年7月31日に公式採用サイトで確認した情報です。求人の件数・職種は2026年12月19日にHRMOSの募集職種一覧で確認しました（公式採用サイト yakult.co.jp/saiyou/ は12月19日時点でシステムメンテナンス中のため閲覧できませんでした）。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でヤクルト本社のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ヤクルト本社で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "食品・製造業での実務経験", desc: "生産技術・品質保証・研究開発など、食品または近接する製造業での経験が最も評価されます。" },
            { title: "食品安全・品質への意識", desc: "口に入る商品を扱うため、品質・安全に対する誠実な姿勢が全職種で重視されます。" },
            { title: "現場と連携する調整力", desc: "工場・営業・開発が連携する事業のため、部門をまたぐコミュニケーション力が求められます。" },
            { title: "安定志向と着実さ", desc: "平均勤続17.7年という数字が示すように、腰を据えて長く働く文化との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ヤクルト本社の選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用サイト（キャリア採用）に記載の選考フローです（2026年7月31日確認時点）。詳細は職種・時期により異なる場合があります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "応募", desc: "公式案内先のHRMOSページに掲載された求人から応募します。顔写真付き履歴書と職務経歴書の提出が必須です。" },
            { step: 2, title: "書類選考", desc: "提出書類による選考です。書類選考の通過者にのみ連絡する旨が公式に記載されています。" },
            { step: 3, title: "面接（複数回）と筆記試験等", desc: "公式記載では、面接は複数回行われ、あわせて筆記試験等が実施されます。" },
            { step: 4, title: "内定", desc: "選考通過後に内定となります。入社時期や条件面は個別にご確認ください。" },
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

        <h2 id="s6">ヤクルト本社の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約854万円（2026年3月期）は単体全社員の平均です。職種（本社・工場・営業）により水準は異なります。</li>
            <li>平均勤続17.7年・平均年齢41.7歳と長期雇用型のため、平均値は在籍年数の長さを反映しています。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ヤクルト本社転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">ヤクルト本社転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ヤクルト本社転職を成功させるために</h2>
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
