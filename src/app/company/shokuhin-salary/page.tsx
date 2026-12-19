import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/shokuhin-salary/" },
  title: "食品・飲料業界の年収ランキング【2026年・有価証券報告書】大手9社を一次データで比較",
  description:
    "食品・飲料大手9社の平均年収を有価証券報告書の記載値でランキングしています。アサヒGHD1,335万円・サントリー食品1,170万円・味の素1,061万円・キリンHD998万円・明治HD938万円ほかを掲載しています。持株会社単体の数値の意味、キャリア採用の入口まで一次データで解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "食品・飲料業界の年収ランキング【2026年・有価証券報告書】",
    description: "食品・飲料大手9社の平均年収を有価証券報告書の記載値でランキングしています。キャリア採用の入口も解説します。",
  },
};

// 年収は各社ページ掲載の有価証券報告書で検証した数値（決算期付き）。各社ページと必ず一致させること。
const ranking = [
  { rank: 1, slug: "asahi-ghd", name: "アサヒグループHD", salary: "約1,335万円", term: "2025年12月期", note: "直近期に+117万円上昇し、収録9社のトップです。海外ビール事業を柱とするグローバル持株会社です。", hd: true, field: "酒類・飲料" },
  { rank: 2, slug: "suntory-bf", name: "サントリー食品インターナショナル", salary: "約1,170万円", term: "2025年12月期", note: "天然水・BOSSの清涼飲料大手です。2年連続で上昇しています。", hd: false, field: "清涼飲料" },
  { rank: 3, slug: "ajinomoto", name: "味の素", salary: "約1,061万円", term: "2026年3月期", note: "食品×バイオ×半導体材料(ABF)を展開しています。平均勤続18.9年の長期就業型です。", hd: false, field: "食品・バイオ" },
  { rank: 4, slug: "kirin-hd", name: "キリンHD", salary: "約998万円", term: "2025年12月期", note: "ビール・飲料に加え医薬(協和キリン)を持ち、食から医へ事業を広げる持株会社です。", hd: true, field: "酒類・飲料・医薬" },
  { rank: 5, slug: "meiji-hd", name: "明治HD", salary: "約938万円", term: "2026年3月期", note: "ヨーグルト・チョコ最大手の食品事業と、医薬事業の2本柱です。", hd: true, field: "乳製品・菓子・医薬" },
  { rank: 6, slug: "yakult", name: "ヤクルト本社", salary: "約854万円", term: "2026年3月期", note: "乳酸菌研究を核に、日本のほか海外39の国と地域で事業を展開しています(有価証券報告書)。", hd: false, field: "乳酸菌飲料" },
  { rank: 7, slug: "nissin-hd", name: "日清食品HD", salary: "約842万円", term: "2026年3月期", note: "平均39.5歳・勤続8.7年(HD単体)と、食品大手では珍しい流動型の構成です。", hd: true, field: "即席麺" },
  { rank: 8, slug: "toyo-suisan", name: "東洋水産（マルちゃん）", salary: "約698万円", term: "2026年3月期", note: "即席麺・水産の大手です。米国・メキシコの海外即席麺事業が最大のセグメントで、2026年3月期は売上高2,481億円(前期比6.1%増)でした(有価証券報告書)。", hd: false, field: "即席麺・水産" },
  { rank: 9, slug: "calbee", name: "カルビー", salary: "約685万円", term: "2026年3月期", note: "スナック最大手です。2026年3月期から無期転換社員1,338名を従業員数に含めており、前期819万円とは算定範囲が異なります。有価証券報告書に記載の対前事業年度増減率は+0.6%です。", hd: false, field: "スナック菓子" },
];

const faqData = [
  {
    q: "食品・飲料業界で平均年収が一番高いのはどこですか？",
    a: "各社の有価証券報告書の原本(2026年12月17日確認)では、アサヒグループホールディングスが約1,335万円(2025年12月期・持株会社単体)でトップです。サントリー食品インターナショナル約1,170万円、味の素約1,061万円が続きます。アサヒ・キリン・明治・日清食品は持株会社単体の数値で、事業会社の平均とは母集団が異なる点にご注意ください。",
  },
  {
    q: "持株会社(HD)の年収と事業会社の年収は違うのですか？",
    a: "違います。有価証券報告書の平均年間給与は「提出会社単体」の数値で、持株会社の場合は本社機能に勤める社員中心の平均です。アサヒビールやキリンビールなど事業会社の全社員平均とは異なります。なお、2026年3月期の有価証券報告書には主な事業会社の値も記載されており、株式会社明治は8,517千円、日清食品株式会社は7,622,267円です(12月期のアサヒ・キリンの有価証券報告書には事業会社の平均年間給与の記載がありません)。グループの給与水準を示す参考指標としてご覧ください。",
  },
  {
    q: "ビール3社(アサヒ・キリン・サントリー)の年収に差はありますか？",
    a: "比較できる範囲では、アサヒGHD約1,335万円(HD単体)・サントリー食品約1,170万円(清涼飲料事業会社)・キリンHD約998万円(HD単体)です(2025年12月期)。ただしサントリーホールディングス本体は非上場で有価証券報告書の公表値がなく、3社とも母集団が異なるため、水準の目安としてご覧ください。",
  },
  {
    q: "食品業界の年収は上がっていますか？",
    a: "会社により分かれます(各社の有価証券報告書の原本で2026年12月17日に確認)。アサヒGHD(+117万円)・明治HD(+29万円)・味の素(+25万円)・ヤクルト本社(+16万円)・サントリー食品(+9万円で2年連続上昇)は上昇し、東洋水産は+0.1%とほぼ横ばいでした。一方、日清食品HDは△4.3%、キリンHDは約2万円の減少です。カルビーは前期比134万円低下していますが、2026年3月期から無期転換社員1,338名を従業員数に含めたことで算定範囲が変わっており、有価証券報告書に記載の対前事業年度増減率は+0.6%です。業績と算定範囲の両方で数値が動くため、単年ではなく、推移と注記をあわせてご確認いただくことをおすすめします。",
  },
  {
    q: "食品大手の中途採用はどこに応募すればいいですか？",
    a: "アサヒグループHD(asahigroup-holdings.com/careers/)・味の素・キリンHD・明治HD・日清食品HD・東洋水産(maruchan.co.jp/recruit/)は、公式サイトの採用情報ページを2026年12月18日に確認しています。サントリー食品インターナショナルは、サントリーグループの採用情報ページ(suntory.co.jp/recruit/careers/)を2026年12月19日に確認しています(経験者採用18職種のうち募集中8職種)。ヤクルト本社は、公式サイトがシステムメンテナンス中で、2026年12月19日時点でも採用ページ(yakult.co.jp/saiyou/)を閲覧できませんでした。公式採用サイトが案内しているHRMOSの募集職種一覧では、2026年12月19日時点でキャリア採用4職種(うち3職種は海外駐在前提)が掲載されていました。カルビーは公式FAQで既卒(中途)採用の問い合わせを受け付けておらず、求人サイト・情報誌などの掲載元のエージェントへ問い合わせるよう案内しています(2026年12月18日確認)。研究開発・生産技術・マーケティングの専門職採用が中心で、非公開求人も多いため、メーカーに強い転職エージェントやスカウト型サービスの併用が有効です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "食品・飲料業界の年収ランキング【有価証券報告書準拠】",
  dateModified: "2026-12-19",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/shokuhin-salary/" },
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

export default function ShokuhinSalaryRanking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "食品・飲料業界の年収ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            食品・飲料業界の年収ランキング【2026年・有価証券報告書】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            食品・飲料大手9社の平均年収を、有価証券報告書の記載値（平均年間給与・決算期明記）のみにもとづいてランキングしています。ネット上に多い「推定年収」ではなく、各社がEDINETに提出した一次データにもとづく数値です。持株会社と事業会社の違い、中途採用の入口もあわせて解説します。
          </p>
        </div>

        <h2>有価証券報告書準拠 食品・飲料業界年収ランキング</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">順位</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">主領域</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年間給与（有価証券報告書）</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">決算期</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((r) => (
                <tr key={r.slug} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.rank}位</td>
                  <td className="py-3 px-4">
                    <Link href={`/company/${r.slug}/`} className="text-teal font-bold hover:underline">{r.name}</Link>
                    {r.hd && <span className="ml-2 text-xs bg-warm-gray rounded-full px-2 py-0.5 text-text-muted">HD単体値</span>}
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{r.field}</td>
                  <td className="py-3 px-4 font-bold text-navy">{r.salary}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.term}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各社の有価証券報告書「従業員の状況」に記載された平均年間給与（提出会社・賞与含む）です。直近3期分を各社の有価証券報告書の原本（EDINET）で2026年12月17日に確認しました。金額は万円未満を切り捨て、増減額は切り捨て後の値の差で示しています。アサヒ・キリン・明治・日清食品は持株会社単体の数値です。12月期と3月期が混在するため、単純比較の際は時点差にご留意ください。
        </p>

        <h2>食品・飲料9社の平均年間給与の推移（直近3期・有価証券報告書の原本）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2024年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2025年3月期</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">2026年3月期</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "アサヒグループHD（12月期）", d1: "S100T4G7", v1: "12,326,738円", d2: "S100VHC1", v2: "12,181,758円", d3: "S100YSGA", v3: "13,351,606円" },
                { name: "サントリー食品インターナショナル（12月期）", d1: "S100T62P", v1: "11,142,087円", d2: "S100VHVQ", v2: "11,611,682円", d3: "S100XSOA", v3: "11,708,279円" },
                { name: "味の素", d1: "S100TNWR", v1: "10,727,465円", d2: "S100VXJA", v2: "10,367,410円", d3: "S100Y992", v3: "10,613,479円" },
                { name: "キリンHD（12月期）", d1: "S100T4MO", v1: "9,565,557円", d2: "S100VH7L", v2: "10,007,382円", d3: "S100XTVS", v3: "9,985,539円" },
                { name: "明治HD", d1: "S100TW0N", v1: "10,368千円", d2: "S100W6WK", v2: "9,098千円", d3: "S100YILP", v3: "9,380千円" },
                { name: "ヤクルト本社", d1: "S100TLP1", v1: "9,067,789円", d2: "S100W0D2", v2: "8,384,792円", d3: "S100YCBJ", v3: "8,549,009円" },
                { name: "日清食品HD", d1: "S100TR1G", v1: "7,721,488円", d2: "S100W2GG", v2: "8,805,270円", d3: "S100YEWB", v3: "8,425,365円" },
                { name: "東洋水産", d1: "S100TTWS", v1: "6,370千円", d2: "S100W6LA", v2: "6,982千円", d3: "S100YDW0", v3: "6,986千円" },
                { name: "カルビー", d1: "S100TQWG", v1: "7,702千円", d2: "S100VYXR", v2: "8,199千円", d3: "S100YEHI", v3: "6,856千円" },
              ].map((r) => (
                <tr key={r.name} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.name}</td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d1}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v1}</a></td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d2}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v2}</a></td>
                  <td className="py-3 px-4"><a href={`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${r.d3}.pdf`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{r.v3}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※提出会社の平均年間給与を、各期の有価証券報告書の原本（EDINET、2026年12月17日確認）から記載単位のまま転記しています。金額から原本のPDFを開けます。「12月期」の会社は、左から2023年・2024年・2025年の12月期の値です。算定範囲は期によって変わる場合があります。
        </p>

        <h2>各社の特徴と転職ガイド</h2>
        <div className="space-y-4 mb-8">
          {ranking.map((r) => (
            <div key={r.slug} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <h3 className="font-bold text-navy">{r.rank}位 {r.name} <span className="text-teal">{r.salary}</span><span className="text-xs text-text-muted ml-1">（{r.term}）</span></h3>
                <Link href={`/company/${r.slug}/`} className="text-teal text-sm hover:underline">転職ガイドを見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{r.note}</p>
            </div>
          ))}
        </div>

        <h2>ランキングを見るときの3つの注意点</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">「HD単体値」は本社の平均</h3>
            <p className="text-xs text-text-secondary leading-relaxed">持株会社の有価証券報告書の数値は本社機能スタッフ中心の平均です。事業会社(アサヒビール・キリンビール等)の職種別水準は求人票や転職エージェント経由でご確認ください。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">平均は年齢・勤続で上振れ</h3>
            <p className="text-xs text-text-secondary leading-relaxed">食品は平均勤続15〜19年の長期就業型が多く(味の素18.9年・明治HD18年)、全社員平均は高く出ます。中途入社時の提示額とは異なります。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">業績連動・決算期で変動</h3>
            <p className="text-xs text-text-secondary leading-relaxed">賞与の業績連動や算入範囲の変更で年度により大きく動きます(アサヒ+117万円、カルビーは算定範囲の変更で-134万円)。12月期と3月期の混在にもご留意ください。</p>
          </div>
        </div>

        <h2>食品・飲料業界の転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          食品大手は研究・生産技術・マーケティングの専門職採用が中心で、非公開求人も多い業界です。複数の転職エージェントに登録し、求人と情報を幅広く集めることをおすすめします。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "業界最大級の求人数を有するエージェントです。食品メーカーの研究開発から営業・本社機能まで幅広い求人を扱っています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。メーカー系の同業比較・年収レンジ把握がしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。ブランドマーケ・経営企画などハイクラス職の市場価値の把握に適しています。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ハイクラス・外資系に強みがあります。グローバル食品メーカーの管理職ポジションの紹介に適しています。" },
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
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">食品・飲料業界への転職を考えたら</h2>
          <p className="text-white/70 text-sm mb-6">各社の転職ガイドで一次データを確認したうえで、ポジションごとの詳細は転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/seiyaku-salary/" className="btn-outline px-8 py-3">製薬の年収ランキングも見る</Link>
            <Link href="/company/maker-salary/" className="btn-outline px-8 py-3">メーカーの年収ランキングも見る</Link>
            <Link href="/company/" className="btn-accent px-8 py-3">企業別転職ガイド一覧を見る</Link>
          </div>
        </div>
      </article>
    </>
  );
}
