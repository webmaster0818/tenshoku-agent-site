import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-site-koshinbi/" },
  title: "転職サイトの更新日一覧｜doda・マイナビ転職・日経転職版などの更新曜日を公式で確認【2026年12月】",
  description:
    "転職サイトの求人の更新日を公式ヘルプと法人向けページで確認しました。dodaの求人広告は月・木曜、マイナビ転職は火・金曜、日経転職版の直接応募求人は原則金曜です。随時更新のサービスとハローワークの更新頻度、曜日を確認できなかったサイトも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職サイトの更新日一覧【公式の記載で確認】",
    description: "求人が更新される曜日と掲載期間を、各サービスの公式の記載で一覧にしています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";
const ROWS = [
  {
    "k": "doda（求人広告）",
    "d": "毎週 月曜・木曜",
    "p": "4週間",
    "b": "法人向けページ「求人原稿の掲載開始日は月曜日、木曜日の週2回です」"
  },
  {
    "k": "doda X",
    "d": "毎週 月曜・木曜（dodaエージェントサービスの求人）／随時（ヘッドハンター求人）",
    "p": "記載を確認できず",
    "b": "doda X ヘルプ No.843"
  },
  {
    "k": "マイナビ転職",
    "d": "毎週 火曜・金曜",
    "p": "4週間（標準）",
    "b": "ヘルプ「求人情報は、毎週火曜日・金曜日に更新され」"
  },
  {
    "k": "日経転職版",
    "d": "原則 毎週金曜（直接応募求人）／随時（転職エージェントの求人）",
    "p": "記載を確認できず",
    "b": "よくあるご質問「求人の情報更新日はいつですか？」"
  },
  {
    "k": "Green",
    "d": "随時",
    "p": "記載を確認できず",
    "b": "よくある質問「掲載企業の情報や求人情報は、随時更新しています」"
  },
  {
    "k": "ハローワークインターネットサービス",
    "d": "概ね30分ごと",
    "p": "記載を確認できず",
    "b": "よくあるご質問「受理された最新の求人情報を、概ね30分毎に更新しています」"
  }
];
const WEEK = [
  {
    "d": "月曜",
    "v": "doda（求人広告）、doda X（dodaエージェントサービスの求人）"
  },
  {
    "d": "火曜",
    "v": "マイナビ転職"
  },
  {
    "d": "水曜",
    "v": "定期更新として確認できたサービスはなし"
  },
  {
    "d": "木曜",
    "v": "doda（求人広告）、doda X（dodaエージェントサービスの求人）"
  },
  {
    "d": "金曜",
    "v": "マイナビ転職、日経転職版（直接応募求人・原則）"
  },
  {
    "d": "曜日の定めなし",
    "v": "Green、ハローワークインターネットサービス、日経転職版とdoda Xの紹介会社・ヘッドハンターの求人"
  }
];
const faq = [
  {
    "q": "dodaの求人の更新日はいつですか？",
    "a": "dodaの法人向けページには「求人原稿の掲載開始日は月曜日、木曜日の週2回です」と記載されています。ハイクラス向けのdoda Xも、dodaエージェントサービスの求人は毎週月曜日と木曜日に更新され、ヘッドハンター求人は随時更新されます（2026年12月23日確認）。"
  },
  {
    "q": "マイナビ転職の更新日はいつですか？",
    "a": "毎週火曜日と金曜日です。公式ヘルプに記載があり、法人向けページでも原則として火曜日と金曜日が掲載開始日・更新日とされています。祝日や長期休暇などで通常と異なるスケジュールになる場合があります。"
  },
  {
    "q": "転職サイトの求人はどのくらいの期間掲載されますか？",
    "a": "dodaの求人広告は4週間、マイナビ転職の標準の掲載期間は4週間、typeは基本4週間と、それぞれの法人向けページに記載されています。掲載の延長や早期終了もあり得るため、応募の締切は各求人の掲載終了予定日で確認してください。"
  },
  {
    "q": "更新日に応募すると選考で有利になりますか？",
    "a": "更新日の応募が選考で有利になるという公式の記載は、確認した範囲では見当たりませんでした。更新日を知る利点は、新しい求人を早く見つけ、掲載期間が残っているうちに応募書類を準備できることです。"
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  {
    "label": "doda 法人向け「doda求人広告・転職サイト掲載サービス」（掲載開始日・掲載期間）",
    "url": "https://www.saiyo-doda.jp/service/careers"
  },
  {
    "label": "doda X ヘルプ No.843「求人検索の求人の更新頻度を教えてください」",
    "url": "https://faq.doda.jp/faq/show/843?category_id=118&site_domain=dodaX_default"
  },
  {
    "label": "マイナビ転職 ヘルプ「マイナビ転職」とは？",
    "url": "https://tenshoku.mynavi.jp/help/environment/001/"
  },
  {
    "label": "マイナビ転職 法人向け「マイナビ転職の掲載日はいつ？」（掲載開始日・掲載期間）",
    "url": "https://tenshoku.mynavi.jp/publish_inquire/knowhow/01_job-posting-dates"
  },
  {
    "label": "日経転職版 よくあるご質問「求人の情報更新日はいつですか？」",
    "url": "https://career.nikkei.com/help/jobInformation/000619/"
  },
  {
    "label": "Green よくある質問",
    "url": "https://www.green-japan.com/policies/faq"
  },
  {
    "label": "ハローワークインターネットサービス よくあるご質問（このホームページについて）",
    "url": "https://www.hellowork.mhlw.go.jp/help/question01.html"
  },
  {
    "label": "type 求人広告掲載のご案内（掲載期間）",
    "url": "https://type.jp/keisai/"
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職サイトの更新日" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">転職サイトの更新日一覧｜doda・マイナビ転職・日経転職版などの更新曜日を公式で確認【2026年12月】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
{ v: "月・木", l: "doda（求人広告）の掲載開始日" },
{ v: "火・金", l: "マイナビ転職の更新日" },
{ v: "金", l: "日経転職版の直接応募求人（原則）" },
{ v: "約30分ごと", l: "ハローワークインターネットサービス" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">転職サイトの更新日は、<strong>dodaの求人広告が毎週月曜・木曜、マイナビ転職が毎週火曜・金曜、日経転職版の直接応募求人が原則毎週金曜</strong>です。Greenや、転職エージェントが扱う求人は随時更新で、決まった曜日はありません。</p>
          <p className="text-xs text-text-muted mt-3">各サービスの公式ヘルプと法人向けページを{CHECKED}に確認しました。更新曜日は変更される場合があります。</p>
        </div>
<h2>転職サイト別の更新日と掲載期間</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">サービス</th>
<th className="p-3 text-left min-w-[8rem]">更新日</th>
<th className="p-3 text-left min-w-[8rem]">掲載期間</th>
<th className="p-3 text-left min-w-[8rem] rounded-tr-lg">公式の記載</th>
</tr>
</thead>
<tbody>
{ROWS.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3 font-bold text-navy">{x.k}</td>
<td className="p-3">{x.d}</td>
<td className="p-3">{x.p}</td>
<td className="p-3 text-text-secondary">{x.b}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※各サービスの公式ページの記載（{CHECKED}確認）。掲載期間は、企業が求人を掲載する標準の期間です。</p>
<p className="mb-10">
同じサービスの中でも、企業が直接載せる求人と、転職エージェントが扱う求人では更新の仕方が異なります。日経転職版とdoda Xは、曜日を決めて更新する求人と随時更新する求人の両方を扱っています。
転職エージェントやヘッドハンターの求人を中心に探す場合は、特定の曜日にまとめて見るよりも、新着通知を受け取る方法が向いています。
</p>
<h2>曜日別に見る更新スケジュール</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">曜日</th>
<th className="p-3 text-left min-w-[8rem] rounded-tr-lg">更新されるサービス</th>
</tr>
</thead>
<tbody>
{WEEK.map((x) => (
<tr key={x.d} className="border-b border-gray-100">
<td className="p-3 font-bold text-navy">{x.d}</td>
<td className="p-3">{x.v}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="mb-10">
dodaとマイナビ転職を併用する場合、月・火・木・金の週4日が更新日にあたります。確認の回数を減らしたいときは、<strong>金曜の夜か週末にまとめて見る</strong>と、その週の更新分を両サービスとも確認できます。
マイナビ転職は祝日や長期休暇で日程が変わる場合があると案内しているため、年末年始や大型連休の前後は、サイト上の更新日の表示も確認してください。
</p>
<h2>更新曜日を公式の記載で確認できなかったサービス</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>type</strong>：法人向けページに「掲載期間は基本4週間」とありますが、確認したページに更新曜日の記載は見当たりませんでした。</li>
<li><strong>リクナビNEXT</strong>：更新曜日を示す公式の記載を見つけられませんでした。</li>
<li><strong>エン転職・女の転職type</strong>：当サイトでは公式ページの内容を確認できていないため、曜日を掲載していません。</li>
</ul>
<p className="mb-10">
ほかの媒体で曜日が紹介されていても、現在の運用と異なる可能性があります。当サイトでは、公式の記載を確認できたサービスだけを一覧に載せています。
</p>
<h2>更新日を転職活動に生かす方法</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>検索条件を保存して更新日に見る</strong>：職種・勤務地・年収の条件を保存しておくと、更新日に新着の求人だけを確認できます。</li>
<li><strong>掲載終了日から逆算する</strong>：掲載期間が4週間の求人は、2週間後に見つけた時点で残りが約2週間です。職務経歴書は求人を見つける前に用意しておくと間に合いやすくなります。</li>
<li><strong>「更新」と「新着」を分けて見る</strong>：更新日の表示だけでは、初めて掲載された求人かどうか分からない場合があります。以前に見た求人かどうかは、企業名と職種で確認します。</li>
<li><strong>サイトに載らない求人も並行して探す</strong>：転職エージェントが扱う求人には、サイト上で公開されていないものもあります。<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>も参考にしてください。</li>
</ul>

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
<li><Link href="/review/doda/" className={link}>dodaの評判と公表データ</Link></li>
<li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントの評判</Link></li>
<li><Link href="/knowledge/when-to-start/" className={link}>転職エージェントはいつ登録すべきか</Link></li>
<li><Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link></li>
<li><Link href="/knowledge/multiple/" className={link}>複数の転職エージェントの使い方</Link></li>
<li><Link href="/review/doda-x/" className={link}>doda Xの評判と公表データ</Link></li>
<li><Link href="/review/nikkei-tenshoku/" className={link}>日経転職版の評判</Link></li>
<li><Link href="/review/green/" className={link}>Greenの評判</Link></li>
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
