import { useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Check, ChevronDown, ImagePlus, Info, ScanLine, SlidersHorizontal, Sparkles, Upload, UserRound, X } from "lucide-react";
import { groups, starterSliders } from "./data/sliders";
import type { ShapeSlider, SliderGroup } from "./types";
import { parseShapeXml } from "./lib/shapeXml";
import packageJson from "../package.json";

type ImageSlot = "reference" | "front" | "side" | "back";
type Images = Partial<Record<ImageSlot, string>>;

const slotLabels: Record<ImageSlot, string> = {
  reference: "Target reference",
  front: "Avatar · front",
  side: "Avatar · side",
  back: "Avatar · back"
};

function ImageCard({ slot, image, onChange, onRemove }: {
  slot: ImageSlot; image?: string; onChange: (value: string) => void; onRemove: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return <div className={`image-card ${image ? "has-image" : ""}`}>
    {image ? <img src={image} alt={slotLabels[slot]} /> : <div className="image-placeholder">
      {slot === "reference" ? <ImagePlus size={22} /> : <UserRound size={22} />}
      <span>{slotLabels[slot]}</span>
      <small>{slot === "reference" ? "The shape you're aiming for" : "A clear, neutral avatar view"}</small>
    </div>}
    <div className="image-card-footer">
      <span>{slotLabels[slot]}</span>
      <button className="icon-button" title={image ? "Replace image" : "Upload image"} onClick={() => input.current?.click()}>
        <Upload size={15} />
      </button>
      {image && <button className="icon-button danger" title="Remove image" onClick={onRemove}><X size={15} /></button>}
      <input ref={input} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => onChange(String(reader.result));
        reader.readAsDataURL(file);
        e.currentTarget.value = "";
      }} />
    </div>
  </div>;
}

function App() {
  const [images, setImages] = useState<Images>({});
  const [sliders, setSliders] = useState<ShapeSlider[]>(starterSliders);
  const [activeGroup, setActiveGroup] = useState<SliderGroup>("Body");
  const [profileName, setProfileName] = useState("My avatar");
  const [showInfo, setShowInfo] = useState(false);
  const [importMessage, setImportMessage] = useState("");
  const importRef = useRef<HTMLInputElement>(null);

  const visibleSliders = useMemo(() => sliders.filter(s => s.group === activeGroup), [sliders, activeGroup]);
  const populatedViews = [images.front, images.side, images.back].filter(Boolean).length;
  const setImage = (slot: ImageSlot, value?: string) => setImages(prev => {
    const next = { ...prev };
    if (value) next[slot] = value; else delete next[slot];
    return next;
  });

  const updateSlider = (id: string, field: "current" | "targetMin" | "targetMax", value: number) => {
    const next = clamp(value);
    setSliders(prev => prev.map(s => {
      if (s.id !== id) return s;
      if (field === "current") return { ...s, current: next };
      if (field === "targetMin") return { ...s, targetMin: next, targetMax: s.targetMax === null ? next : Math.max(next, s.targetMax) };
      return { ...s, targetMin: s.targetMin === null ? next : Math.min(s.targetMin, next), targetMax: next };
    }));
  };

  const exportProfile = () => {
    const payload = {
      format: "shaiper-shape-profile",
      version: 1,
      profileName,
      exportedAt: new Date().toISOString(),
      sliders: sliders.map(({ id, parameterId, name, group, current, targetMin, targetMax }) => ({ id, parameterId, name, group, current, targetMin, targetMax }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "shaiper-shape-profile.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const importProfile = async (file?: File) => {
    if (!file) return;
    try {
      const source = await file.text();
      if (file.name.toLowerCase().endsWith(".xml") || source.trimStart().startsWith("<?xml") || source.includes("<linden_genepool")) {
        const result = parseShapeXml(source);
        setSliders(result.sliders);
        setProfileName(file.name.replace(/\.xml$/i, ""));
        setImportMessage([`Imported ${result.sliders.filter(s => s.current !== null).length} recognised shape sliders.`, ...result.warnings].join(" "));
        return;
      }
      const parsed = JSON.parse(source);
      const rows = Array.isArray(parsed) ? parsed : parsed.sliders;
      if (!Array.isArray(rows)) throw new Error("No sliders array found.");
      const byId = new Map<number, Record<string, unknown>>();
      for (const row of rows as Record<string, unknown>[]) {
        if (row.parameterId !== undefined) byId.set(Number(row.parameterId), row);
      }
      const imported = starterSliders.map(base => {
        const row = byId.get(base.parameterId) ?? (rows as Record<string, unknown>[]).find(item => item.id === base.id);
        if (!row) return base;
        const nullable = (value: unknown): number | null => value === null || value === undefined || value === "" ? null : clamp(Number(value));
        const current = nullable(row.current ?? row.value);
        const low = nullable(row.targetMin);
        const high = nullable(row.targetMax);
        return { ...base, current, targetMin: low, targetMax: high };
      });
      setSliders(imported);
      if (parsed.profileName) setProfileName(String(parsed.profileName));
      setImportMessage(`Imported profile with ${imported.filter(s => s.current !== null).length} current slider values.`);
    } catch (error) {
      setImportMessage(error instanceof Error ? error.message : "Could not read that profile.");
    }
  };

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="shAIper home"><span className="brand-mark">s<span>AI</span></span><span className="brand-name">shAIper</span></a>
      <div className="topbar-right">
        <span className="status-dot" /> <span className="status-label">LOCAL WORKSPACE</span>
        <button className="outline-button" onClick={() => importRef.current?.click()}><ArrowUpFromLine size={15} /> Import shape</button>
        <input ref={importRef} hidden type="file" accept="application/json,.json,application/xml,.xml,text/xml" onChange={e => { void importProfile(e.target.files?.[0]); e.currentTarget.value = ""; }} />
        <button className="primary-button" onClick={exportProfile}><ArrowDownToLine size={15} /> Export profile</button>
      </div>
    </header>

    <section className="intro">
      <div className="eyebrow"><Sparkles size={13} /> SECOND LIFE SHAPE STUDIO</div>
      <h1>Find the shape.<br /><span>Not the guesswork.</span></h1>
      <p>Compare a reference with your avatar. shAIper will learn how your shape responds and turn visual differences into practical slider ranges.</p>
    </section>

    <section className="workspace-grid">
      <div className="left-column">
        <section className="panel image-panel">
          <div className="panel-heading">
            <div><div className="section-kicker">01 / VISUAL INPUT</div><h2>Bring your references</h2></div>
            <button className="subtle-button" onClick={() => setShowInfo(v => !v)}><Info size={15} /> Image guide</button>
          </div>
          {showInfo && <div className="info-callout">Use neutral lighting, a relaxed A-pose, consistent camera distance and minimal perspective distortion. Front and side views are especially useful. Avoid clothing that hides the silhouette.</div>}
          <div className="reference-grid">
            <ImageCard slot="reference" image={images.reference} onChange={v => setImage("reference", v)} onRemove={() => setImage("reference")} />
          </div>
          <div className="view-label"><span>YOUR CURRENT AVATAR</span><span>{populatedViews}/3 VIEWS ADDED</span></div>
          <div className="avatar-grid">
            {(["front", "side", "back"] as const).map(slot => <ImageCard key={slot} slot={slot} image={images[slot]} onChange={v => setImage(slot, v)} onRemove={() => setImage(slot)} />)}
          </div>
        </section>

        <section className="panel calibration-panel">
          <div className="panel-heading">
            <div><div className="section-kicker">02 / PERSONAL CALIBRATION</div><h2>Teach it your shape</h2></div>
            <span className="tag tag-muted">FOUNDATION</span>
          </div>
          <p className="panel-copy">The same slider can look different across bodies. Calibration records how <em>your</em> avatar changes when a known slider changes.</p>
          <div className="calibration-steps">
            <div className="cal-step"><span className="step-number">1</span><div><strong>Save a baseline</strong><small>Current slider values + matching avatar views.</small></div><span className="step-state"><Check size={13} /> Ready to capture</span></div>
            <div className="cal-step"><span className="step-number">2</span><div><strong>Change one slider</strong><small>Record the new value and capture the same views.</small></div><span className="step-state pending">Awaiting data</span></div>
            <div className="cal-step"><span className="step-number">3</span><div><strong>Learn the response</strong><small>Build a per-avatar map, including coupled effects.</small></div><span className="step-state pending">Not calibrated</span></div>
          </div>
          <div className="calibration-note"><Info size={15} /> Image-to-slider recommendations unlock after the visual measurements are connected to real, measured slider changes. No fabricated numbers.</div>
        </section>
      </div>

      <div className="right-column">
        <section className="panel profile-panel">
          <div className="panel-heading">
            <div><div className="section-kicker">AVATAR PROFILE</div><h2>Shape settings</h2></div>
            <SlidersHorizontal size={18} className="muted-icon" />
          </div>
          <label className="field-label" htmlFor="profile-name">PROFILE NAME</label>
          <input id="profile-name" className="text-input" value={profileName} onChange={e => setProfileName(e.target.value)} />
          <div className="profile-meta"><span><span className="mini-dot" /> {sliders.filter(s => s.current !== null).length}/{sliders.length} values imported</span><span>Scale: 0–100</span></div>
          <p className="import-hint">Export in Second Life: Develop → Avatar → Character Tests → Appearance to XML.</p>
        </section>

        <section className="panel sliders-panel">
          <div className="panel-heading">
            <div><div className="section-kicker">03 / SLIDER CROSS-REFERENCE</div><h2>Slider ranges</h2></div>
            <span className="tag tag-muted">{sliders.length} PARAMETERS</span>
          </div>
          <p className="panel-copy compact">Import your Second Life XML to populate current values, then enter target ranges for comparison.</p>
          <div className="tabs" role="tablist">
            {groups.map(group => <button key={group} role="tab" aria-selected={activeGroup === group} className={activeGroup === group ? "active" : ""} onClick={() => setActiveGroup(group)}>{group}</button>)}
          </div>
          <div className="slider-list">
            {visibleSliders.map(slider => <div className="slider-row" key={slider.id}>
              <div className="slider-row-title"><strong>{slider.name}</strong><span>Current <b>{slider.current ?? "—"}</b></span></div>
              <input aria-label={`${slider.name} current value`} className="range-input current-range" type="range" min="0" max="100" value={slider.current ?? 0} disabled={slider.current === null} onChange={e => updateSlider(slider.id, "current", Number(e.target.value))} />
              <div className="target-range-row">
                <label>Target range</label>
                <div className="range-fields">
                  <input aria-label={`${slider.name} target minimum`} type="number" min="0" max="100" value={slider.targetMin ?? ""} onChange={e => updateSlider(slider.id, "targetMin", clamp(Number(e.target.value)))} />
                  <span>to</span>
                  <input aria-label={`${slider.name} target maximum`} type="number" min="0" max="100" value={slider.targetMax ?? ""} onChange={e => updateSlider(slider.id, "targetMax", clamp(Number(e.target.value)))} />
                </div>
              </div>
            </div>)}
            {visibleSliders.length === 0 && <div className="empty-state">No sliders in this group yet.</div>}
          </div>
          <div className="range-legend"><span><i className="legend-current" /> Current value</span><span><i className="legend-target" /> Target range</span></div>
        </section>
        <section className="result-panel">
          <div className="result-icon"><ScanLine size={19} /></div>
          <div><div className="section-kicker">04 / SHAPE MATCH</div><h3>Analysis engine: next milestone</h3><p>Once calibration data and visual measurements are connected, this panel will show recommended ranges, acceptable ranges and slider trade-offs.</p></div>
          <ChevronDown size={16} className="result-chevron" />
        </section>
        {importMessage && <div className="toast"><span>{importMessage}</span><button onClick={() => setImportMessage("")}><X size={14} /></button></div>}
      </div>
    </section>

    <footer><span>shAIper <b>{packageJson.version}</b></span><span>Built around measured shape data, not mesh assumptions.</span><span>Images remain in this browser session.</span></footer>
  </main>;
}

function clamp(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export default App;
