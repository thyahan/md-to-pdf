import { exportPdf } from "../utils/exportPdf";
import "./Toolbar.css";

export function Toolbar() {
  return (
    <header className="toolbar">
      <h1 className="toolbar__title">MD → PDF</h1>
      <button className="toolbar__export-btn" onClick={exportPdf}>
        Export PDF
      </button>
    </header>
  );
}
