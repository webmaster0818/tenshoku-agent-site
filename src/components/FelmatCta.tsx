// felmat計測タグをverbatim出力するCTA。タグ文字列は1文字も変更しないこと(バイト厳密一致)
// ステマ規制対応: 広告表記「※本リンクはプロモーション（PR）です。」を必ず併記

const FELMAT_TAGS: Record<string, string> = {
  digireka:
    '<a href="https://t.felmat.net/fmcl?ak=D109718.1.E1526051.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/D109718.E1526051.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "type-woman":
    '<a href="https://t.felmat.net/fmcl?ak=F119761.1.D1649660.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/F119761.D1649660.J1389963" width="300" height="250" alt="" border="0" /></a>',
  newma:
    '<a href="https://t.felmat.net/fmcl?ak=K11942C.1.T163974J.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/K11942C.T163974J.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "unison-ex":
    '<a href="https://t.felmat.net/fmcl?ak=K11110T.1.5153898C.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/K11110T.5153898C.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "unison-entry":
    '<a href="https://t.felmat.net/fmcl?ak=J10963H.1.V157493Y.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/J10963H.V157493Y.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "agent-navi":
    '<a href="https://t.felmat.net/fmcl?ak=E8947Q.1.I133234A.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/E8947Q.I133234A.J1389963" width="300" height="250" alt="" border="0" /></a>',
  rework:
    '<a href="https://t.felmat.net/fmcl?ak=I11924T.1.U163459N.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/I11924T.U163459N.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "ebisu-fudousan":
    '<a href="https://t.felmat.net/fmcl?ak=C11879J.1.9163258L.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/C11879J.9163258L.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "realme-career":
    '<a href="https://t.felmat.net/fmcl?ak=L10947D.1.B152393L.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/L10947D.B152393L.J1389963" width="300" height="250" alt="" border="0" /></a>',
  remedy:
    '<a href="https://t.felmat.net/fmcl?ak=C10593U.1.T1492008.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/C10593U.T1492008.J1389963" width="300" height="250" alt="" border="0" /></a>',
  carinar:
    '<a href="https://t.felmat.net/fmcl?ak=C12207X.1.M1688446.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/C12207X.M1688446.J1389963" width="300" height="250" alt="" border="0" /></a>',
  // 2026-12-02 追加（支給テキストリンクそのまま）
  assign:
    '<a href="https://t.felmat.net/fmcl?ak=S5816L.1.198234M.J1389963" target="_blank" rel="nofollow noopener">20代ハイエンド層向け転職エージェント【アサイン】</a><img src="https://t.felmat.net/fmimp/S5816L.198234M.J1389963" width="1" height="1" alt="" style="border:none;" />',
  // 2026-12-02 追加（saburo-2・支給テキストリンクそのまま）
  rex:
    '<a href="https://t.felmat.net/fmcl?ak=C11430I.1.N1617429.J1389963" target="_blank" rel="nofollow noopener">レックスアドバイザーズ_経験職種LP_非公開求人</a><img src="https://t.felmat.net/fmimp/C11430I.N1617429.J1389963" width="1" height="1" alt="" style="border:none;" />',
  "yamato-hc":
    '<a href="https://t.felmat.net/fmcl?ak=Z10570I.1.N148683A.J1389963" target="_blank" rel="nofollow noopener">経営×ファイナンス領域に特化した転職エージェント「ヤマトヒューマンキャピタル」面談促進プロモーション</a><img src="https://t.felmat.net/fmimp/Z10570I.N148683A.J1389963" width="1" height="1" alt="" style="border:none;" />',
  tsuginoshigoto:
    '<a href="https://t.felmat.net/fmcl?ak=X97674.1.61412369.J1389963" target="_blank" rel="nofollow noopener">未経験・微経験のITエンジニア転職なら【ツギノシゴト】 </a><img src="https://t.felmat.net/fmimp/X97674.61412369.J1389963" width="1" height="1" alt="" style="border:none;" />',
  taiz:
    '<a href="https://t.felmat.net/fmcl?ak=Z35795.1.S68996O.J1389963" target="_blank" rel="nofollow noopener">関西メーカー専門の求人サイト「タイズ」エントリー獲得プロモーション</a><img src="https://t.felmat.net/fmimp/Z35795.S68996O.J1389963" width="1" height="1" alt="" style="border:none;" />',
  // 2026-12-21 追加（施主 mi26rock 支給の広告リンク URL そのまま・テキストリンク）
  "nishima-pharma":
    '<a href="https://t.felmat.net/fmcl?ak=T108678.1.H151264F.J1389963" target="_blank" rel="nofollow noopener">にしまファーマ公式サイトで無料相談する</a>',
  "be-marketer-career":
    '<a href="https://t.felmat.net/fmcl?ak=N12194M.1.A168684U.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/N12194M.A168684U.J1389963" width="300" height="300" alt="" border="0" /></a>',
  // 2026-12-23 追加（施主 mi26rock 支給バナーそのまま・msg 1585095004815360122）
  saasfield:
    '<a href="https://t.felmat.net/fmcl?ak=B10772C.1.11520723.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/B10772C.11520723.J1389963" width="300" height="250" alt="" border="0" /></a>',
  // 2026-12-15 追加（12/14申請分・支給バナーそのまま）
  "oshigoto-lab":
    '<a href="https://t.felmat.net/fmcl?ak=V9977R.1.A1437288.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/V9977R.A1437288.J1389963" width="300" height="250" alt="" border="0" /></a>',
  "daini-agent-neo":
    '<a href="https://t.felmat.net/fmcl?ak=C106421.1.S1494087.J1389963" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/C106421.S1494087.J1389963" width="300" height="250" alt="" border="0" /></a>',
};

// テキストリンク用: バナーと同一のfmcl計測URL(URL文字列は変更しない)
const FELMAT_CLICK_URLS: Record<string, string> = {
  digireka: "https://t.felmat.net/fmcl?ak=D109718.1.E1526051.J1389963",
  "type-woman": "https://t.felmat.net/fmcl?ak=F119761.1.D1649660.J1389963",
  newma: "https://t.felmat.net/fmcl?ak=K11942C.1.T163974J.J1389963",
  "unison-ex": "https://t.felmat.net/fmcl?ak=K11110T.1.5153898C.J1389963",
  "unison-entry": "https://t.felmat.net/fmcl?ak=J10963H.1.V157493Y.J1389963",
  "agent-navi": "https://t.felmat.net/fmcl?ak=E8947Q.1.I133234A.J1389963",
  rework: "https://t.felmat.net/fmcl?ak=I11924T.1.U163459N.J1389963",
  "ebisu-fudousan": "https://t.felmat.net/fmcl?ak=C11879J.1.9163258L.J1389963",
  "realme-career": "https://t.felmat.net/fmcl?ak=L10947D.1.B152393L.J1389963",
  remedy: "https://t.felmat.net/fmcl?ak=C10593U.1.T1492008.J1389963",
  carinar: "https://t.felmat.net/fmcl?ak=C12207X.1.M1688446.J1389963",
  "be-marketer-career": "https://t.felmat.net/fmcl?ak=N12194M.1.A168684U.J1389963",
  "nishima-pharma": "https://t.felmat.net/fmcl?ak=T108678.1.H151264F.J1389963",
};

export function FelmatTextLink({ slug, text }: { slug: string; text: string }) {
  const url = FELMAT_CLICK_URLS[slug];
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="sponsored nofollow noopener" className="text-teal underline font-semibold">
      {text}
    </a>
  );
}

export default function FelmatCta({ slug, heading, note }: { slug: string; heading?: string; note?: string }) {
  const tag = FELMAT_TAGS[slug];
  if (!tag) return null;
  return (
    <div className="my-8 rounded-2xl border border-teal/20 bg-teal/5 p-5 sm:p-6 text-center">
      {heading && <p className="font-bold text-navy mb-3">{heading}</p>}
      <div className="flex justify-center" dangerouslySetInnerHTML={{ __html: tag }} />
      {note && <p className="text-xs text-text-muted mt-3">{note}</p>}
      <p className="text-xs text-text-muted mt-2">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}
