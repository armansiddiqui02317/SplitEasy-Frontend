
import { CircleHelp, Wallet, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="topbar">

      <a
        className="brand"
        href="#top"
        aria-label="SplitEasy home"
      >
        <span className="brand-mark">
          <Wallet size={21} strokeWidth={2.2} />
        </span>

        <span>
          split<span>easy</span>
        </span>
      </a>

      <div className="topbar-right">

        <span className="week-pill">
          <span className="status-dot" />
          <Sparkles size={13} />
          WEEK 1 PROJECT
        </span>

        <a
          className="help-link"
          href="#how-it-works"
        >
          <CircleHelp size={17} />
          Help
        </a>

      </div>

    </header>
  );
}
