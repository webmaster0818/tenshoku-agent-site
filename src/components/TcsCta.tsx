// TCS（tcs-asp.net）の広告タグをverbatim出力するCTA。タグ文字列は1文字も変更しないこと(バイト厳密一致)
// TCSは計測画像なし（<a> だけで全部）。
// ステマ規制対応: 広告表記「※本リンクはプロモーション（PR）です。」を必ず併記

const TCS_TAGS: Record<string, string> = {
  // 2026-12-23 追加（承認分・tomomi-2 発行のテキストリンクそのまま）
  "recruit-agent":
    '<a href="https://www.tcs-asp.net/alink?AC=C139536&LC=RCTC2&SQ=54&isq=100" title="">リクルートエージェント</a>',
  "recruit-direct-scout":
    '<a href="https://www.tcs-asp.net/alink?AC=C139536&LC=RTCR1&SQ=54&isq=100" title="">リクルートダイレクトスカウト</a>',
};

export default function TcsCta({ slug, heading, note }: { slug: string; heading?: string; note?: string }) {
  const tag = TCS_TAGS[slug];
  if (!tag) return null;
  return (
    <div className="my-8 rounded-2xl border border-teal/20 bg-teal/5 p-5 sm:p-6 text-center">
      {heading && <p className="font-bold text-navy mb-3">{heading}</p>}
      <div className="font-bold [&_a]:text-teal [&_a]:underline" dangerouslySetInnerHTML={{ __html: tag }} />
      {note && <p className="text-xs text-text-muted mt-3">{note}</p>}
      <p className="text-xs text-text-muted mt-2">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}
