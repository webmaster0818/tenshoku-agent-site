import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AgentHero from "@/components/AgentHero";
import A8Cta from "@/components/A8Cta";
import AgentClients from "@/components/AgentClients";

export const metadata: Metadata = {
  title: "TechClipsエージェントの利用者の声10件と公式データ｜年収の変化・求人・流れ【2026年】",
  description: "ITエンジニア専門のTechClipsエージェントを公式情報で確認しました。利用者の声10件の年収増加額は中央値150万円で、転職先は8件がITコンサルタントです。公開求人677件、申し込みから入社までの流れ、利用規約の要点も掲載しています。",
  alternates: { canonical: "/review/techclips/" },
};

const faqData = [
  {
    "q": "TechClipsエージェントの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。採用企業側が成功報酬を支払う人材紹介の標準モデルです。"
  },
  {
    "q": "どんな転職先が多いですか？",
    "a": "公式サイトの「利用者の声」10件では、8件がITコンサルタントへの転職です(2026年12月27日確認)。公式サイトは、SIer/SESから事業会社、ITコンサルタントへの転職実績が多数あると案内しています。"
  },
  {
    "q": "地方在住でも利用できますか？",
    "a": "運営会社ページでは、対象を首都圏（東京・神奈川・埼玉・千葉）と案内しています。当サイトが公開求人677件を集計したところ、勤務地欄は671件が東京都で、求人名に「リモート」を含む求人は11件でした(2026年12月27日確認)。地方の求人の有無とオンライン面談の可否は、申し込み後の電話ヒアリングでご確認ください。"
  },
  {
    "q": "申し込んだあと、どのくらいで連絡が来ますか？",
    "a": "公式サイトでは、おおよそ1営業日以内にキャリアコンサルタントから連絡があり、電話のヒアリングは15分程度と案内されています(2026年12月27日確認)。"
  },
  {
    "q": "土日や夜間に面談を受けられますか？",
    "a": "公式サイト（トップページ・ご利用の流れ・利用規約）には、面談の曜日や時間帯についての記載がありません(2026年12月27日確認)。土日・夜間に対応しているとする比較記事もありますが、当サイトでは公式の情報で確認できていません。申し込み後の電話ヒアリングで、希望する曜日と時間帯を伝えてご確認ください。"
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

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "TechClipsエージェントの特徴・公式データ" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            TechClipsエージェントの利用者の声10件と公式データ｜年収の変化・求人・流れ【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">TechClipsエージェント(テッククリップスエージェント)は、notari株式会社が運営するITエンジニア専門の転職エージェントです。SIer/SESから自社サービス企業・ITコンサルタントへの転職実績を掲げ、20代〜40代まで年代別の転職ガイドを公式に用意しています。公式サイトで確認できる情報をもとに特徴を整理します。</p>
        </div>

        <AgentHero slug="techclips" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>ITエンジニア専門の転職エージェント</strong>です。SIer/SESから自社サービス・ITコンサルタントへの転職実績多数と公式に掲げています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>高マッチング率を強みとして訴求しています</strong>(公式サイト表記)。エンジニア経験者のキャリアアップ転職向けの設計です。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>利用は無料</strong>です。公開求人の検索や紹介企業例も公式サイトで確認できます。</span></li>
          </ul>
        </div>

        <h2>TechClipsエージェントの基本データ【2026年12月27日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">TechClipsエージェント(ITエンジニア専門の転職エージェント)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">notari株式会社（2014年12月設立・代表取締役 今城博史・東京都港区南青山3丁目8-40 青山センタービル2階）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">許可番号</th><td className="px-3 py-2 border-b">有料職業紹介事業 13-ユ-308393</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">特化領域</th><td className="px-3 py-2 border-b">ITエンジニアの転職(SIer/SESから自社サービス・ITコンサルタントへ等)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象年代</th><td className="px-3 py-2 border-b">20代〜40代(公式サイトに年代別転職ガイドあり)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">agent.tech-clips.com</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：TechClipsエージェント公式サイト(agent.tech-clips.com)・利用規約、運営会社notari株式会社の公式サイト（notari.co.jp）、2026年12月27日確認。</p>

        <h2>利用者の声10件にみる年収と職種の変化</h2>
        <p>公式サイトの<a href="https://agent.tech-clips.com/voices/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">利用者の声</a>に掲載されている10件を、当サイトで集計しました。10件とも年収が上がっており、増加額は80万〜240万円、中央値は150万円です。転職先は8件がITコンサルタントで、自社サービス企業への転職は10件の中では確認できませんでした。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">年齢</th><th className="bg-gray-50 text-left px-3 py-2 border-b">転職前の職種</th><th className="bg-gray-50 text-left px-3 py-2 border-b">転職後の職種</th><th className="bg-gray-50 text-left px-3 py-2 border-b">年収の変化</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">29歳</td><td className="px-3 py-2 border-b">テストエンジニア</td><td className="px-3 py-2 border-b">テスト設計者</td><td className="px-3 py-2 border-b">300万円 → 380万円（+80万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">48歳</td><td className="px-3 py-2 border-b">エクスペリエンスデザイナー</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">1,200万円 → 1,400万円（+200万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">47歳</td><td className="px-3 py-2 border-b">プロジェクトマネージャー</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">650万円 → 800万円（+150万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">25歳</td><td className="px-3 py-2 border-b">データアナリスト</td><td className="px-3 py-2 border-b">CRMコンサルタント</td><td className="px-3 py-2 border-b">350万円 → 460万円（+110万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">40歳</td><td className="px-3 py-2 border-b">ITエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">800万円 → 950万円（+150万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">25歳</td><td className="px-3 py-2 border-b">ITエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">300万円 → 500万円（+200万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">49歳</td><td className="px-3 py-2 border-b">ITエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">800万円 → 1,000万円（+200万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">36歳</td><td className="px-3 py-2 border-b">ITエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">600万円 → 750万円（+150万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">29歳</td><td className="px-3 py-2 border-b">バックエンドエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">500万円 → 650万円（+150万円）</td></tr>
              <tr><td className="px-3 py-2 border-b">37歳</td><td className="px-3 py-2 border-b">バックエンドエンジニア</td><td className="px-3 py-2 border-b">ITコンサルタント</td><td className="px-3 py-2 border-b">860万円 → 1,100万円（+240万円）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：TechClipsエージェント公式サイト「利用者の声」（2026年12月27日確認）。公式サイトが選んで掲載した事例のため、利用者全体の平均を示すものではありません。</p>

        <h2>第三者の口コミ8件の内容（評価する声・不満の声）</h2>
        <p>公式サイト以外の口コミとして、<a href="https://jobs.qiita.com/tech-clips/" target="_blank" rel="noopener nofollow" className="text-teal underline">Qiita Job Changeの記事</a>（最終更新日：2026年12月7日）に掲載されている8件を、当サイトで内容別に分類しました（2026年12月27日確認）。件数が少ないため、当サイトでは評点を掲載していません。</p>
        <h3 className="font-bold text-navy mt-6 mb-2">評価する声（4件）</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-text-secondary mb-4">
          <li>担当者が状況や希望を丁寧にヒアリングしてくれた（1件）</li>
          <li>書類の書き方の指導、面接対策、模擬面接が役立った（2件）</li>
          <li>公式サイトの求人検索が条件で絞り込めて見やすかった（1件）</li>
        </ul>
        <h3 className="font-bold text-navy mt-6 mb-2">不満の声（4件）</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-text-secondary mb-4">
          <li>紹介された求人が期待より少なかった（2件）</li>
          <li>実務経験やスキルがないと利用しにくい（1件）</li>
          <li>担当者の対応が遅かった（1件）</li>
        </ul>
        <p>求人の少なさを挙げる声については、当サイトで公開求人を集計した結果（後述）でも、勤務地欄が東京都の求人がほぼすべてでした。首都圏以外での転職を希望される方や実務経験が浅い方は、ほかの転職エージェントとの併用をおすすめします。</p>
        <p className="text-xs text-text-muted mb-8">このほか、キャリ評に3件（利用時期は2015年〜2017年）、Best-Wに4件（投稿は2019年〜2020年）の口コミが掲載されています。いずれも利用・投稿から6年以上が経過しており、現在のサービス内容と異なる可能性があるため、当サイトの分類には含めていません。また、利用者アンケートを実施したとする比較記事もありますが、回答数が記載されていないため引用していません（いずれも2026年12月27日確認）。</p>

        <h2>公式サイトの実績表記と確認したい点</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公式サイトの表記</th><th className="bg-gray-50 text-left px-3 py-2 border-b">当サイトの補足</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">公開求人</td><td className="px-3 py-2 border-b">677件（求人検索の件数）</td><td className="px-3 py-2 border-b">登録後に非公開求人も紹介すると案内されています。保有求人は「5,000件を超える」と記載されています。</td></tr>
              <tr><td className="px-3 py-2 border-b">紹介できる企業</td><td className="px-3 py-2 border-b">1,000社以上</td><td className="px-3 py-2 border-b">求人例は東京・神奈川・埼玉・千葉のものが掲載されています。</td></tr>
              <tr><td className="px-3 py-2 border-b">年収</td><td className="px-3 py-2 border-b">年収UP率95%、年収500万円以上の求人のみ</td><td className="px-3 py-2 border-b">利用者の声10件のうち2件は、転職後の年収が500万円未満です（380万円・460万円）。また、公開求人の一覧には年収の下限額が表示されていないため、一覧からは確認できません（後述）。</td></tr>
              <tr><td className="px-3 py-2 border-b">選考</td><td className="px-3 py-2 border-b">書類通過率80%超、書類通過後の内定率50%以上</td><td className="px-3 py-2 border-b">集計した期間と人数は記載されていません。</td></tr>
              <tr><td className="px-3 py-2 border-b">入社後</td><td className="px-3 py-2 border-b">転職後1年以内の離職者ゼロ</td><td className="px-3 py-2 border-b">運営会社ページの企業向けの説明には「2018年7月〜2025年5月 退職者0」と注記されています。2025年6月以降の状況、確認の方法、対象人数は記載されていません。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://agent.tech-clips.com/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">公式サイト</a>、<a href="https://agent.tech-clips.com/jobs/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">求人情報</a>、<a href="https://agent.tech-clips.com/services/aboutagent/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">TechClips Agentとは</a>、<a href="https://agent.tech-clips.com/services/flow/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">ご利用の流れ</a>、<a href="https://agent.tech-clips.com/company/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">運営会社</a>（2026年12月27日確認）。</p>

        <h2>公開求人677件の勤務地と年収の表示（当サイト集計）</h2>
        <p>公式サイトの<a href="https://agent.tech-clips.com/jobs/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">求人一覧</a>の全34ページを当サイトで確認し、各求人の勤務地欄と年収欄を集計しました（2026年12月27日確認）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">件数</th><th className="bg-gray-50 text-left px-3 py-2 border-b">当サイトの補足</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">勤務地欄が東京都</td><td className="px-3 py-2 border-b">671件（ほか6件は空欄）</td><td className="px-3 py-2 border-b">運営会社ページでは、対象を首都圏（東京・神奈川・埼玉・千葉）と案内しています。</td></tr>
              <tr><td className="px-3 py-2 border-b">求人名に「リモート」を含む</td><td className="px-3 py-2 border-b">11件</td><td className="px-3 py-2 border-b">「日本全国からのフルリモートOK」と記載された求人も1件あります。</td></tr>
              <tr><td className="px-3 py-2 border-b">求人名に「大阪」を含む</td><td className="px-3 py-2 border-b">6件</td><td className="px-3 py-2 border-b">勤務地欄は東京都の住所になっている求人もあります。詳細は求人ページでご確認ください。</td></tr>
              <tr><td className="px-3 py-2 border-b">年収欄が「応相談」</td><td className="px-3 py-2 border-b">429件（約63%）</td><td className="px-3 py-2 border-b">金額は面談・応募の段階で確認する必要があります。</td></tr>
              <tr><td className="px-3 py-2 border-b">年収欄が上限額のみの表示</td><td className="px-3 py-2 border-b">248件（約37%）</td><td className="px-3 py-2 border-b">上限額は500万〜で、中央値は900万円です。下限額を表示した求人はありませんでした。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：TechClipsエージェント公式サイト「求人情報」（全34ページ、2026年12月27日確認）。公開求人は保有求人の一部で、件数は日々変わります。数値は確認時点の目安としてご覧ください。</p>

        <h2>申し込みから入社までの流れ</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-text-secondary mb-4">
          <li>申し込み後、おおよそ1営業日以内に連絡があり、電話で15分程度のヒアリングと面談の日程調整を行います。</li>
          <li>履歴書・職務経歴書をもとに面談し、転職するかどうかも含めて整理します。</li>
          <li>応募先の提案を受け、書類の添削と面接練習を行ってから応募します。</li>
          <li>内定後は、条件の交渉や退職手続きの相談ができます。</li>
        </ol>
        <p>公式の<a href="https://agent.tech-clips.com/cases/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">転職事例</a>は2件公開されています。1件は面談2回と面接練習5回で、最初の面談から内定まで約半年です。もう1件は面談3回、約3か月で、4社に応募して書類を通過したのは1社でした。急いで転職先を決めたい場合は、初回の面談で希望の時期を伝えてください。</p>
        <p className="text-xs text-text-muted mb-8"><a href="https://agent.tech-clips.com/terms/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">利用規約</a>では、企業へ推薦する前に応募の意思と個人情報の提供への同意を確認すること（第4条）、申し出によりいつでも利用を終了できること（第7条）が定められています。</p>

        <h2>TechClipsエージェントの特徴</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">SIer/SESからの脱出に強い訴求</h3><p className="text-sm text-text-secondary leading-relaxed">「SIerからの脱出」を公式サイトの主要コンテンツに掲げ、自社サービス企業やITコンサルタントへのキャリアチェンジを支援しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">エンジニア経験者向けの専門設計</h3><p className="text-sm text-text-secondary leading-relaxed">コンサルタント紹介・転職ノウハウ(履歴書/職務経歴書の書き方)・公開求人検索など、経験者の転職活動に必要な情報を公式サイトに集約しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">年代別の転職ガイド</h3><p className="text-sm text-text-secondary leading-relaxed">20代・30代・40代それぞれの転職成功ガイドを用意しており、年代に応じた戦略を確認してから相談できます。</p></div>
        </div>

        <A8Cta slug="techclips" heading="TechClipsエージェント公式サイトで無料相談する" note="ITエンジニア経験者向けの転職エージェントです。利用は無料です。" />

        <h2>TechClipsエージェントが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>SIer・SESから自社サービス企業へ移りたいエンジニア</li>
              <li>年収・待遇を上げたい経験者エンジニア</li>
              <li>ITコンサルタントへのキャリアチェンジを考えている人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>IT未経験の人 →<a href="/review/rework/" className="text-teal underline">Re:WORKエージェント</a>や<a href="/review/unison-career/" className="text-teal underline">ユニゾンキャリア(未経験窓口)</a>が適しています</li>
              <li>IT以外も含めて幅広く見たい人 →総合型との併用をおすすめします</li>
            </ul>
          </div>
        </div>

        <h2>TechClipsエージェント よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>TechClipsエージェントは、SIer/SESからのキャリアチェンジに強みを掲げるITエンジニア専門エージェントです。経験者向けの専門設計と年代別ガイドが特徴で、利用は無料です。IT特化型の転職エージェントを複数併用し、求人の幅を確保することをおすすめします。</p>

        <A8Cta slug="techclips" heading="TechClipsエージェント公式サイトで無料相談する" note="ITエンジニア経験者向けの転職エージェントです。利用は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/unison-career/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ユニゾンキャリアの詳細
            </Link>
            <Link href="/review/pit-career/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              PIT(ピット)の詳細
            </Link>
            <Link href="/review/pro-jin/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              @PRO人の詳細
            </Link>
            <Link href="/type/it-engineer/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ITエンジニア向けエージェントまとめ
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
        <AgentClients slug="techclips" agentName="TechClipsエージェント" />

      </article>
    </>
  );
}
