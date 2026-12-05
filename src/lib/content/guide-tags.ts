export function guideLabelSlug(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function originalTagPath(label: string) {
  return `/enghub/guides/tags/original/${guideLabelSlug(label)}/`;
}
