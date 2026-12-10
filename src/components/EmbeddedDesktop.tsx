import { useEffect, useRef, useState } from "react";
import { Hand, Maximize2, Minimize2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import { NAAV_ORIGIN } from "../../shared/naav";

/** A Naav desktop link (`/d/<token>/vnc.html`), which Naav lets this app show in a frame. */
export function naavFramable(url: string): boolean {
  try {
    const link = new URL(url);
    const naav = new URL(NAAV_ORIGIN);
    return link.protocol === "https:" && link.host === naav.host && link.pathname.startsWith("/d/");
  } catch {
    return false;
  }
}

/** A cloud computer's own desktop page, live and drivable where the person was watching it. */
export function EmbeddedDesktop({ url, name, onHandBack }: {
  url: string;
  name: string;
  onHandBack: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else void box.current?.requestFullscreen().catch(() => {});
  };

  return (
    <div ref={box} className={cn("absolute inset-0 flex flex-col bg-black", full && "rounded-none")}>
      <iframe
        title={t("computer.viewerTitle", { name })}
        src={url}
        className="min-h-0 w-full flex-1 border-0"
        allow="clipboard-read; clipboard-write; fullscreen"
      />
      <div className="absolute right-2 top-2 flex gap-1.5">
        <button
          type="button"
          onClick={toggleFull}
          title={t("computer.fullScreen")}
          aria-label={t("computer.fullScreen")}
          className="flex items-center rounded-lg bg-black/60 p-1.5 text-white hover:bg-black/80"
        >
          {full ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
        <button
          type="button"
          onClick={() => { if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); onHandBack(); }}
          className="flex items-center gap-1 rounded-lg bg-black/60 px-2 py-1.5 text-[12px] font-medium text-white hover:bg-black/80"
        >
          <Hand size={13} /> {t("computer.handBack")}
        </button>
      </div>
    </div>
  );
}
