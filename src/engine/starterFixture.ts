import { REQUIRED_STARTER, SHORT_A_GAP_ID, type StarterAudioManifest, type StarterItem } from "./starterAudioManifest";

/** A schema-valid starter pack for tests. Audio files are not created. */
export function buildStarterFixture(): StarterAudioManifest {
  const items: StarterItem[] = REQUIRED_STARTER.map((required) => {
    const item: StarterItem = {
      id: required.id,
      devanagari: required.devanagari,
      iast: required.id,
      category: required.category,
      gloss: required.category === "word" ? "a plain meaning" : null,
      sourceId: "vagdhenu",
      file: `starter/${required.id}.mp3`,
    };
    if (required.id === SHORT_A_GAP_ID) {
      return {
        ...item,
        sourceId: null,
        file: undefined,
        unavailableReason: "Isolated short a has no usable clip.",
        exampleItemIds: ["kamala", "vana", "jala", "gaja", "pada"],
      };
    }
    if (required.id === "aa") item.exampleItemIds = ["tara"];
    return item;
  });
  return {
    voiceRule: "Vāgdhenu is the starter voice, and it is a placeholder.",
    sources: [
      {
        id: "vagdhenu",
        name: "Vāgdhenu",
        sourceUrl: "https://github.com/prathoshap/vagdhenu",
        license: "Apache-2.0",
        appStoreSafe: true,
        method: "Pre-rendered locally.",
        notes: "Apache-2.0.",
      },
    ],
    items,
  };
}
