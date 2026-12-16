import { WarningIcon } from "./Icons";

/** Shown on pages whose text is still a placeholder (frontmatter `placeholder: true`). */
export function PlaceholderNotice({ text }: { text: string }) {
  return (
    <p
      role="note"
      className="mt-4 flex items-start gap-2 rounded-lg border border-accent-gold bg-accent-gold/15 p-3 text-sm text-ink"
    >
      <WarningIcon className="mt-0.5 shrink-0" />
      {text}
    </p>
  );
}
