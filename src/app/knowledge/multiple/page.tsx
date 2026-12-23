import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { DODA, STATS_CONFIRMED_AT } from "@/data/stats";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/multiple/" },
  title: "転職エージェントの複数利用・掛け持ち｜メリデメとおすすめ組み合わせ",
  description:
    "転職エージェントを複数掛け持ちで利用するメリット・デメリット、おすすめの組み合わせ、注意点を解説し、効率的に転職活動を進める方法を紹介します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職エージェントの複数利用・掛け持ち｜メリデメとおすすめ組み合わせ",
    description: "転職エージェントを複数利用するメリット・デメリットと、おすすめの組み合わせを解説します。",
  },
};

const faqData = [
  { q: "転職エージェントを複数利用してもよいですか？", a: "はい、複数利用は一般的で、多くのエージェントも複数利用を前提としたサービスを提供しています。2〜3社の併用がおすすめです。" },
  { q: "複数利用していることは伝えるべきですか？", a: "はい、他の転職エージェントも利用している旨を伝えることをおすすめします。同じ企業に重複応募するリスクを防げますし、担当者がより積極的にサポートしてくれる場合もあります。" },
  { q: "何社くらいが適切ですか？", a: "2〜3社が最も効率的です。4社以上になると、連絡の管理やスケジュール調整が大変になり、かえって転職活動の質が下がる可能性があります。" },
  { q: "同じ求人に複数のエージェントから応募してしまったらどうなりますか？", a: "重複応募は企業側に悪い印象を与える可能性があります。応募済みの企業を各エージェントに伝え、重複を防ぐことが有効です。" },
  { q: "途中で1社に絞っても問題ないですか？", a: "はい、問題ありません。面談や求人紹介を受けた結果、自分に合わないと感じたエージェントは利用を中止して構いません。その際は、担当者に一言伝えることをおすすめします。" },
  { q: "複数利用する場合のスケジュール管理のコツは？", a: "スプレッドシートなどで、各エージェントからの求人、応募状況、面接日程を一元管理することをおすすめします。エージェント名、企業名、選考状況、面接日を記録しておくと混乱を防げます。" },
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

export default function MultiplePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "転職知識", href: "/" },
          { name: "複数利用・掛け持ち" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職エージェントの複数利用・掛け持ち
          </h1>

          <div className="rounded-xl overflow-hidden my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/column-img/ts-multiple.jpg" alt="複数サービスの併用をイメージした静物" className="w-full h-auto" />
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職エージェントは「複数登録したほうがよい」とよく言われます。
            その主な理由は、求人の好みではなく<strong>必要な応募数</strong>にあります。
            dodaの公表値では、転職成功者の平均応募社数は<strong>{DODA.avgApplications}社</strong>、
            書類通過率は約{DODA.docPassPct}%、応募からの内定率は約{DODA.offerPct}%です。
            <strong>1社の内定を得るのに、およそ{DODA.appsPerOffer}社の応募が必要</strong>になる計算です。
            この数を1社の転職エージェントの保有求人だけで確保できるかどうかが、
            複数登録を判断する実質的な基準になります。
          </p>
        </div>

        {/* 承：なぜ母数が要るのか（2026-10-08 追加） */}
        <h2>「2〜3社」が目安とされる理由</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          {[
            { v: `${DODA.avgApplications}社`, l: "転職成功者の平均応募社数" },
            { v: `約${DODA.docPassPct}%`, l: "書類選考の通過率" },
            { v: `約${DODA.offerPct}%`, l: "応募からの内定率" },
            { v: `${DODA.appsPerOffer}社`, l: "内定1社に必要な応募数" },
          ].map((x) => (
            <div key={x.l} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{x.v}</p>
              <p className="text-xs text-text-muted mt-1 leading-relaxed">{x.l}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-6">出典：{DODA.source}（{STATS_CONFIRMED_AT}に当サイトで確認）。</p>
        <p className="text-text-secondary leading-relaxed mb-5">
          応募したい求人が20〜30社分必要で、そのうち「条件に本当に合うもの」だけを選ぶとなると、
          紹介を受ける求人の母数はその数倍が必要です。1社の転職エージェントで足りることもありますが、
          <strong>職種が限定的なほど不足しやすくなります</strong>。
          複数登録は「保険」ではなく、<strong>母数を確保するための手段</strong>です。
        </p>
        <div className="glass-card p-5 mb-10">
          <p className="font-bold text-navy mb-2">年代による平均応募社数の違い</p>
          <div className="flex flex-wrap gap-5">
            {DODA.byAge.map((a) => (
              <div key={a.age}>
                <p className="text-xs text-text-muted">{a.age}</p>
                <p className="text-lg font-extrabold text-navy">平均{a.n}社</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-text-secondary mt-3 leading-relaxed">
            40代になると平均{DODA.byAge[2].n}社です。応募数を増やすよりも、
            <strong>応募する1社ごとの精度</strong>が結果を左右する段階に入ります。
            この年代では、転職エージェントを増やすより「自分の経験を正確に理解してくれる1〜2社」に絞るほうが有効な場合があります。
          </p>
        </div>

        {/* メリット・デメリット */}
        <h2>複数利用のメリット・デメリット</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="bg-teal/5 rounded-2xl p-5 border border-teal/10">
            <h3 className="font-bold text-teal mb-3">メリット</h3>
            <ul className="space-y-2">
              {[
                "より多くの求人にアクセスできます",
                "異なる視点のアドバイスを受けられます",
                "非公開求人の幅が広がります",
                "担当者を比較できます",
                "特定のエージェントへの依存を避けられます",
                "複数の面接対策を受けることで準備が充実します",
              ].map((m, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>{m}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-warm-gray rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-navy-light mb-3">デメリット</h3>
            <ul className="space-y-2">
              {[
                "連絡の管理に手間がかかります",
                "スケジュール調整が複雑になります",
                "同じ企業へ重複応募するリスクがあります",
                "各エージェントへの対応に時間がかかります",
                "情報が多く、判断に迷うことがあります",
              ].map((d, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-text-muted mt-0.5 flex-shrink-0">&#9651;</span>{d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* おすすめ組み合わせ */}
        <h2>おすすめの組み合わせパターン</h2>
        <div className="space-y-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">パターン1：幅広く求人を探したい方</h3>
            <p className="text-sm text-text-secondary">
              <strong>リクルートエージェント</strong>（総合型・公開と非公開の求人を紹介）＋ <strong>doda</strong>（サイト機能も活用）の組み合わせです。
              両方に登録することで、公開求人と非公開求人の両方を比較できます。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">パターン2：20代・第二新卒の方</h3>
            <p className="text-sm text-text-secondary">
              <strong>マイナビ転職エージェント</strong>（20代の支援に強い）＋ <strong>リクルートエージェント</strong>（求人数の幅）の組み合わせです。
              若手向けのサポートと豊富な選択肢を両立できます。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">パターン3：ハイクラス・キャリアアップを目指す方</h3>
            <p className="text-sm text-text-secondary">
              <strong>ビズリーチ</strong>（ハイクラス・スカウト型）＋ <strong>JACリクルートメント</strong>（外資系・管理職に強い）の組み合わせです。
              高年収の求人と専門性の高いサポートを受けられます。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">パターン4：バランス重視の方</h3>
            <p className="text-sm text-text-secondary">
              <strong>リクルートエージェント</strong>＋ <strong>doda</strong>＋ <strong>マイナビ転職エージェント</strong>の3社併用です。
              大手3社の強みを組み合わせることで、求人の網羅性とサポートの質を最大化できます。
            </p>
          </div>
        </div>

        <h2>よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            複数の転職エージェントへの登録について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            2〜3社に登録して比較することで、ご自身に合う求人やサポートを見極めやすくなります。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/review/recruit-agent/" className="btn-accent px-8 py-3">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary px-8 py-3 bg-navy-light">
              dodaの詳細
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
            </Link>
            <Link href="/compare/recruit-vs-doda/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェント vs doda
            </Link>
            <Link href="/review/deaeru-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              3社を紹介する出会えるエージェント
            </Link>
            <Link href="/knowledge/tenshoku-obosu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">転職の応募数の目安</Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
