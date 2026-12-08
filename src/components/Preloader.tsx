import "./Preloader.css"

const TITULO = "text-6xl font-medium tracking-[-0.03em] text-ink xl:text-7xl 2xl:text-8xl";

export default function Preloader() {
  return (
    <>
      <div className="preloader-pane div1 animateUp hidden xl:grid" id="preloader-1">
        <h1 className={TITULO}>Ruletify</h1>
      </div>
      <div className="preloader-pane div2 animateDown hidden xl:grid" id="preloader-2">
        <h1 className={TITULO}>Ruletify</h1>
      </div>
    </>
  );
}
