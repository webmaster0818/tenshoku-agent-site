import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "SCREENホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "SCREENホールディングス（証券コード7735）への転職を有価証券報告書などの一次データで解説します。平均年間給与は10,802千円（2026年3月期・有価証券報告書／提出会社＝持株会社単体653名）。持株会社と事業会社の違い、中途採用の状況、選考の考え方をまとめています。",
  alternates: { canonical: "/company/screen-hd/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SCREENホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "SCREENホールディングス（7735）の平均年収・中途採用・選考を有価証券報告書ベースで解説します。持株会社単体の数値である点も注記しています。",
  },
};

const faqData = [
  {
    "q": "SCREENホールディングスの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は10,802千円（約1,080万円・2026年3月期・提出会社単体）で、前期比+1.7%です。ただしSCREENホールディングスは持株会社で、この数値は単体653名（全社共通520名・その他事業133名）の平均です。SCREENセミコンダクターソリューションズなどの事業会社の給与水準を示す値ではない点にご注意ください。"
  },
  {
    "q": "持株会社単体の平均年収はなぜ参考程度なのですか？",
    "a": "有価証券報告書の平均年間給与は「提出会社（単体）」の数値です。SCREENホールディングスの単体653名は、有価証券報告書の区分で全社（共通）520名・その他事業133名であり、半導体製造装置などの事業会社の社員は含まれていません。事業会社の平均年間給与は有価証券報告書に記載がないため、グループ全体の水準より高いか低いかは判断できません。転職先となる事業会社の想定年収は、求人票や転職エージェント経由で個別にご確認ください。"
  },
  {
    "q": "SCREENホールディングスとSCREENセミコンダクターソリューションズの違いは何ですか？",
    "a": "SCREENホールディングスはグループを統括する持株会社です。半導体製造装置などの事業は、SCREENセミコンダクターソリューションズをはじめ、SCREENグラフィックソリューションズ・SCREENファインテックソリューションズ・SCREEN PEソリューションズ・SCREENアドバンストシステムソリューションズといった事業会社が担っています。キャリア採用の応募窓口はグループ共通で、各グループ会社・職種ごとの詳細は応募職種一覧で確認する形です。"
  },
  {
    "q": "SCREENグループは中途採用を行っていますか？",
    "a": "はい。2026年12月16日時点で、公式採用サイトにキャリア採用情報のページがあり、外部の採用管理システムから募集職種一覧の確認・応募ができる仕組みになっています。ページには異業種からの応募も多い旨の記載があります。募集状況は時期により変動するため、最新情報は公式採用サイトでご確認ください。"
  },
  {
    "q": "SCREENホールディングスの平均勤続年数・平均年齢はどのくらいですか？",
    "a": "有価証券報告書によると平均勤続年数は13.9年、平均年齢は42.0歳（2026年3月期・提出会社＝持株会社単体）です。"
  },
  {
    "q": "SCREENホールディングスの本社はどこですか？",
    "a": "本社は京都市です。事業会社・応募ポジションにより勤務地は異なるため、募集要項でご確認ください。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SCREENホールディングスへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/screen-hd/" },
  inLanguage: "ja",
};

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "SCREENホールディングス" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            SCREENホールディングスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/screen-hd.jpg" alt="SCREEN HDの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">SCREEN HD 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            SCREENホールディングス（証券コード7735）は、半導体製造装置などを手がけるSCREENグループの持株会社です。実際の事業はSCREENセミコンダクターソリューションズをはじめとする事業会社が担っており、有価証券報告書の平均年間給与も「持株会社単体（653名）」の数値である点が読み解きのポイントになります。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">SCREENホールディングス転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">SCREENホールディングスの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">持株会社単体の「約1,080万円」の読み方</a></li>
            <li><a href="#s4" className="text-teal hover:underline">SCREENグループの中途採用の状況</a></li>
            <li><a href="#s5" className="text-teal hover:underline">SCREENグループで求められる人材</a></li>
            <li><a href="#s6" className="text-teal hover:underline">SCREENグループの選考フロー（公式公開）</a></li>
            <li><a href="#s7" className="text-teal hover:underline">SCREENホールディングスの年収の考え方</a></li>
            <li><a href="#s8" className="text-teal hover:underline">SCREENグループ転職で活用したい転職エージェント</a></li>
            <li><a href="#s9" className="text-teal hover:underline">SCREENホールディングス転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">SCREENホールディングス転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は10,802千円・約1,080万円（2026年3月期・有価証券報告書）。前期比+1.7%で、賞与・基準外賃金を含む数値です。</li>
            <li>ただしこれは持株会社の単体653名（全社共通520名・その他事業133名）の平均です。SCREENセミコンダクターソリューションズ等の事業会社の給与水準を示す値ではありません。</li>
            <li>中途採用（キャリア採用）は公式採用サイトにグループ共通のキャリア採用情報ページがあり、各グループ会社・職種の詳細は応募職種一覧で確認できます（2026年12月16日確認）。異業種からの応募も多い旨の記載があります。</li>
            <li>平均年齢は42.0歳、平均勤続年数は13.9年です（持株会社単体）。平均年間給与は2022年3月期の8,226千円から2026年3月期の10,802千円まで、4期続けて前期を上回っています。</li>
          </ul>
        </div>

        <h2 id="s2">SCREENホールディングスの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社SCREENホールディングス（持株会社）" },
                { label: "証券コード", value: "7735" },
                { label: "本社", value: "京都市" },
                { label: "事業内容", value: "SCREENグループの持株会社。半導体製造装置・印刷関連機器・ディスプレー製造装置・プリント基板関連機器等の事業はSCREENセミコンダクターソリューションズなどの事業会社が担う" },
                { label: "平均年間給与", value: "10,802千円（2026年3月期・有価証券報告書／提出会社＝持株会社単体。賞与・基準外賃金を含む。前期比+1.7%）" },
                { label: "決算期", value: "3月末決算（最新の有価証券報告書は第85期・2026年3月期、2026年6月25日提出）" },
                { label: "平均年齢", value: "42.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "13.9年（同・提出会社）" },
                { label: "従業員数", value: "653名（提出会社単体。全社共通520名・その他事業133名。社外への出向者を除き、社外からの出向者を含む）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YK9N.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月25日提出、EDINETで2026年10月23日確認。原本の単位は千円）に基づく持株会社単体の平均です。2025年3月期以前の推移は、各期の有価証券報告書「提出会社の状況」の原本（EDINETで2026年12月16日確認）によります。2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VZW3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2025年6月19日提出・PDF 11ページ・10,625千円・547名）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TQ8N.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2024年6月24日提出・PDF 11ページ・10,248千円・497名）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R3O2.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2023年6月26日提出・PDF 11ページ・9,235千円・414名）、2022年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OCWL.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2022年6月27日提出・PDF 11ページ・8,226千円・398名）です。万円表示は万円未満を切り捨てています。事業会社を含むグループ全体の給与水準を示すものではなく、職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">持株会社単体の「約1,080万円」の読み方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>SCREENホールディングスは持株会社のため、有価証券報告書の平均年間給与は単体653名（全社共通520名・その他事業133名）の平均です。</li>
            <li>事業会社の平均年間給与は有価証券報告書に記載がないため、グループ全体の水準との高低は比較できません。なお、有価証券報告書では、持株会社・事業会社・機能会社の7社で共通の「役割等級制度」を採用していると説明しています。</li>
            <li>事業会社のポジションに応募する場合、想定年収はポジションごとの求人票で確認する必要があります。</li>
            <li>持株会社単体の平均年間給与は、2022年3月期822万円→2023年3月期923万円→2024年3月期1,024万円→2025年3月期1,062万円→2026年3月期1,080万円と推移しています（各期の有価証券報告書）。この間に単体の従業員数も398名→414名→497名→547名→653名と増えており、対象となる社員の構成は変わっています。</li>
          </ul>
        </div>

        <h2 id="s4">SCREENグループの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">SCREENグループは<a href="https://www.screen.co.jp/recruit_info" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト</a>に<a href="https://www.screen.co.jp/recruit_info/recruit_career" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用情報ページ</a>を設けており、外部の採用管理システムから募集職種一覧の確認・応募ができる仕組みになっています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>キャリア採用ページには、SCREENセミコンダクターソリューションズ／SCREENグラフィックソリューションズ／SCREENファインテックソリューションズ／SCREEN PEソリューションズ／SCREENアドバンストシステムソリューションズといった事業会社が紹介されています。勤務地は京都本社のほか、洛西・久御山・野洲・彦根・多賀・門前仲町の各事業所などです。</li>
            <li>具体的な募集職種は「応募・募集職種一覧」（外部の採用管理システム）で確認する流れです。</li>
            <li>キャリア採用ページには異業種からの応募も多い旨の記載があり、前職の経験・スキルを活かせる職場として紹介されています。</li>
            <li>※2026年12月16日に公式採用サイトで確認した内容です。募集状況は変動するため、最新情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でSCREEN HDのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s5">SCREENグループで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "装置・製造業分野の専門性", desc: "半導体製造装置などの装置事業が中核のため、機械・電気・ソフト・プロセスなど装置関連の実務経験が中核職種で評価されるとみられます。" },
            { title: "異業種経験の応用力", desc: "公式キャリア採用ページに異業種からの応募も多い旨の記載があり、前職で培った専門性をどう活かすかを示せることが重要です。" },
            { title: "グローバル対応力", desc: "半導体産業は顧客・サプライチェーンともに世界規模のため、海外顧客や海外拠点と協働する力が活きます。" },
            { title: "グループ横断の連携力", desc: "持株会社の下に複数の事業会社が並ぶ体制のため、部門や会社をまたいで連携するコミュニケーション力が求められます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s6">SCREENグループの選考フロー（公式公開）</h2>
        <p className="text-sm text-text-muted mb-4">※公式サイトの<a href="https://www.screen.co.jp/recruit_info/recruit_career/entry" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「募集要項・選考」</a>に掲載されているキャリア採用の流れです（2026年12月16日確認）。最新の内容は公式採用サイトでご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "応募・適性検査・書類選考", desc: "募集職種一覧から希望の職種を選んでWebエントリーします。書類選考と並行して、自宅でWebテストを受検します。書類選考の合否連絡は通常1週間程度です。" },
            { step: 2, title: "1次面接", desc: "1次面接が行われます。合否連絡は通常1週間程度と案内されています。" },
            { step: 3, title: "最終面接", desc: "最終面接が行われます。合否連絡は通常1週間程度と案内されています。" },
            { step: 4, title: "内定・内定後面談", desc: "内定後は、希望に応じて人事や部門の担当者との面談（オンラインまたは対面）があり、その後入社となります。" },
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

        <h2 id="s7">SCREENホールディングスの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>10,802千円（2026年3月期）は持株会社単体653名の平均です。事業会社の社員は含まれていないため、グループ全体の水準を示すものではありません。</li>
            <li>賞与・基準外賃金を含む数値で、業績等により変動する可能性があります。</li>
            <li>2022年3月期の8,226千円から2026年3月期の10,802千円まで、4年間で2,576千円増えています（各期の有価証券報告書）。</li>
            <li>中途入社時の提示額は入社する事業会社・ポジション・経験により異なるため、求人票や転職エージェント経由でご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s8">SCREENグループ転職で活用したい転職エージェント</h2>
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

        <h2 id="s9">SCREENホールディングス転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">SCREENグループ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体業界の年収ランキング</Link>
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/tokyo-electron/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京エレクトロン転職ガイド</Link>
            <Link href="/company/disco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ディスコ転職ガイド</Link>
            <Link href="/company/tokyo-seimitsu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京精密転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
