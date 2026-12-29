import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/yamaha/" },
  title: "ヤマハへの転職は難しい？中途採用・平均年収794万円・選考を解説【2026年】",
  description:
    "ヤマハ（証券コード7951）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約794万円（2026年3月期・有価証券報告書／提出会社）。楽器・音響機器メーカーとしての事業内容、中途採用の状況、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ヤマハへの転職は難しい？中途採用・平均年収794万円・選考を解説【2026年】",
    description: "ヤマハ（7951・楽器/音響機器）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ヤマハの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約794万円（2026年3月期・提出会社）です。なお本記事のヤマハは証券コード7951の楽器・音響機器メーカーで、ヤマハ発動機（7272）とは別の法人です。"
  },
  {
    "q": "ヤマハは中途採用を行っていますか？",
    "a": "はい。2026年12月29日の確認時点で、公式の募集職種一覧には46件が掲載されており、商品開発13件、マーケティング・セールス8件、IT・デジタル8件などです。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "ヤマハの転職難易度は高いですか？",
    "a": "本記事では応募倍率や選考の通過率の公表値を確認できていないため、難易度を数値で示すことはできません。募集は開発・生産技術など専門性が問われるポジションが中心です。音響・電気・ソフトウェア・製造業などでの実務経験を持つ方が有利です。"
  },
  {
    "q": "ヤマハのどんな職種の募集がありますか？",
    "a": "楽器・音響機器の設計開発（機構・電気・ソフトウェア）、生産技術、品質保証、営業・マーケティングのほか、IT・デジタル、調達、事業戦略などの募集があります。募集の有無は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は静岡県浜松市（中央区中沢町10-1）です。工場・事業所勤務の職種もあり、応募ポジションにより異なります。"
  },
  {
    "q": "定着率は高いですか？",
    "a": "有価証券報告書の平均勤続年数は18年1か月、平均年齢は43歳5か月です（2026年3月期・提出会社）。離職率は本記事では確認していません。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ヤマハ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ヤマハへの転職は難しい？中途採用・平均年収794万円・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/yamaha.jpg" alt="ヤマハの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ヤマハ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ヤマハ（証券コード7951）は1897年設立、静岡県浜松市に本社を置く楽器・音響機器メーカーです。ピアノ・電子楽器・管弦打楽器などの楽器事業と、コンシューマー／プロ／モビリティ向けの音響機器事業を軸に、子会社61社とともにグローバルに事業を展開しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
            なお、バイク等で知られるヤマハ発動機（証券コード7272）は別の法人であり、本記事はヤマハ（7951・楽器/音響機器）のみを扱います。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ヤマハ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ヤマハの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ヤマハの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ヤマハで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ヤマハの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ヤマハの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ヤマハ転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ヤマハ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ヤマハ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約794万円（2026年3月期・有価証券報告書・提出会社）です。対前事業年度増減率は+1.4%です。</li>
            <li>平均勤続年数は18年1か月、平均年齢は43歳5か月です。</li>
            <li>2026年3月期の売上収益4,653億円のうち、楽器事業が3,049億円（65.5%）、音響機器事業が1,424億円（30.6%）で、海外売上収益は全体の76.0%です（有価証券報告書・連結、構成比は当サイト算出、2026年12月28日確認）。事業会社（持株会社ではない）として単体3,449名が在籍しています。</li>
            <li>ヤマハ発動機（7272）は別法人です。応募・情報収集の際は混同しないようご注意ください。</li>
            <li>設計開発・生産技術・品質保証・営業などメーカー系職種の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">ヤマハの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ヤマハ" },
                { label: "証券コード", value: "7951（東証プライム）" },
                { label: "本社", value: "静岡県浜松市中央区中沢町10-1" },
                { label: "事業内容", value: "楽器（ピアノ・電子楽器・管弦打楽器）、音響機器（コンシューマー／プロ／モビリティ向け）、その他（自動車用内装部品・FA・リゾート）" },
                { label: "設立・グループ", value: "1897年設立／子会社61社" },
                { label: "平均年間給与", value: "約794万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "43歳5か月（同・提出会社）" },
                { label: "平均勤続年数", value: "18年1か月（同・提出会社）" },
                { label: "従業員数", value: "3,449名（同・提出会社単体）" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ヤマハの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            ヤマハは公式採用情報サイトに<a href="https://www.yamaha.com/ja/recruitment/mid-career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用</a>ページを常設し、「多種多様なご経験の方々を求めて、多くの中途採用募集を行っています」（公式記載）。応募は<a href="https://yamaha-recruiting.snar.jp/index.aspx/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集職種一覧（エントリーサイト）</a>から希望職種を選択し「応募」から必要情報を送信する形式で、書類選考の結果は全応募者に連絡されます（公式記載）。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>エントリーサイトの掲載求人は46件です（2026年12月29日・職種別の内訳は当サイト集計）。商品開発13件、マーケティング・セールス8件、IT・デジタル8件、事業戦略4件、生産技術3件、品質保証3件、調達2件、マネジメント2件、商品戦略・生産管理・カスタマーサービス・サポートが各1件です。</li>
            <li>募集職種の例（公式表記）：電子楽器向けグローバルオンラインサービスを牽引するクラウドエンジニア、楽器・音響機器製造に係る材料系の生産技術者、音響機器向けスピーカーシステムの音響設計・開発エンジニア、楽器・音響用木材調達バイヤー、車載オーディオ事業の営業担当（Tier1営業）。掲載内容は随時更新されます。</li>
            <li>応募経路は、職種から応募／マイページ会員登録（情報収集段階向け）／元社員向け採用（退職者専用の応募方法）／リファラル採用（社員紹介）の複数があります。雇用形態は正社員採用と契約社員採用の2種です。</li>
            <li>勤務地の区分は本社、工場、国内事業所、関連会社、海外事業所などです。掲載求人46件のうち、静岡県のみが27件、静岡県と神奈川県の両方を挙げる求人が14件、神奈川県のみが5件です（2026年12月29日・当サイト集計）。</li>
            <li>キャリア採用ページには中途入社社員インタビューも掲載されています（楽器開発者、自動車部品メーカー出身者の事例など）。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※2026年12月29日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でヤマハのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ヤマハで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "音響・電気・製造業での実務経験", desc: "設計開発・品質保証・生産技術など、音響機器・電機または近接する製造業での経験が評価されやすい構造です。" },
            { title: "音・製品品質へのこだわり", desc: "楽器・音響機器という「音」を扱う製品のため、品質への誠実な姿勢と細部へのこだわりが全職種で重視されます。" },
            { title: "部門を跨ぐ調整力", desc: "開発・生産・営業がグローバルに連携する事業のため、部門・拠点を跨ぐコミュニケーション力が求められます。" },
            { title: "腰を据えて働く姿勢", desc: "平均勤続18年1か月という数字が示すように、長期でキャリアを築く文化との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ヤマハの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年12月29日確認）。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "募集職種一覧ページから応募し、書類選考が行われます。書類選考の結果は全応募者に連絡されます（公式記載）。" },
            { step: 2, title: "一次面接準備", desc: "適性検査の受検と自己紹介書の提出を行います。" },
            { step: 3, title: "一次面接", desc: "部門担当者との面談です。" },
            { step: 4, title: "二次面接", desc: "部門責任者および人事担当者との面談です。" },
            { step: 5, title: "最終選考（役員面談）", desc: "役員との面談による最終選考です。" },
            { step: 6, title: "採用内定", desc: "最終選考を経て採用内定となります。" },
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

        <h2 id="s6">ヤマハの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約794万円（2026年3月期）は提出会社（単体3,449名）の全社平均です。職種（開発・工場・営業）により水準は異なります。</li>
            <li>平均勤続年数は18年1か月、平均年齢は43歳5か月です。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ヤマハ転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">ヤマハ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ヤマハ転職を成功させるために</h2>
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
            <Link href="/company/citizen/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">シチズン時計転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">HOYA転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
