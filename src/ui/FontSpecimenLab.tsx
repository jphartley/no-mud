import {
  CONFUSABLE_GROUPS,
  GITA_1_1,
  HERO_MATRAS,
  IAST_PROBE,
  SPECIMEN_FONTS,
  STACKED_CONJUNCTS,
} from "./specimenData";

function Glyph({
  text,
  face,
  lang,
  size,
  className,
}: {
  text: string;
  face: string;
  lang: string;
  size?: number;
  className: string;
}) {
  return (
    <span className={`${className} face-${face}`} lang={lang} style={size ? { fontSize: `${size}px` } : undefined}>
      {text}
    </span>
  );
}

export function FontSpecimenLab() {
  return (
    <div className="stack">
      <p className="lede">
        Compare five open Devanagari fonts on the shapes a beginner actually has to read. Roman
        spellings use Gentium Plus so the accented letters stay the same while the Devanagari changes.
      </p>

      <section className="glossary" aria-label="Terms used on this page">
        <h2>What to look at</h2>
        <div>
          <strong className="term">mātrā</strong> (attached vowel mark). These marks change the vowel
          of a consonant and sit above, below, or beside it. A good card keeps every mark fully visible.
        </div>
        <div>
          <strong className="term">conjunct</strong> (fused consonant cluster). Two or more consonants
          written as one shape. Traditional Sanskrit stacks them. Modern Hindi often sets a half-form
          beside the next letter.
        </div>
        <div>
          <strong className="term">virāma</strong> (vowel-killer slash). The stroke under a consonant
          that removes its built-in <span lang="sa">a</span> vowel, so it can join the next letter.{" "}
          <span lang="sa">क्</span> still shows the slash. <span lang="sa">क्त</span> has fused into a
          conjunct instead.
        </div>
        <div>
          <strong className="term">śirorekhā</strong> (headline bar). The horizontal line across the
          top of most letters. It should stay straight, with clear space above it for upper marks.
        </div>
        <div>
          <strong>IAST</strong> (International Alphabet of Sanskrit Transliteration). The accented
          Roman spelling under each specimen. Gentium Plus should show every dot and line in{" "}
          <span className="iast">{IAST_PROBE}</span>.
        </div>
      </section>

      <section aria-labelledby="hero-heading">
        <h2 id="hero-heading">Hero flashcards — mātrā (attached vowel mark)</h2>
        <p className="section-copy">
          Each row is a study card at 64px and again at 96px. Check the flag on की, the arch on कै
          and कौ, and the lower hooks on कु, कू, and कृ. Nothing should be cut off, including the
          śirorekhā (headline bar).
        </p>
        <div className="compare">
          {SPECIMEN_FONTS.map((font) => (
            <article key={font.id} className="card">
              <h3>{font.family}</h3>
              <p className="font-note">{font.note}</p>
              {([64, 96] as const).map((size) => (
                <div key={size}>
                  <p className="size-label">{size}px</p>
                  <div className="glyph-row">
                    {HERO_MATRAS.map((glyph) => (
                      <Glyph
                        key={`${font.id}-${size}-${glyph}`}
                        text={glyph}
                        face={font.id}
                        lang={font.lang}
                        size={size}
                        className="hero-glyph"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="conjunct-heading">
        <h2 id="conjunct-heading">Stacked conjuncts (fused consonant clusters)</h2>
        <p className="section-copy">
          The identical Unicode in every font. Traditional Sanskrit fonts should stack these.
          Tiro Devanagari Hindi is the modern contrast: watch for side-by-side half-forms. Where a
          font cannot fuse a cluster, you may see a virāma (vowel-killer slash) instead, as in क्.
        </p>
        <div className="compare">
          {SPECIMEN_FONTS.map((font) => (
            <article key={font.id} className="card">
              <h3>{font.family}</h3>
              <div className="glyph-row">
                {STACKED_CONJUNCTS.map((glyph) => (
                  <Glyph
                    key={`${font.id}-${glyph}`}
                    text={glyph}
                    face={font.id}
                    lang={font.lang}
                    className="study-glyph"
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="confusable-heading">
        <h2 id="confusable-heading">Confusable pairs</h2>
        <p className="section-copy">
          Look-alike letters at study size. Compare the open loop of घ with ध, the bowl of भ with म,
          प against ष, and the three clusters द्य, द्ध, and द्व.
        </p>
        <div className="compare">
          {SPECIMEN_FONTS.map((font) => (
            <article key={font.id} className="card">
              <h3>{font.family}</h3>
              <div className="pair-row">
                {CONFUSABLE_GROUPS.map((group) => (
                  <div key={group.join("-")} className="pair">
                    {group.map((glyph) => (
                      <Glyph
                        key={`${font.id}-${glyph}`}
                        text={glyph}
                        face={font.id}
                        lang={font.lang}
                        className="study-glyph"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="gita-heading">
        <h2 id="gita-heading">Connected reading — Bhagavad Gītā 1.1</h2>
        <p className="section-copy">
          A real verse, not a made-up sample. Read the Devanagari for rhythm and line breaks, then
          the IAST (accented Roman spelling) underneath. Dotted letters such as ṣ, ṛ, and ḥ should
          match Gentium Plus rather than a fallback font.
        </p>
        <div className="compare">
          {SPECIMEN_FONTS.map((font) => (
            <article key={font.id} className="card">
              <h3>{font.family}</h3>
              <div className="gita-block" lang={font.lang}>
                {GITA_1_1.devanagari.map((line) => (
                  <span key={line} className={`gita-line face-${font.id}`}>
                    {line}
                  </span>
                ))}
              </div>
              <div className="iast">
                {GITA_1_1.iast.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="citation">
          Text checked against the public Gītā API ({GITA_1_1.source}), chapter 1 verse 1, on
          2026-11-28. The IAST lines are that source&apos;s transliteration, unchanged.
        </p>
      </section>
    </div>
  );
}
