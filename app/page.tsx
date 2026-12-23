"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Dices,
  Eye,
  EyeOff,
  Hexagon,
  Info,
  Leaf,
  Minus,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
  Waves,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Board } from "@/components/board";
import { generateBoard, resources, type GameMode, type Tile } from "@/lib/game";
export default function Home() {
  const [mode, setMode] = useState<GameMode>("standard");
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [visible, setVisible] = useState(true);
  const [balanced, setBalanced] = useState(true);
  const [pips, setPips] = useState(true);
  const [settings, setSettings] = useState(false);
  const [help, setHelp] = useState(false);
  const [generation, setGeneration] = useState(1);
  const [notice, setNotice] = useState("");
  const [zoom, setZoom] = useState(1);
  const settingsRef = useRef<HTMLDialogElement>(null);
  const helpRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("settler.board.v1") ?? "null");
      if (
        saved && ["standard", "extension"].includes(saved.mode) &&
        Array.isArray(saved.tiles) &&
        saved.tiles.length === (saved.mode === "standard" ? 19 : 30) &&
        saved.tiles.every((tile: Tile, index: number) =>
          tile && tile.id === index && Number.isFinite(tile.x) && Number.isFinite(tile.y) &&
          resources.some(resource => resource.id === tile.resource) &&
          (tile.resource === "desert" ? tile.number === null :
            Number.isInteger(tile.number) && tile.number! >= 2 && tile.number! <= 12 && tile.number !== 7)
        ) &&
        [saved.visible, saved.balanced, saved.pips].every(value => typeof value === "boolean") &&
        Number.isSafeInteger(saved.generation) && saved.generation > 0
      ) {
        setMode(saved.mode);
        setTiles(saved.tiles);
        setVisible(saved.visible);
        setBalanced(saved.balanced);
        setPips(saved.pips);
        setGeneration(saved.generation);
        return;
      }
    } catch {
      // Storage may be unavailable or contain an interrupted save.
    }
    setTiles(generateBoard("standard"));
  }, []);
  useEffect(() => {
    if (!tiles.length) return;
    try {
      localStorage.setItem("settler.board.v1", JSON.stringify({
        tiles, mode, visible, balanced, pips, generation,
      }));
    } catch {
      // The generator also works when browser storage is disabled.
    }
  }, [tiles, mode, visible, balanced, pips, generation]);
  useEffect(() => {
    if (settings) settingsRef.current?.showModal();
    else settingsRef.current?.close();
  }, [settings]);
  useEffect(() => {
    if (help) helpRef.current?.showModal();
    else helpRef.current?.close();
  }, [help]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 3200);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  function generate(nextMode = mode, nextBalanced = balanced) {
    setTiles(generateBoard(nextMode, nextBalanced));
    setGeneration((g) => g + 1);
    setNotice("A fresh island, ready to explore.");
  }
  function changeMode(next: GameMode) {
    if (next !== mode) {
      setMode(next);
      setZoom(1);
      generate(next);
    }
  }
  return (
    <div className="app-shell">
      <header className="site-header">
        <a href="/" className="brand" aria-label="Settler home">
          <span className="brand-mark">
            <Hexagon size={32} strokeWidth={1.5} />
            <Sprout size={17} />
          </span>
          <span>
            settler<span className="brand-dot">.</span>
          </span>
        </a>
        <nav>
          <span className="header-caption">LESS SETUP. MORE PLAY.</span>
          <button className="how-button" onClick={() => setHelp(true)}>
            <span>How it works</span>
            <span className="help-circle">?</span>
          </button>
        </nav>
      </header>
      <main>
        <section className="intro">
          <h1>Catan board generator<span>.</span></h1>
          <p>Choose your edition, shuffle the terrain, and reveal the numbers when your island is ready.</p>
        </section>
        <div className="workspace">
          <aside className="setup-panel">
            <div className="panel-heading">
              <span className="small-icon">
                <Settings2 size={18} />
              </span>
              <h2>Your game, your island</h2>
            </div>
            <div className="setup-section">
              <div className="label-row">
                <label>GAME EDITION</label>
                <span>01</span>
              </div>
              <div className="edition-options">
                <button
                  onClick={() => changeMode("standard")}
                  className={`edition ${mode === "standard" ? "selected" : ""}`}
                  aria-pressed={mode === "standard"}
                >
                  <span className="edition-icon">
                    <Hexagon size={25} />
                  </span>
                  <span>
                    <strong>Standard</strong>
                    <small>
                      3–4 players <i /> 19 hexes
                    </small>
                  </span>
                  <span className="radio">
                    {mode === "standard" && <span />}
                  </span>
                </button>
                <button
                  onClick={() => changeMode("extension")}
                  className={`edition ${mode === "extension" ? "selected" : ""}`}
                  aria-pressed={mode === "extension"}
                >
                  <span className="edition-icon extended-icon">
                    <Hexagon size={21} />
                    <Hexagon size={21} />
                  </span>
                  <span>
                    <strong>Extension</strong>
                    <small>
                      5–6 players <i /> 30 hexes
                    </small>
                  </span>
                  <span className="radio">
                    {mode === "extension" && <span />}
                  </span>
                </button>
              </div>
            </div>
            <div className="setup-section numbers-section">
              <div className="label-row">
                <label>NUMBER TOKENS</label>
                <span>02</span>
              </div>
              <div className="toggle-row">
                <span className="toggle-label">
                  <Eye size={18} />
                  <span>Show numbers</span>
                </span>
                <button
                  className={`switch ${visible ? "on" : ""}`}
                  role="switch"
                  aria-checked={visible}
                  aria-label="Show number tokens"
                  onClick={() => setVisible((v) => !v)}
                >
                  <span />
                </button>
              </div>
              <p className="field-description">
                A little mystery? Hide the numbers while you place your terrain.
              </p>
              <div className="balance-note">
                <ShieldCheck size={15} />
                <span>
                  {balanced ? "Balanced by nature" : "Anything goes"}
                  <small>
                    {balanced
                      ? "No neighboring 6s or 8s."
                      : "All number placements are possible."}
                  </small>
                </span>
                <button
                  aria-label="Adjust board settings"
                  onClick={() => setSettings(true)}
                >
                  <Settings2 size={15} />
                </button>
              </div>
            </div>
            <Button className="generate-button" onClick={() => generate()}>
              <Dices size={19} />
              Generate new board
              <ArrowRight size={17} />
            </Button>
            <p className="generate-caption">
              A new possibility. Every single time.
            </p>
            <div className="panel-bottom">
              <Leaf size={17} />
              <p>
                Less time setting up.
                <br />
                <strong>More time making memories.</strong>
              </p>
            </div>
          </aside>
          <section className="board-panel" aria-label="Generated game board">
            <div className="board-toolbar">
              <div>
                <span className="live-dot" />
                <span>YOUR ISLAND</span>
                <span className="board-number">
                  NO. {String(generation).padStart(3, "0")}
                </span>
              </div>
              <button
                className="board-settings"
                onClick={() => setSettings(true)}
              >
                <Settings2 size={15} />
                <span>Board settings</span>
              </button>
            </div>
            <div
              className={`board-canvas ${mode === "extension" ? "extension-canvas" : ""}`}
            >
              <div className="board-aura" />
              <div
                className="board-wrap"
                style={{ transform: `scale(${zoom})` }}
              >
                {tiles.length > 0 ? (
                  <Board key={generation} tiles={tiles} visible={visible} pips={pips} />
                ) : (
                  <div className="board-loading">
                    <Hexagon size={45} />
                    <span>Finding your island…</span>
                  </div>
                )}
              </div>
              <div className="board-tag">
                <Waves size={14} />
                <span>A little island. Endless possibilities.</span>
              </div>
              <div className="zoom-controls">
                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.max(0.8, Math.round((z - 0.1) * 10) / 10),
                    )
                  }
                  aria-label="Zoom out"
                  disabled={zoom <= 0.8}
                >
                  <Minus size={15} />
                </button>
                <button
                  className="zoom-reset"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.min(1.2, Math.round((z + 0.1) * 10) / 10),
                    )
                  }
                  aria-label="Zoom in"
                  disabled={zoom >= 1.2}
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
            <div className="board-footer">
              <Button className="mobile-shuffle" onClick={() => generate()}>
                <Dices size={18} /> Shuffle board
              </Button>
              <span>
                <Users size={15} />
                {mode === "standard" ? "3–4" : "5–6"} players
                <span className="divider" />
                {mode === "standard" ? "19" : "30"} terrain hexes
              </span>
              <button onClick={() => setVisible((v) => !v)}>
                {visible ? <Eye size={15} /> : <EyeOff size={15} />}
                <span>{visible ? "Hide numbers" : "Reveal numbers"}</span>
                <ChevronDown size={13} />
              </button>
            </div>
          </section>
        </div>
        <section className="legend-section">
          <div className="legend-title">
            <span className="eyebrow">KNOW YOUR LAND</span>
            <h2>Every hex has a story.</h2>
            <p>Six landscapes. A world of possibilities.</p>
          </div>
          <div className="resource-legend">
            {resources.map((r) => (
              <div className="resource" key={r.id}>
                <div
                  className={`resource-icon ${r.id}`}
                  style={{ "--resource-color": r.color } as React.CSSProperties}
                >
                  <ResourceIcon type={r.id} />
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.material}</span>
                </div>
                <span className="resource-count">
                  {tiles.filter((t) => t.resource === r.id).length || "–"}
                </span>
              </div>
            ))}
          </div>
        </section>
        <div className="tip-bar">
          <span className="tip-icon">
            <Sparkles size={19} />
          </span>
          <p>
            <strong>A little setup tip</strong>
            <span>
              Hide the numbers, build your island, then reveal them for a fair
              start. Your first settlement awaits.
            </span>
          </p>
          <button onClick={() => setVisible((v) => !v)}>
            {visible ? "Hide numbers" : "Reveal numbers"}
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
      <footer className="site-footer">
        <span>Made for good company & a little friendly competition.</span>
        <span>
          An unofficial companion for Catan.
          <span className="footer-leaf">
            <Sprout size={15} />
          </span>
        </span>
      </footer>
      <div className={`toast ${notice ? "show" : ""}`} role="status">
        <Check size={17} />
        {notice}
      </div>
      <dialog
        ref={settingsRef}
        className="modal"
        onCancel={() => setSettings(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSettings(false);
        }}
      >
        <div className="modal-header">
          <span className="small-icon">
            <Settings2 size={20} />
          </span>
          <button
            aria-label="Close settings"
            onClick={() => setSettings(false)}
          >
            <X size={20} />
          </button>
        </div>
        <h2>Make it your island.</h2>
        <p className="modal-description">
          A few little preferences for your next game.
        </p>
        <div className="modal-setting">
          <span>
            <strong>Keep 6s & 8s apart</strong>
            <small>
              High-probability tokens won’t share an edge.
              <br />
              Changing this generates a fresh board.
            </small>
          </span>
          <button
            className={`switch ${balanced ? "on" : ""}`}
            role="switch"
            aria-checked={balanced}
            aria-label="Keep 6s and 8s apart"
            onClick={() => {
              setBalanced((v) => !v);
              generate(mode, !balanced);
            }}
          >
            <span />
          </button>
        </div>
        <div className="modal-setting">
          <span>
            <strong>Probability dots</strong>
            <small>More dots mean a more likely dice roll.</small>
          </span>
          <button
            className={`switch ${pips ? "on" : ""}`}
            role="switch"
            aria-checked={pips}
            aria-label="Show probability dots"
            onClick={() => setPips((v) => !v)}
          >
            <span />
          </button>
        </div>
        <Button className="modal-done" onClick={() => setSettings(false)}>
          All set
          <Check size={16} />
        </Button>
      </dialog>
      <dialog
        ref={helpRef}
        className="modal help-modal"
        onCancel={() => setHelp(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setHelp(false);
        }}
      >
        <div className="modal-header">
          <span className="small-icon">
            <Sprout size={21} />
          </span>
          <button
            aria-label="Close instructions"
            onClick={() => setHelp(false)}
          >
            <X size={20} />
          </button>
        </div>
        <h2>Your next game, in three steps.</h2>
        <p className="modal-description">
          Bring your Catan set. We’ll bring the island.
        </p>
        <ol className="steps">
          <li>
            <span>01</span>
            <div>
              <strong>Pick your gathering</strong>
              <p>
                Choose the original game for 3–4 players or the extension for
                5–6.
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>Build a fresh island</strong>
              <p>
                Generate a layout and match the terrain with your physical
                tiles. Hide the numbers for an unspoiled setup.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>Reveal & settle in</strong>
              <p>
                Reveal the number tokens, place them on your tiles, and put the
                robber on a desert. Add your sea frame and harbors using your
                game’s rules.
              </p>
            </div>
          </li>
        </ol>
        <div className="help-note">
          <Info size={16} />
          <p>
            This generates terrain and numbers. Harbors are not included. The
            extension uses the classic 30-hex island.
          </p>
        </div>
        <Button className="modal-done" onClick={() => setHelp(false)}>
          Let’s build an island
          <ArrowRight size={16} />
        </Button>
      </dialog>
    </div>
  );
}
function ResourceIcon({ type }: { type: string }) {
  if (type === "forest")
    return (
      <svg viewBox="0 0 32 32">
        <path d="M16 3 7 17h5l-8 9h24l-8-9h5Z" fill="currentColor" />
        <path d="M16 24v6" stroke="currentColor" strokeWidth="3" />
      </svg>
    );
  if (type === "mountains")
    return (
      <svg viewBox="0 0 32 32">
        <path d="m2 26 10-19 8 14 5-10 7 15Z" fill="currentColor" />
        <path d="m12 7-4 8 4-2 4 2Z" fill="#f5f2e9" />
      </svg>
    );
  if (type === "hills")
    return (
      <svg viewBox="0 0 32 32">
        <path d="M2 25Q6 8 15 16 21 2 31 25Z" fill="currentColor" />
        <path
          d="M4 27q12-13 25 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  if (type === "fields")
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M16 3v27" />
        {[9, 15, 21].map((y) => (
          <path key={y} d={`M16 ${y}q-9-1-8-8 8 1 8 8Zm0 0q9-1 8-8-8 1-8 8Z`} />
        ))}
      </svg>
    );
  if (type === "desert")
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M16 28V7a3 3 0 0 1 6 0v21M16 18H9a3 3 0 0 1-3-3V9m16 10h4a3 3 0 0 0 3-3v-4M11 28h15" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32">
      <path d="M9 22v6m13-6v6" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M5 17c-5-7 1-13 7-10 3-5 10-3 11 2 8-1 10 9 4 13H9c-5 0-7-3-4-5Z"
        fill="currentColor"
      />
      <ellipse cx="27" cy="17" rx="4" ry="5" fill="#66764c" />
    </svg>
  );
}
