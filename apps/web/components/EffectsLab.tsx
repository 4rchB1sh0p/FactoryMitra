'use client';
import { useState, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import ParticleCanvas from './ParticleCanvas';
import { ArrowUpRight, Check, MoveUpRight, RotateCcw } from 'lucide-react';
const assets = ['CNC · PRECISION', 'ROBOT · MOTION', 'PUMP · FLOW', 'DRIVE · POWER'];
export default function EffectsLab() {
  const [active, setActive] = useState(0),
    [exploded, setExploded] = useState(false),
    [dither, setDither] = useState(false),
    [cursor, setCursor] = useState({ x: 0, y: 0 }),
    [fx, setFx] = useState(false),
    [line, setLine] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = setInterval(() => setLine((x) => (x + 1) % 5), 800);
    return () => clearInterval(id);
  }, []);
  const ascii = [
    '[ █████░░░░ ]  SENSOR READY',
    '[ ██████░░░ ]  SIGNAL LOCK',
    '[ ███████░░ ]  DATA STREAM',
    '[ ████████░ ]  MODEL ACTIVE',
    '[ █████████ ]  SYSTEM OK',
  ];
  return (
    <section className="effects-section container" id="interaction-lab">
      <div className="section-heading">
        <div>
          <div className="eyebrow">04 / INTERACTION LAB</div>
          <h2>
            Engineered to feel alive<span className="accent-dot">.</span>
          </h2>
        </div>
        <p>
          Motion is feedback, not decoration. Explore ten lightweight interaction studies. Each one respects
          reduced-motion settings.
        </p>
      </div>
      <div className="effects-grid">
        <article className="effect-card">
          <span className="effect-index">01 / EXPLODED VIEW</span>
          <h3>See every layer.</h3>
          <button
            className="explode-demo"
            onClick={() => setExploded(!exploded)}
            aria-label="Toggle exploded bearing view"
          >
            <span className={`bearing-layer layer-a ${exploded ? 'expanded' : ''}`} />
            <span className={`bearing-layer layer-b ${exploded ? 'expanded' : ''}`} />
            <span className={`bearing-layer layer-c ${exploded ? 'expanded' : ''}`} />
          </button>
          <button className="effect-link" onClick={() => setExploded(!exploded)}>
            {exploded ? 'Assemble component' : 'Separate components'} <MoveUpRight size={14} />
          </button>
        </article>
        <article className="effect-card">
          <span className="effect-index">02 / LIQUID DISTORTION</span>
          <h3>Flow into clarity.</h3>
          <div
            className="liquid-demo"
            onMouseMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              setCursor({
                x: ((e.clientX - box.left) / box.width) * 100,
                y: ((e.clientY - box.top) / box.height) * 100,
              });
            }}
            style={{ '--mouse-x': `${cursor.x}%`, '--mouse-y': `${cursor.y}%` } as CSSProperties}
          >
            <span>DATA</span>
            <span>→</span>
            <strong>ACTION</strong>
          </div>
          <span className="effect-hint">Move your pointer over the field</span>
        </article>
        <article className="effect-card">
          <span className="effect-index">03 / VENOM BUTTON</span>
          <h3>Make the next move.</h3>
          <button className={`venom-button ${fx ? 'activated' : ''}`} onClick={() => setFx(!fx)}>
            {fx ? (
              <>
                <Check size={18} /> ACTION RECORDED
              </>
            ) : (
              <>
                INITIATE ANALYSIS <ArrowUpRight size={17} />
              </>
            )}
          </button>
          <span className="effect-hint">Elastic hover and tactile activation</span>
        </article>
        <article className="effect-card">
          <span className="effect-index">04 / SPIRAL GALLERY</span>
          <h3>One factory. Many systems.</h3>
          <div className="spiral-demo" aria-label="Rotating gallery of asset types">
            {assets.map((a, i) => (
              <button
                className={active === i ? 'spiral-item selected' : 'spiral-item'}
                key={a}
                style={{ '--index': i } as CSSProperties}
                onClick={() => setActive(i)}
              >
                {a}
              </button>
            ))}
          </div>
          <span className="effect-hint">Select a system to bring it forward</span>
        </article>
        <article className="effect-card">
          <span className="effect-index">05 / PARTICLE PORTRAIT</span>
          <h3>People behind uptime.</h3>
          <div className="particle-demo">
            <ParticleCanvas mode="portrait" label="Particle portrait of a technician in a safety helmet. Particles scatter from the pointer." />
            <span>
              TECHNICIAN
              <br />
              CONNECTED
            </span>
          </div>
        </article>
        <article className="effect-card">
          <span className="effect-index">06 / IMAGE ACCORDION</span>
          <h3>Inspect by process.</h3>
          <div className="accordion-demo">
            {['MILL', 'TURN', 'CHECK'].map((x, i) => (
              <button
                key={x}
                onClick={() => setActive(i)}
                className={active === i ? 'selected' : ''}
                aria-label={`View ${x} process`}
              >
                <span>{x}</span>
              </button>
            ))}
          </div>
        </article>
        <article className="effect-card">
          <span className="effect-index">07 / ASCII ANIMATION</span>
          <h3>Signals into sense.</h3>
          <pre
            className="ascii-demo"
            aria-live="off"
          >{`> FACTORYMITRA / TELEMETRY\n> ${ascii[line]}\n> T=${(42 + line * 0.8).toFixed(1)}C  VIB=${(2.1 + line * 0.3).toFixed(1)}mm/s\n> _`}</pre>
        </article>
        <article className="effect-card fill-row">
          <span className="effect-index">08 / 3D PARALLAX</span>
          <h3>Perspective matters.</h3>
          <div
            className="parallax-wrap"
            ref={ref}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 20}deg`);
              e.currentTarget.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.setProperty('--ry', '0deg');
              e.currentTarget.style.setProperty('--rx', '0deg');
            }}
          >
            <div className="parallax-card">
              <span>PLANT RELIABILITY</span>
              <strong>
                98.6<span>%</span>
              </strong>
              <small>SIMULATED KPI</small>
            </div>
          </div>
        </article>
        <article className="effect-card wide">
          <span className="effect-index">09 / DITHER EXPLOSION</span>
          <h3>Clear the noise.</h3>
          <div className="dither-demo">
            <ParticleCanvas mode="dither" exploded={dither} label="Dithered gear made of pixels that explode outward and reassemble." />
            <div className="dither-copy">
              From scattered signals
              <br />
              <strong>to one clear picture.</strong>
            </div>
            <button onClick={() => setDither(!dither)} className="button ghost">
              <RotateCcw size={15} /> {dither ? 'Reassemble gear' : 'Explode pixels'}
            </button>
          </div>
        </article>
        <article className="effect-card wide">
          <span className="effect-index">10 / BEFORE & AFTER</span>
          <h3>From reactive to ready.</h3>
          <div className="before-after-mini">
            <div>
              <span>BEFORE / PAPER & SPREADSHEETS</span>
              <p>Missed service windows. Lost part history. Unplanned downtime.</p>
            </div>
            <div>
              <span>AFTER / FACTORYMITRA</span>
              <p>Planned work. Traceable changes. One shared maintenance view.</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
