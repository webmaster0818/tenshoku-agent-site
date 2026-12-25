import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/magazinehouse-dai2-shinsotsu/" },
  title: "マガジンハウスに第二新卒で入れる？2028年度の新卒採用は既卒・就業中も応募可【2001年4月2日以降生まれが条件】",
  description:
    "マガジンハウスに第二新卒で応募できるかを公式の募集要項とFAQで確認しました。2028年4月入社の採用は2001年4月2日以降生まれの大卒者が対象で、既卒や就業中の人も応募できます。本エントリーの締切は2027年2月15日12時です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マガジンハウスに第二新卒で入れる？応募条件を公式で確認",
    description: "2028年4月入社の応募資格・日程・初任給と、経験者採用の募集状況を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "マガジンハウスに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠はありません。ただし、2028年4月入社の新卒採用は、四年制大学を卒業済みの人も対象で、公式FAQは「既卒の方も現在就業中の方も、応募資格を満たしていればご応募いただけます」と回答しています。第二新卒の人は新卒採用に応募する形になります。" },
  { q: "何歳まで応募できますか？", a: "応募資格は「2001年4月2日以降生まれの方」です。2028年4月1日の時点で26歳以下の人が対象になります。" },
  { q: "応募の締切はいつですか？", a: "本エントリーの受付は2026年12月21日から2027年2月15日12時までです。WEBエントリーシート、手書きのエントリーシート、顔写真の3点をすべて提出して受付完了となり、期限後の提出はどのような理由でも受け付けないと案内されています。" },
  { q: "経験者採用で編集職に応募できますか？", a: "2026年12月25日時点で募集されていた経験者採用は「経理」の1職種だけで、実務経験が応募資格です。編集職の経験者採用は募集されていませんでした。募集職種は時期によって変わります。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "マガジンハウス 新卒採用2028 募集要項", url: "https://s.magazineworld.jp/info/recruit/2028/guideline.html" },
  { label: "マガジンハウス 新卒採用2028 よくあるご質問", url: "https://s.magazineworld.jp/info/recruit/2028/faq.html" },
  { label: "マガジンハウス 新卒採用2028 会社概要", url: "https://s.magazineworld.jp/info/recruit/2028/company.html" },
  { label: "マガジンハウス採用 新卒採用2028（エントリー受付）", url: "https://magazinehouse-recruit.snar.jp/jobboard/detail.aspx?id=t9psTL8mPok" },
  { label: "マガジンハウス採用 募集職種一覧（経験者採用・新卒採用）", url: "https://magazinehouse-recruit.snar.jp/index.aspx" },
  { label: "マガジンワールド 採用情報", url: "https://magazineworld.jp/pages/recruit" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "マガジンハウスに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マガジンハウスに第二新卒で入れる？2028年度の新卒採用は既卒・就業中も応募可【2001年4月2日以降生まれが条件】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">応募可</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">既卒・就業中の人の新卒採用への応募</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">2001年4月2日</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">この日以降に生まれた人が対象</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">2月15日</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">本エントリーの締切（2027年・12時）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">285,000円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">初任給（22歳・当社規定）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">マガジンハウスには第二新卒専用の採用枠はありませんが、新卒採用に第二新卒の人も応募できます。2028年4月入社の募集要項は、<strong>2001年4月2日以降生まれで、四年制大学を卒業した人または2028年3月までに卒業見込みの人</strong>を対象としており、公式FAQは<strong>「既卒の方も現在就業中の方も、応募資格を満たしていればご応募いただけます」</strong>と回答しています。編集部門と業務部門の一括採用で、採用人数は若干名です。</p>
          <p className="text-xs text-text-muted mt-3">マガジンハウスの新卒採用サイト・採用ページを2026年12月25日に確認しました。応募資格と日程は年度ごとに変わります。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2028年4月入社）</th>
<th className="p-3 text-left min-w-[7rem]">経験者採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">四年制大学を卒業し、いま正社員として働いている（2001年4月2日以降生まれ）</td><td className="p-3 text-text-secondary">応募できる（就業中でも可）</td><td className="p-3 text-text-secondary">募集職種の実務経験があれば応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">四年制大学を卒業し、いまは働いていない（2001年4月2日以降生まれ）</td><td className="p-3 text-text-secondary">応募できる</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2001年4月1日以前に生まれた</td><td className="p-3 text-text-secondary">対象外</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">短大・専門学校を卒業した</td><td className="p-3 text-text-secondary">四年制大学と同等の資格がなければ対象外</td><td className="p-3 text-text-secondary">同上</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※マガジンハウス 新卒採用2028の募集要項と公式FAQをもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-10">応募資格は学歴と生年月日で決まっており、職歴の有無は条件に入っていません。大学卒業後に別の会社で1〜3年働いた人でも、生年月日の条件を満たせば新卒の学生と同じ選考を受けられます。一方で、2001年4月1日以前に生まれた人は、働いた年数にかかわらず対象外です。</p>

<h2>2028年4月入社の日程と提出物</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">段階</th>
<th className="p-3 text-left min-w-[7rem]">日程</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">プレエントリー（マイページ登録）</td><td className="p-3 text-text-secondary">2026年12月4日12時に受付開始</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">本エントリー</td><td className="p-3 text-text-secondary">2026年12月21日〜2027年2月15日12時</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">筆記試験</td><td className="p-3 text-text-secondary">2027年3月上旬予定</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">一次面接</td><td className="p-3 text-text-secondary">2027年3月中旬予定</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※マガジンハウス 新卒採用2028の募集要項・エントリー受付ページ（2026年12月25日確認）。最新の日程はマイページで案内されます。</p>
<p className="mb-4">本エントリーでは、①WEBエントリーシート、②マイページからダウンロードする手書きのエントリーシート、③顔写真の3点を提出します。手書きのエントリーシートと顔写真は一度提出すると再提出できません。選考は書類選考、筆記試験、作文、面接試験などで行われます。</p>
<p className="mb-10">働きながら応募する人は、面接の日程に注意が必要です。公式FAQでは、選考は対面での実施が前提で、オンライン面接は事情を聞いたうえでの例外的な対応とされています。選考日程の個別調整にも応じていないため、3月の筆記試験と面接の時期に休みを取れるか、早めに確認しておくと安心です。</p>

<h2>待遇と会社の規模</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">内容</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">募集部門</td><td className="p-3 text-text-secondary">編集部門・業務部門の一括採用（若干名）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">初任給</td><td className="p-3 text-text-secondary">285,000円（22歳・当社規定）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務時間</td><td className="p-3 text-text-secondary">業務部門 9:30〜17:30／編集部門 10:00〜18:00（部署により異なる）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務地</td><td className="p-3 text-text-secondary">東京（中央区銀座）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">試用期間</td><td className="p-3 text-text-secondary">入社後6か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業員数</td><td className="p-3 text-text-secondary">197名（2026年12月1日現在）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※マガジンハウス 新卒採用2028の募集要項・会社概要（2026年12月25日確認）。</p>
<p className="mb-10">初任給は「22歳当社規定」と書かれています。第二新卒の人の初任給が年齢や職歴で変わるかどうかは、募集要項には記載がありません。前職の給与と比べる場合は、選考の中で確認してください。なお、マガジンハウスは厚生労働省の「女性の活躍推進企業データベース」に掲載がなく、中途採用の人数や残業時間などの公的な数値は確認できませんでした。</p>

<h2>経験者採用の募集状況</h2>
<p className="mb-4">採用ページでは、新卒と経験者の募集職種をすべて公開しているとしています。2026年12月25日時点で募集されていた経験者採用は<strong>「経理」の1職種</strong>でした。応募資格は財務会計・管理会計・税務・給与などの実務経験で、簿記2級は歓迎条件です。雇用形態は正社員または契約社員で、契約社員には正社員への転換制度があります。</p>
<p className="mb-10">編集の仕事を希望する第二新卒の人にとっては、経験者採用よりも新卒採用のほうが現実的な入口です。出版社の第二新卒の受け入れ方は会社ごとに異なり、たとえば<Link href="/knowledge/shueisha-dai2-shinsotsu/" className={link}>集英社</Link>や<Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社</Link>も定期採用の条件が個別に決まっています。複数の出版社を受ける場合は、生年月日の条件と締切を並べて確認してください。</p>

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
          <li><Link href="/knowledge/shueisha-dai2-shinsotsu/" className={link}>集英社に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/kodansha-dai2-shinsotsu/" className={link}>講談社に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ponycanyon-dai2-shinsotsu/" className={link}>ポニーキャニオンに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/zozo-dai2-shinsotsu/" className={link}>ZOZOに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
