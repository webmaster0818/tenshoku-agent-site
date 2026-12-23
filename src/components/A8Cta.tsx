// A8計測タグをverbatim出力するCTA。タグ文字列は1文字も変更しないこと(バイト厳密一致・ビーコンimg含む)
// ステマ規制対応: 広告表記「※本リンクはプロモーション（PR）です。」を必ず併記

const A8_TAGS: Record<string, string> = {
  myvision:
    '<a href="https://px.a8.net/svt/ejp?a8mat=4B84X2+E2309M+5B0Y+5ZU29" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=260720102850&wid=026&eno=01&mid=s00000024757001007000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4B84X2+E2309M+5B0Y+5ZU29" alt="">',
  techclips:
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+GB1YJE+3SWM+601S1" rel="nofollow"> <img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=261214641986&wid=026&eno=01&mid=s00000017743001008000&mc=1"></a> <img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIQI9+GB1YJE+3SWM+601S1" alt="">',
  caricon:
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQIA+G39EI+5PN2+5YZ75" rel="nofollow"> <img border="0" width="300" height="250" alt="" src="https://www24.a8.net/svt/bgt?aid=261214642027&wid=026&eno=01&mid=s00000026651001003000&mc=1"></a> <img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIQIA+G39EI+5PN2+5YZ75" alt="">',
  // 2026-12-15 追加（12/14申請分・支給バナーそのまま）
  "security-work":
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQIA+RZXI2+58IO+HW2Q9" rel="nofollow"> <img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261214642047&wid=026&eno=01&mid=s00000024432003005000&mc=1"></a> <img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIQIA+RZXI2+58IO+HW2Q9" alt="">',
  // 2026-12-23 追加（承認分・tomomi-2 発行のテキストリンクそのまま）
  "axis-agent":
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+G9V3BU+4G96+5YRHE" rel="nofollow">【AXIS Agent（アクシスエージェント）】</a> <img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIQI9+G9V3BU+4G96+5YRHE" alt="">',
};

// テキストリンクのタグ（リンク文字の装飾をラッパー側のCSSで付ける。タグ文字列は変えない）
const A8_TEXT_SLUGS = new Set(["axis-agent"]);

export default function A8Cta({ slug, heading, note }: { slug: string; heading?: string; note?: string }) {
  const tag = A8_TAGS[slug];
  if (!tag) return null;
  return (
    <div className="my-8 rounded-2xl border border-teal/20 bg-teal/5 p-5 sm:p-6 text-center">
      {heading && <p className="font-bold text-navy mb-3">{heading}</p>}
      <div
        className={A8_TEXT_SLUGS.has(slug) ? "font-bold [&_a]:text-teal [&_a]:underline" : "flex justify-center"}
        dangerouslySetInnerHTML={{ __html: tag }}
      />
      {note && <p className="text-xs text-text-muted mt-3">{note}</p>}
      <p className="text-xs text-text-muted mt-2">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}
