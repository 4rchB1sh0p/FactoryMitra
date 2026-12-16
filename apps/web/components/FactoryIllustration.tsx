'use client';
import { useState } from 'react';
import { ArrowLeftRight, Cpu, Wrench, Activity } from 'lucide-react';
export default function FactoryIllustration() {
  const [progress, setProgress] = useState(68);
  return (
    <div
      className="factory-stage"
      aria-label="Interactive factory floor illustration with before and after maintenance view"
    >
      <div className="stage-top">
        <span>
          <i className="signal-dot" /> SHOP FLOOR / DIGITAL TWIN
        </span>
        <span>FIG. 001 — SIMULATION</span>
      </div>
      <div className="stage-halo halo-one" />
      <div className="stage-halo halo-two" />
      <div className="machine machine-left">
        <div className="machine-top">
          <div className="machine-display">
            CNC 01 <small>● ONLINE</small>
          </div>
          <div className="machine-light" />
        </div>
        <div className="machine-window">
          <div className="window-glow">
            <span className="tool-head" />
            <span className="tool-bit" />
            <span className="work-piece" />
          </div>
        </div>
        <div className="machine-lower">
          <i />
          <i />
          <i />
        </div>
        <div className="machine-foot" />
      </div>
      <div className="machine machine-right">
        <div className="machine-top">
          <div className="machine-display">
            CNC 02 <small>● ACTIVE</small>
          </div>
          <div className="machine-light" />
        </div>
        <div className="machine-window">
          <div className="window-glow">
            <span className="tool-head" />
            <span className="tool-bit" />
            <span className="work-piece" />
          </div>
        </div>
        <div className="machine-lower">
          <i />
          <i />
          <i />
        </div>
        <div className="machine-foot" />
      </div>
      <div className="stage-floor">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="stage-overlay" style={{ width: `${100 - progress}%` }}>
        <span>BEFORE: REACTIVE</span>
      </div>
      <div className="floating-widget widget-health">
        <Activity size={15} />
        <div>
          Asset health
          <strong>
            94.2% <span>↑</span>
          </strong>
        </div>
      </div>
      <div className="floating-widget widget-work">
        <Wrench size={15} />
        <div>
          Work order <strong>WO-101 · ACTIVE</strong>
        </div>
      </div>
      <div className="stage-bottom">
        <span>BEFORE</span>
        <label htmlFor="reveal">
          <ArrowLeftRight size={14} /> SLIDE TO COMPARE
        </label>
        <input
          id="reveal"
          type="range"
          min="5"
          max="95"
          value={progress}
          onChange={(e) => setProgress(+e.target.value)}
          aria-label="Compare reactive and planned maintenance"
        />
        <span>AFTER</span>
      </div>
    </div>
  );
}
