import type { MediaItem } from "~/lib/repos";

interface MediaSectionProps {
  items: MediaItem[];
  title?: string;
}

export function MediaSection({ items, title = "Media" }: MediaSectionProps) {
  if (!items.length) return null;

  const iframes = items.filter((m) => m.type === "iframe");
  const tiles = items.filter((m) => m.type !== "iframe");

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-text-primary">{title}</h2>

      {iframes.length > 0 && (
        <div className="mb-4 space-y-4">
          {iframes.map((item, i) => (
            <div key={`iframe-${i}`} className="overflow-hidden rounded-lg border border-border">
              <iframe
                src={item.url}
                title={item.caption ?? "Embedded preview"}
                className="w-full border-0 bg-primary"
                style={{ height: item.height ?? 480 }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {item.caption && (
                <p className="px-3 py-2 text-xs text-text-secondary">{item.caption}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {tiles.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {tiles.map((item, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-border">
              {item.type === "image" ? (
                <img
                  src={item.url}
                  alt={item.caption ?? "Media"}
                  className="w-full object-cover"
                />
              ) : (
                <video src={item.url} controls className="w-full" />
              )}
              {item.caption && (
                <p className="px-3 py-2 text-xs text-text-secondary">{item.caption}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
