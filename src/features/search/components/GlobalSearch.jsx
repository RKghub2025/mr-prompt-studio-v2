import { useEffect, useRef, useState, useCallback } from "react";
import CourseRepository from "../../learning/repository/CourseRepository";
import TemplateService from "../../library/services/TemplateService";
import buildLearningPaths from "../../learning/utils/learningPaths";
import { buildFrameworkExplorer } from "../../learning/utils/frameworkExplorer";
import { buildTechniqueExplorer } from "../../learning/utils/techniqueExplorer";
import SearchResultsPanel from "./SearchResultsPanel";

function snippetFrom(text = "", query = "") {
  if (!text) return "";
  const lower = text.toLowerCase();
  const q = query.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return text.slice(0, 140);
  const start = Math.max(0, idx - 40);
  const end = Math.min(text.length, idx + q.length + 80);
  return text.slice(start, end).replace(/\s+/g, " ");
}

export default function GlobalSearch({ placement = "header" }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const debounceRef = useRef(null);
  const resultsRef = useRef([]);
  const activeIndexRef = useRef(-1);

  const setActiveIndexAndRef = (i) => {
    activeIndexRef.current = i;
    setActiveIndex(i);
  };
  
  const searchNow = useCallback((q) => {
    const out = [];

    const courseResults = CourseRepository.search(q) || [];
    courseResults.forEach((r, i) => {
      const title = r.type === "chapter" ? r.chapter.title : r.section.title;
      const snippet = r.type === "chapter" ? r.chapter.description ?? "" : (r.section.content ?? "");
      out.push({
        id: `learning-${r.type}-${i}`,
        title,
        snippet: snippetFrom(snippet, q),
        category: "Learning Hub",
        url: `/learning`,
        meta: r,
      });
    });

    const paths = buildLearningPaths(CourseRepository.course || []);
    paths.forEach((path) => {
      if (
        path.title.toLowerCase().includes(q.toLowerCase()) ||
        path.description.toLowerCase().includes(q.toLowerCase())
      ) {
        out.push({
          id: `path-${path.id}`,
          title: path.title,
          snippet: path.description,
          category: "Learning Path",
          url: `/learning`,
          meta: path,
        });
      }
    });

    const frameworks = buildFrameworkExplorer(CourseRepository.course || []);
    frameworks.forEach((fw) => {
      const hay = [fw.name, fw.purpose, fw.whenToUse, fw.bestPractices, fw.template].join(" ").toLowerCase();
      if (hay.includes(q.toLowerCase())) {
        out.push({
          id: `framework-${fw.id}`,
          title: fw.name,
          snippet: snippetFrom(fw.purpose || fw.template || fw.whenToUse, q),
          category: "Framework",
          url: `/learning`,
          meta: fw,
        });
      }
    });

    const techniques = buildTechniqueExplorer(CourseRepository.course || []);
    techniques.forEach((tk) => {
      const hay = [tk.name, tk.purpose, tk.bestPractices, tk.examples?.map(e => e.prompt).join(' ')].join(" ").toLowerCase();
      if (hay.includes(q.toLowerCase())) {
        out.push({
          id: `technique-${tk.id}`,
          title: tk.name,
          snippet: snippetFrom(tk.purpose || tk.bestPractices, q),
          category: "Technique",
          url: `/learning`,
          meta: tk,
        });
      }
    });

    const templates = TemplateService.query({ search: q });
    templates.forEach((t) => {
      out.push({
        id: `template-${t.id}`,
        title: t.title,
        snippet: snippetFrom(t.description || t.prompt, q),
        category: "Prompt Library",
        url: `/library`,
        meta: t,
      });
    });

    frameworks.forEach((fw) => {
      const text = (fw.bestPractices || "").toLowerCase();
      if (text.includes(q.toLowerCase())) {
        out.push({
          id: `best-${fw.id}`,
          title: `${fw.name} — Best Practices`,
          snippet: snippetFrom(fw.bestPractices, q),
          category: "Best Practices",
          url: `/best-practices`,
          meta: fw,
        });
      }
    });

    const dedup = new Map();
    out.forEach((item) => {
      if (!dedup.has(item.id)) {
        dedup.set(item.id, item);
      }
    });

    const final = [...dedup.values()].slice(0, 60);

    setResults(final);
    resultsRef.current = final;
    setActiveIndexAndRef(final.length > 0 ? 0 : -1);
  }, []);
  

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    if (!query || query.trim().length === 0) {
      // schedule state updates asynchronously to avoid synchronous setState in effect
      const id = setTimeout(() => {
        setResults([]);
        resultsRef.current = [];
        setOpen(false);
        setActiveIndexAndRef(-1);
      }, 0);

      return () => clearTimeout(id);
    }

    // schedule opening asynchronously
    const openId = setTimeout(() => setOpen(true), 0);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      searchNow(query.trim());
    }, 150);

    return () => clearTimeout(openId);
  }, [query, searchNow]);

  // move openItem up so keyboard handler can reference it
  const openItem = (item) => {
    setOpen(false);
    setQuery("");
    // Navigate to basic route; deep linking can be improved later
    if (item?.category === "Prompt Library") {
      window.location.href = item.url;
    } else if (item?.category === "Best Practices") {
      window.location.href = item.url;
    } else if (item?.category === "Learning Hub" || item?.category === "Learning Path" || item?.category === "Framework" || item?.category === "Technique") {
      // include a hash for chapter/section when available
      if (item.meta?.section?.id) {
        window.location.href = `${item.url}#${item.meta.section.id}`;
      } else if (item.meta?.chapter?.id) {
        window.location.href = `${item.url}#${item.meta.chapter.id}`;
      } else if (item.meta?.id) {
        window.location.href = `${item.url}#${item.meta.id}`;
      } else {
        window.location.href = item.url;
      }
    } else {
      window.location.href = item.url || "/";
    }
  };

  // Stable keyboard handling: attach once and read latest values from refs
  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = Math.min(activeIndexRef.current + 1, resultsRef.current.length - 1);
        setActiveIndexAndRef(next);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = Math.max(activeIndexRef.current - 1, 0);
        setActiveIndexAndRef(prev);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = resultsRef.current[activeIndexRef.current];
        if (item) openItem(item);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  

  

  

  return (
    <div className={`relative w-full max-w-lg ${placement === "header" ? "mx-4" : ""}`}>
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => { if (query.trim()) setOpen(true); }}
        placeholder="Search learning, frameworks, techniques, library..."
        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm placeholder:text-slate-400"
        aria-label="Global Search"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="global-search-results"
        aria-activedescendant={open && activeIndex >= 0 ? `search-result-${activeIndex}` : undefined}
        autoComplete="off"
      />

      {open && (
        <div ref={panelRef} id="global-search-results" role="listbox" aria-label={`Search results for ${query}`} className="absolute left-0 top-full z-50 mt-2 w-full max-h-96 overflow-auto rounded-2xl border bg-white p-4 shadow-lg">
          <SearchResultsPanel
            results={results}
            query={query}
            activeIndex={activeIndex}
            onOpen={openItem}
          />
        </div>
      )}
    </div>
  );
}
