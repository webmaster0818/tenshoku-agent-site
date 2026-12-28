import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/dpro/" },
  title: "ディープロ（DPro）はどんなプログラミングスクール？厚労省に報告された修了者数・就職者数と給付金【2026年12月】",
  description:
    "未経験者向けのオンラインプログラミングスクール「ディープロ（DPro）」について、厚生労働省の教育訓練給付制度の検索システムに載っている入講者数・修了者数・就職者数を年度別にまとめました。受講料797,800円と給付率、公式サイトとの表示の違いも確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ディープロ（DPro）の修了者数・就職者数を厚労省の公表データで確認",
    description: "教育訓練給付制度の検索システムに報告された年度別の実績と、受講料・給付率をまとめています。",
  },
};

const CHECKED = "2026年12月29日";
const link = "text-teal font-bold hover:underline";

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

const faq = [
  { q: "ディープロの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。厚生労働省の検索システムには、教育訓練施設から報告された実績として、4ヶ月短期集中コースの令和5年度の入講者41名・修了者36名・就職者33名などが掲載されています。公式サイトの卒業生の声は、運営会社が選んで載せたものです。" },
  { q: "運営会社はどこですか？", a: "株式会社ダイビック（神奈川県横浜市西区みなとみらい3-7-1 オーシャンゲートみなとみらい8F）です。特定商取引法に基づく表記では、代表取締役は土井（野呂）浩良氏と記載されています。" },
  { q: "教育訓練給付金はいくら受け取れますか？", a: "厚生労働省の検索システムでは、4ヶ月・6ヶ月の両コースとも専門実践教育訓練の指定講座で、給付率は最大80%（年間上限64万円）と表示されています。4ヶ月コース（797,800円）の場合、最大80%は638,240円です。公式サイトの「最大558,460円」は797,800円の70%に当たります。給付率は修了後の就職や賃金の状況で変わるため、受給できる額はハローワークで確認してください。" },
  { q: "途中で解約できますか？", a: "特定商取引法に基づく表記では、クーリング・オフの対象外としたうえで、入校日から14営業日以内に解約を申し出た場合は全額返金するとしています。それ以降も受講規約に基づいて解約でき、個人会員は未受講分に相当する額が返金されます。" },
  { q: "内定が出なかった場合の返金はありますか？", a: "受講規約には、4ヶ月短期集中コースを対象とした「クオリティギャランティ」があり、卒業後6か月間の就職サポートを利用しても内定が出なかった場合に受講金額を全額返金すると定めています。毎週1回以上の活動報告や、入校時の申込書への転職希望の明記などが条件です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 教育訓練給付制度 厚生労働大臣指定教育訓練講座 検索システム（「ディープロ」で検索・講座詳細）", url: "https://www.kyufu.mhlw.go.jp/kensaku/" },
  { label: "ディープロ Webエンジニア4ヶ月短期集中コース（料金・給付金の表示・就職実績）", url: "https://diveintocode.jp/web_engineer_job" },
  { label: "ディープロ トップページ（コース・受講規約・特定商取引法に基づく表記）", url: "https://diveintocode.jp/" },
  { label: "ディープロ コース一覧", url: "https://diveintocode.jp/courses_list" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "ディープロ（DPro）" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ディープロ（DPro）はどんなプログラミングスクール？厚労省に報告された修了者数・就職者数と給付金を確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "797,800円", l: "4ヶ月短期集中コースの入学料＋受講料" },
              { v: "33/41名", l: "4ヶ月コース 令和5年度の就職者／入講者" },
              { v: "最大80%", l: "専門実践教育訓練の給付率（年間上限64万円）" },
              { v: "2029年9月", l: "厚労省の指定期間の終わり（両コース）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">ディープロ（DPro）は、株式会社ダイビック（横浜市）が運営する<strong>未経験者向けのオンラインプログラミングスクール</strong>です。4ヶ月・6ヶ月の2コースは厚生労働省の<strong>専門実践教育訓練の指定講座</strong>で、検索システムには施設から報告された年度別の実績が載っています。4ヶ月短期集中コースは<strong>令和5年度に41名が入講し、36名が修了、33名が就職</strong>しました（就職・在職者率80.5%）。6ヶ月集中コースは<strong>令和6年度の入講16名に対し修了9名</strong>でした。</p>
          <p className="text-xs text-text-muted mt-3">厚生労働省の検索システムとディープロ公式サイトの記載を{CHECKED}に確認しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>ディープロの基本データ</h2>
        <Table
          head={["項目", "Webエンジニア4ヶ月短期集中コース", "Webエンジニア6ヶ月集中コース"]}
          align="lll"
          rows={[
            ["実施方法", "通信（eラーニング）・平日10時〜19時（公式）", "通信（eラーニング）・働きながら受講可（公式）"],
            ["入学料＋受講料", "797,800円（入学料199,000円＋受講料598,800円）", "398,000円（入学料100,000円＋受講料298,000円）"],
            ["給付制度", "専門実践教育訓練（指定番号1412009-2320011-7）", "専門実践教育訓練（指定番号1412009-2320031-2）"],
            ["指定期間", "令和8年10月1日〜令和11年9月30日", "令和8年10月1日〜令和11年9月30日"],
            ["開講月", "1月・3月・5月・7月・9月・11月", "1月・3月・5月・7月・9月・11月"],
            ["修了の条件", "各Phaseの必須課題の合格・卒業課題（オリジナルのWebアプリ開発）の合格・全学習日の8割の出席", "同左（厚労省の講座詳細）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※厚生労働省 教育訓練給付制度の検索システムの講座詳細（{CHECKED}確認）。実施方法の時間帯はディープロ公式サイトの記載です。運営会社は株式会社ダイビック（特定商取引法に基づく表記）。</p>

        <h2>厚労省に報告された年度別の実績</h2>
        <p className="mb-4">検索システムの「過去の実績」欄に掲載された人数です。いずれも教育訓練施設から報告された内容がそのまま掲載されています。</p>
        <Table
          head={["コース・年度", "入講者", "修了者", "就職者", "在職者", "就職・在職者率"]}
          align="lrrrrr"
          rows={[
            ["4ヶ月 令和5年度", "41名", "36名", "33名", "0名", "80.5%"],
            ["4ヶ月 令和6年度", "15名", "13名", "12名", "0名", "80.0%"],
            ["4ヶ月 令和7年度", "0名", "0名", "0名", "0名", "−"],
            ["6ヶ月 令和6年度", "16名", "9名", "0名", "9名", "56.3%"],
            ["6ヶ月 令和7年度", "5名", "3名", "0名", "2名", "40.0%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省 教育訓練給付制度の検索システムの講座詳細（{CHECKED}確認）。6ヶ月コースの令和5年度は入講者0名のため省略しました。</p>
        <p className="mb-4">
          掲載された就職・在職者率は、いずれも「就職者＋在職者」を入講者で割った値と一致します（例：33÷41＝80.5%）。修了者で割ると、4ヶ月コースの令和5年度は91.7%（33÷36）になります。公式サイトの「30代以上でも約9割がエンジニア就職」は、集計の期間や対象の範囲が書かれていないため、当サイトでは厚労省の公表値を主な数字として扱っています。
        </p>
        <p className="mb-4">
          6ヶ月コースは働きながら学ぶ方向けで、令和6年度の修了者9名は全員が「在職者」として計上され、就職者は0名でした。転職の実績を確かめたい場合は、4ヶ月コースの数字を見る必要があります。4ヶ月コースの令和7年度は入講者が0名と報告されています。
        </p>
        <p className="mb-10">
          4ヶ月コースの受講者アンケート（講座の全体評価）は、令和5年度に回答した7名の評価平均が4.3点（5点満点）でした。回答者は修了者36名のうち一部で、厚労省の検索システムに施設から報告された集計です。
        </p>

        <h2>給付金の表示は公式サイトと厚労省で異なる</h2>
        <Table
          head={["項目", "ディープロ公式（4ヶ月コースの料金欄）", `厚労省の検索システム（${CHECKED}）`]}
          align="lll"
          rows={[
            ["指定期間", "令和5年10月1日〜令和8年9月30日", "令和8年10月1日〜令和11年9月30日（指定番号は同じ）"],
            ["給付の額・率", "最大558,460円・給付金活用で実質239,340円", "最大80%（年間上限64万円）"],
            ["当サイトの計算", "558,460円は797,800円の70%", "797,800円の80%は638,240円（実質159,560円）"],
          ]}
        />
        <p className="mb-10">
          公式サイトの料金欄は、前の指定期間と70%の給付率のまま表示されています。厚労省の検索システムでは指定が令和11年9月30日まで更新され、給付率は最大80%と表示されています。給付率は受講修了後の就職や賃金の上昇などの条件によって段階的に決まるため、実際に受け取れる額は受講前にハローワークで確認してください。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>4ヶ月コースは平日の日中に時間が要る</strong>：公式サイトでは平日10時〜19時のクラスとしており、受講規約ではフルタイムのコースについて、13時〜18時をコアタイムとして出席を求め、全学習日の8割の出席を修了の要件としています。公式サイトでは、働きながら受講する方向けに6ヶ月コースと月額制プランを案内しています。</li>
          <li><strong>就職先の業態</strong>：公式サイトの就職実績の節には、就職先の業態は自社開発と受託開発が4割、残り6割がSESと記載されています。</li>
          <li><strong>受講前に必要な知識</strong>：厚労省の講座詳細では、HTML/CSSの基礎、JavaScriptの基礎、プログラミングの基礎（アルゴリズムとデータ構造）を受講に最低限必要な知識としています。</li>
          <li><strong>解約と返金</strong>：入校日から14営業日以内の解約は全額返金、それ以降は特定商取引法の中途解約の計算に従って未受講分が返金されます（特定商取引法に基づく表記・受講規約）。</li>
        </ul>
        <p className="mb-10">他の給付金対象スクールと比べる場合は、<Link href="/review/techcamp/" className={link}>テックキャンプ</Link>や<Link href="/review/samurai-engineer/" className={link}>侍エンジニア</Link>の解説も参考にしてください。</p>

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
          <li><Link href="/review/techcamp/" className={link}>テックキャンプの解説</Link></li>
          <li><Link href="/review/samurai-engineer/" className={link}>侍エンジニアの解説</Link></li>
          <li><Link href="/review/webfree/" className={link}>ウェブフリの解説</Link></li>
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
