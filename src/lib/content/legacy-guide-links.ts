import legacyGuideTopics from "./legacy-guide-topics.json" with { type: "json" };

export const legacyGuidesPath = "/enghub/guides/";
const topicTargets = new Map(Object.entries(legacyGuideTopics));

export function legacyGuidesDestination(source: URL) {
  const tag = source.searchParams.get("tag");
  const topic = tag === null ? undefined : topicTargets.get(tag);
  const target = new URL(topic ?? legacyGuidesPath, source);
  target.search = source.search;
  if (topic) target.searchParams.delete("tag");
  if (!target.hash) {
    target.hash = source.hash === "#topics-heading" ? "#categories-heading" : source.hash;
  }
  return target;
}
