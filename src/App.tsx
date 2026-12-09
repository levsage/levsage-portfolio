import { useCallback, useEffect, useState } from "react";
import { Nav, type Page } from "@/components/Nav";
import { InfoPage } from "@/components/InfoPage";
import { WorkPage } from "@/components/WorkPage";
import { Footer } from "@/components/Footer";
import { profile } from "@/data";
import { CheckIcon } from "@/components/ui";

function pageFromHash(): Page {
  return window.location.hash.replace("#", "") === "work" ? "work" : "info";
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [page, setPage] = useState<Page>(() => pageFromHash());
  const [toast, setToast] = useState<string | null>(null);

  // Keep state in sync with back/forward navigation.
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Browser-level tab title per page.
  useEffect(() => {
    document.title =
      page === "work"
        ? `Work — ${profile.name}`
        : `${profile.name} — Developer, Designer & Digital Artist`;
  }, [page]);

  const navigate = useCallback(
    (next: Page) => {
      if (next === page) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.history.pushState(null, "", `#${next}`);
      setPage(next);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [page]
  );

  const handleCopy = useCallback(async (text: string = profile.handle) => {
    const ok = await copyText(text);
    setToast(ok ? `Copied ${text}` : "Couldn't copy — please copy it manually");
    window.setTimeout(() => setToast(null), 2200);
    return ok;
  }, []);

  return (
    <div className="relative min-h-screen bg-ink text-zinc-300">
      <div className="grain" aria-hidden />

      <Nav page={page} onNavigate={navigate} onCopy={handleCopy} />

      <main key={page} className="animate-page-in">
        {page === "info" ? (
          <InfoPage onNavigate={navigate} onCopy={handleCopy} />
        ) : (
          <WorkPage onNavigate={navigate} onCopy={handleCopy} />
        )}
      </main>

      <Footer page={page} onNavigate={navigate} onCopy={handleCopy} />

      {/* Toast */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-6"
      >
        {toast && (
          <div className="animate-toast-in flex items-center gap-3 rounded-full border border-white/15 bg-[#121212]/95 px-5 py-3 text-sm text-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
              <CheckIcon className="h-3 w-3" />
            </span>
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
