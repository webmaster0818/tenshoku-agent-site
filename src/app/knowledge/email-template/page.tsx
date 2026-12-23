import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/email-template/" },
  title: "転職エージェントへのお礼メール例文13選｜面談後・内定後・辞退・返信【コピペ可・2026年8月】",
  description:
    "転職エージェントへのメール例文を紹介します。初回挨拶、面談後のお礼、求人紹介へのお礼、面接辞退、内定辞退、利用終了の連絡、担当者変更の依頼など、そのまま使えるテンプレートを場面別にまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職エージェントへのお礼メール例文13選｜面談後・内定後・辞退・返信【コピペ可・2026年8月】",
    description: "転職エージェントへの場面別メール例文集です。そのまま使えるテンプレートを紹介します。",
  },
};

const faqData = [
  { q: "転職エージェントへのメールは敬語で書くべきですか？", a: "はい、基本的なビジネスマナーとしてです・ます調の敬語で書くことをおすすめします。ただし、堅すぎる必要はありません。転職エージェントは求職者を支援する立場のため、丁寧かつ簡潔に自分の意思を伝えることが大切です。" },
  { q: "メールの返信はいつまでにすべきですか？", a: "24時間以内の返信が理想的です。特に求人紹介や面接日程の連絡は、応募のタイミングに影響するため、できるだけ早い返信をおすすめします。すぐに回答できない場合は、「確認して○日までに返信します」と一報を入れると丁寧です。" },
  { q: "エージェントからの連絡を無視しても大丈夫ですか？", a: "無視はおすすめしません。利用を終了したい場合は、一言連絡を入れることをおすすめします。無視し続けると、電話や別の連絡手段で繰り返し連絡が来る可能性があります。「現在転職活動を中断しています」と伝えるだけで十分です。" },
  { q: "メールとLINE、どちらで連絡すべきですか？", a: "エージェント側が対応している方法であればどちらでも構いません。最近はLINEやチャットツールでの連絡に対応するエージェントが増えています。カジュアルな相談はLINE、正式な辞退連絡や重要事項はメールと使い分ける方法も有効です。" },
  { q: "内定辞退のメールは失礼になりませんか？", a: "丁寧にお詫びと理由を伝えれば失礼にはなりません。エージェント経由の場合は、まずエージェントに電話で相談し、その後メールで正式にお伝えするのが望ましい対応です。辞退理由を率直に伝えることで、次の求人紹介の精度が上がります。" },
  { q: "件名はどう書けばいいですか？", a: "件名は、用件がひと目でわかるように書くことをおすすめします。「【お礼】本日の面談ありがとうございました（氏名）」「【ご相談】担当者変更のお願い（氏名）」のように、【カテゴリ】＋用件＋氏名の形式にすると分かりやすくなります。" },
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

export default function EmailTemplatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "お役立ち", href: "/" },
          { name: "メール例文集" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職エージェントへのメール例文集｜面談後のお礼・登録・辞退・断り方
          </h1>

          <div className="rounded-xl overflow-hidden my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/column-img/ts-email-template.jpg" alt="お礼メールの作成をイメージした静物" className="w-full h-auto" />
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職エージェントとのやり取りでは、メールの書き方に迷う場面が少なくありません。
            本ページでは、場面別にそのまま使える例文テンプレートと、メールマナーのポイントを紹介します。
          </p>
        </div>

        {/* 最速コピペ: 最需要の面談後お礼の基本形 */}
        <div className="glass-card p-6 mb-8 border-l-4 border-teal">
          <p className="text-sm font-bold text-navy mb-2">【30秒で使える】面談後のお礼メールの基本形（そのままお使いいただけます）</p>
          <div className="bg-warm-gray rounded-xl p-4 text-sm text-text-secondary space-y-1.5">
            <p className="text-xs text-text-muted">件名：【お礼】本日の面談ありがとうございました（氏名）</p>
            <p>○○様　本日はお時間をいただきありがとうございました。アドバイスを伺い、キャリアの方向性が明確になりました。ご紹介いただいた求人は確認のうえ、○日までにご連絡いたします。引き続きよろしくお願いいたします。（氏名）</p>
          </div>
          <p className="text-xs text-text-muted mt-2">ポイントは「感謝＋気づき＋次のアクション」の3点です。送るタイミングは面談当日〜翌日午前中が目安です。より丁寧な文面は<a href="#ex2" className="text-teal underline">例文2（面談後のお礼メール）</a>、他の場面の例文は下の例文集をご覧ください。</p>
          <p className="text-xs text-text-muted mt-1">※本ページの例文はすべて当サイトが作成したものです。氏名・日付・面談内容はご自身の状況に合わせて書き換えてお使いください。</p>
        </div>

        {/* 目次 */}
        <div className="card-hover p-5 mb-10">
          <p className="font-bold text-navy text-sm mb-3">この記事の例文一覧（クリックで移動）</p>
          <ol className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-text-secondary list-none pl-0">
            <li><a href="#ex1" className="text-teal hover:underline">1. 初回登録後の挨拶</a></li>
            <li><a href="#ex2" className="text-teal hover:underline">2. 面談後のお礼</a></li>
            <li><a href="#ex3" className="text-teal hover:underline">3. 求人紹介へのお礼・応募意思</a></li>
            <li><a href="#ex4" className="text-teal hover:underline">4. 面接日程調整の返信</a></li>
            <li><a href="#ex5" className="text-teal hover:underline">5. 面接日程の変更依頼</a></li>
            <li><a href="#ex6" className="text-teal hover:underline">6. 面接辞退</a></li>
            <li><a href="#ex7" className="text-teal hover:underline">7. 内定辞退</a></li>
            <li><a href="#ex8" className="text-teal hover:underline">8. 利用終了の連絡</a></li>
            <li><a href="#ex9" className="text-teal hover:underline">9. 担当者変更の依頼</a></li>
            <li><a href="#ex10" className="text-teal hover:underline">10. エージェントからのメールへの返信</a></li>
            <li><a href="#ex11" className="text-teal hover:underline">11. 内定承諾・お礼</a></li>
            <li><a href="#ex12" className="text-teal hover:underline">12. 初回面談前の事前連絡</a></li>
            <li><a href="#ex13" className="text-teal hover:underline">13. 件名・署名の書き方</a></li>
          </ol>
        </div>

        {/* メールマナー */}
        <h2>メール作成の基本マナー</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {[
            { label: "返信の目安", value: "24時間以内" },
            { label: "文章スタイル", value: "丁寧かつ簡潔" },
            { label: "件名の形式", value: "【用件】内容（氏名）" },
            { label: "署名", value: "氏名・電話番号を記載" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* 例文1: 初回登録後の挨拶 */}
        <h2>転職エージェントへのお礼メールの必要性</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-3">
            <strong className="text-navy">お礼メールは必須ではありませんが、送ることをおすすめします。</strong>お礼メールの有無で合否が変わることはありません。ただし、丁寧な連絡をくれる求職者は「企業に紹介しても安心」と判断されやすく、<strong className="text-navy">求人紹介の優先度やサポートの質に良い影響</strong>が期待できます。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>・送るタイミングは<strong className="text-navy">面談当日〜翌日午前中</strong>までが目安です。時間が経つほど効果が薄れます。</li>
            <li>・長文は不要です。感謝＋面談で得た気づき＋次のアクション（求人への返答期日など）の3点を簡潔にまとめることをおすすめします。</li>
            <li>・電話でのお礼は、かえって担当者の業務を中断させるため不要です。メール、または担当者とやり取りしているチャットで問題ありません。</li>
            <li>・内定・入社が決まったときのお礼は、担当者のモチベーションにもなるため、送ることをおすすめします（例文11参照）。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">具体的な文面は下の例文2（面談後のお礼）・例文3（求人紹介へのお礼）をそのまま使えます。</p>
        </div>

        <h2>シーン別メール例文</h2>

        <h3 id="ex1" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">1. 初回登録後の挨拶メール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【ご挨拶】転職相談のお願い（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>はじめまして。本日登録いたしました山田太郎と申します。</p>
            <p>現在、IT業界で法人営業を5年間経験しており、<br />より成長できる環境への転職を検討しております。</p>
            <p>お忙しいところ恐れ入りますが、面談の機会をいただけますと幸いです。<br />ご都合のよい日時をご教示いただけますでしょうか。</p>
            <p>何卒よろしくお願いいたします。</p>
            <p>山田太郎<br />TEL: 090-XXXX-XXXX<br />Email: yamada@example.com</p>
          </div>
        </div>

        {/* 例文2: 面談後のお礼 */}
        <h3 id="ex2" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">2. 面談後のお礼メール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【お礼】本日の面談ありがとうございました（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>本日はお忙しい中、面談のお時間をいただきありがとうございました。</p>
            <p>○○様のアドバイスを伺い、自分のキャリアの方向性がより明確になりました。<br />特に、IT業界のマネジメント職という選択肢は大変参考になりました。</p>
            <p>ご紹介いただいた求人について確認のうえ、<br />明日までにご連絡いたします。</p>
            <p>引き続きよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文3: 求人紹介へのお礼・応募意思 */}
        <h3 id="ex3" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">3. 求人紹介へのお礼・応募意思の連絡</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【求人確認】ご紹介いただいた求人について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>求人のご紹介ありがとうございます。</p>
            <p>ご紹介いただいた3件のうち、A社（ITマネージャー職）とC社（営業部長職）の2件に<br />興味がございます。ぜひ応募させていただきたいです。</p>
            <p>B社については、勤務地が希望と合わないため、今回は見送らせてください。</p>
            <p>お手数ですが、応募手続きをお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文3.5: 面接日程調整の返信 */}
        <h3 id="ex4" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">4. 面接日程調整（候補日への返信）メール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：Re:【面接日程のご連絡】A社の面接について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>面接日程のご連絡ありがとうございます。</p>
            <p>いただいた候補日のうち、下記の日程で伺えますでしょうか。<br />第1希望：○月○日（○）14:00〜<br />第2希望：○月○日（○）10:00〜</p>
            <p>いずれもご都合が合わない場合は、あらためて調整いたしますので<br />お知らせいただけますと幸いです。</p>
            <p>当日はどうぞよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文3.6: 日程変更のお願い */}
        <h3 id="ex5" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">5. 面接日程の変更をお願いするメール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【日程変更のご相談】A社の面接について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>いつもお世話になっております。山田太郎です。</p>
            <p>誠に恐れ入りますが、○月○日に予定しておりますA社の面接につきまして、<br />急な業務都合により日程を変更させていただけないでしょうか。</p>
            <p>あらためての候補日として、下記を希望いたします。<br />・○月○日（○）終日<br />・○月○日（○）午後</p>
            <p>ご迷惑をおかけし申し訳ございませんが、<br />ご調整のほどよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文4: 面接辞退 */}
        <h3 id="ex6" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">6. 面接辞退のメール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【ご相談】A社の面接辞退について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>いつもお世話になっております。山田太郎です。</p>
            <p>大変申し訳ございませんが、○月○日に予定しておりますA社の二次面接を<br />辞退させていただきたくご連絡いたしました。</p>
            <p>理由としまして、他社の選考が進む中で自分のキャリアの方向性を再検討し、<br />A社の業務内容と自分の志向にミスマッチを感じたためです。</p>
            <p>ご紹介いただいたにもかかわらず申し訳ございません。<br />引き続き他の求人については前向きに検討しておりますので、<br />よろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文5: 内定辞退 */}
        <h3 id="ex7" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">7. 内定辞退のメール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【内定辞退のお詫び】B社について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>いつもお世話になっております。山田太郎です。</p>
            <p>先日内定をいただきましたB社について、大変心苦しいのですが<br />辞退させていただきたくご連絡いたしました。</p>
            <p>慎重に検討した結果、他社からいただいた内定のほうが<br />自分のキャリアプランにより合致すると判断いたしました。</p>
            <p>○○様にはご尽力いただいたにもかかわらず、このような結果となり<br />大変申し訳ございません。</p>
            <p>今回の転職活動では大変お世話になりました。<br />心より感謝申し上げます。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文6: エージェント利用終了 */}
        <h3 id="ex8" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">8. エージェント利用終了の連絡</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【ご報告】転職活動終了のご連絡（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント ○○様</p>
            <p>いつもお世話になっております。山田太郎です。</p>
            <p>このたび、他社経由で内定を得て転職先が決定いたしましたので、<br />貴社のサービス利用を終了させていただきたくご連絡いたしました。</p>
            <p>○○様には親身にご対応いただき、心より感謝しております。<br />ご紹介いただいた求人やキャリアアドバイスは大変参考になりました。</p>
            <p>今後またお力をお借りすることがあるかもしれませんが、<br />その際はどうぞよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        {/* 例文7: 担当者変更の依頼 */}
        <h3 id="ex9" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">9. 担当者変更の依頼メール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：【ご相談】担当者変更のお願い（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○エージェント カスタマーサポート御中</p>
            <p>いつもお世話になっております。山田太郎です。</p>
            <p>現在○○様に担当いただいておりますが、<br />可能であれば、IT業界に詳しいアドバイザーの方に<br />担当を変更していただけないでしょうか。</p>
            <p>転職先としてIT業界を第一志望としており、<br />より専門的なアドバイスをいただきたいと考えております。</p>
            <p>お手数をおかけしますが、ご検討のほどよろしくお願いいたします。</p>
            <p>山田太郎<br />TEL: 090-XXXX-XXXX<br />Email: yamada@example.com</p>
          </div>
        </div>

        <h3 id="ex10" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">10. エージェントからのメールへの返信（基本形）</h3>
        <p className="text-sm text-text-secondary mb-3">求人紹介・確認連絡など、エージェントからのメールに返信するときの基本形です。<strong>返答を最初の2行で伝える</strong>ことがポイントで、長文は不要です。</p>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：Re: （元の件名のまま変更しない）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○様</p>
            <p>お世話になっております。山田太郎です。</p>
            <p>ご連絡いただいた件、承知いたしました。<br />（例：ご紹介いただいた△△社の求人、ぜひ応募を進めていただけますと幸いです。）</p>
            <p>ご不明点などございましたら、お知らせください。<br />引き続きよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-6">返信のポイントは次のとおりです。①件名は「Re:」のまま変えません（スレッドを追いやすくするためです）。②24時間以内の返信を心がけます（選考スピードに直結するためです）。③回答に迷う場合も、「○日までに回答します」と一次返信を入れます。</p>

        <h3 id="ex11" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">11. 内定承諾のお礼メール</h3>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：内定承諾のご連絡とお礼（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○様</p>
            <p>お世話になっております。山田太郎です。</p>
            <p>このたびは△△社の内定にあたり、多大なご支援をいただき<br />誠にありがとうございました。</p>
            <p>検討の結果、内定をお受けすることにいたしました。<br />承諾のご連絡と入社手続きについて、ご教示いただけますと幸いです。</p>
            <p>○○様のサポートのおかげで納得のいく転職ができました。<br />心より感謝申し上げます。今後ともよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        <h3 id="ex12" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">12. 初回面談前の事前連絡メール</h3>
        <p className="text-sm text-text-secondary mb-3">面談前に希望条件や状況を先に伝えておくと、当日の面談の質が上がります。必須ではありませんが、送っておくと担当者が事前に準備しやすくなります。</p>
        <div className="bg-warm-gray rounded-2xl p-5 mb-6">
          <p className="text-xs text-text-muted mb-2">件名：○月○日の面談について（山田太郎）</p>
          <div className="text-sm text-text-secondary space-y-2">
            <p>○○様</p>
            <p>お世話になっております。○月○日に面談を予定しております山田太郎です。</p>
            <p>当日の相談をスムーズにするため、事前に状況を共有いたします。</p>
            <p>・現職：SIerでシステム開発（経験8年）<br />・希望：自社開発企業のバックエンドエンジニア<br />・時期：3ヶ月以内を希望<br />・重視点：リモート可・年収は現状維持以上</p>
            <p>当日はどうぞよろしくお願いいたします。</p>
            <p>山田太郎</p>
          </div>
        </div>

        <h3 id="ex13" className="text-lg font-bold text-navy mt-8 mb-3 scroll-mt-24">13. 件名・署名の書き方（全メール共通）</h3>
        <div className="glass-card p-6 mb-6">
          <p className="text-sm text-text-secondary mb-3"><strong>件名の原則</strong>: 「用件＋氏名」を10〜20字でまとめます。担当者は1日に大量のメールを処理するため、開かなくても内容がわかる件名が最も親切です。</p>
          <ul className="space-y-1.5 text-sm text-text-secondary mb-4">
            <li>・良い例: 「面談のお礼（山田太郎）」「【日程変更のお願い】○月○日の面接について（山田太郎）」</li>
            <li>・避けたい例: 「お世話になっております」「ご連絡」（用件が不明）／件名なし</li>
            <li>・返信時は「Re:」を消さず、そのまま返信します。</li>
          </ul>
          <p className="text-sm text-text-secondary mb-2"><strong>署名はシンプルで十分</strong>です。凝った飾り線は不要で、氏名＋連絡先だけを揃えます。</p>
          <div className="bg-warm-gray rounded-xl p-4 text-sm text-text-secondary">
            <p>――――――――――<br />山田 太郎（やまだ たろう）<br />TEL: 090-XXXX-XXXX<br />Email: yamada@example.com<br />――――――――――</p>
          </div>
        </div>

        {/* LINE/チャット対応エージェント */}
        <h2>LINE・チャットで連絡できるエージェント</h2>
        <div className="card-hover p-5 mb-10">
          <p className="text-sm text-text-secondary mb-3">
            最近はLINEやチャットツールでの連絡に対応するエージェントが増えています。
            メールよりも気軽にやり取りでき、レスポンスも早い傾向があります。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><span className="font-bold text-navy">doda：</span>LINEでの連絡に対応しています。求人紹介の通知もLINEで受け取れます。</li>
            <li><span className="font-bold text-navy">マイナビ転職エージェント：</span>LINEでの面談日程調整や相談が可能です。</li>
            <li><span className="font-bold text-navy">リクルートエージェント：</span>専用アプリ「Personal Desktop」でメッセージのやり取りができます。</li>
          </ul>
        </div>

        {/* おすすめエージェント */}
        <h2>おすすめの転職エージェント</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", feature: "総合型・公開求人と非公開求人の両方を紹介" },
            { name: "ビズリーチ", href: "/review/bizreach/", feature: "ハイクラス・スカウト型" },
            { name: "doda", href: "/review/doda/", feature: "エージェント＋サイト一体型" },
            { name: "マイナビ転職エージェント", href: "/review/mynavi/", feature: "20代・30代の転職に強い" },
            { name: "JACリクルートメント", href: "/review/jac/", feature: "外資系・管理職に強い" },
          ].map((agent) => (
            <Link key={agent.name} href={agent.href} className="card-hover p-4 block no-underline">
              <h3 className="font-bold text-navy text-base">{agent.name}</h3>
              <p className="text-sm text-text-muted mt-1">{agent.feature}</p>
            </Link>
          ))}
        </div>

        {/* FAQ */}
        <h2>よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            転職エージェントの上手な活用について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            丁寧なコミュニケーションが、より良い求人紹介につながります。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">
              転職エージェントおすすめランキング
            </Link>
          </div>
        </div>

        {/* 関連記事 */}
        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/knowledge/interview-prep/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              面談の準備と流れ
            </Link>
            <Link href="/knowledge/useless/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              使えないと感じたら
            </Link>
            <Link href="/knowledge/resume/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              職務経歴書の書き方・例文
            </Link>
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの口コミ
            </Link>
            <Link href="/company/capcom/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              企業別の転職ガイド
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
