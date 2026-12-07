"use client";

import { useEffect, useState } from "react";
import { FUNCTIONS, LAYERS, PHASES, STAKEHOLDERS } from "./data";
import { usePublic } from "./brand";
import { B, Icon, Lotus, SectionHead } from "./Motifs";

// The ecosystem map and the phased roadmap. Both are driven by the deck's
// own lists: nine stakeholder groups, twelve functions, four layers.

const R = 39;

function spot(i: number, total: number) {
  const a = (Math.PI * 2 * i) / total - Math.PI / 2;
  return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
}

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((n) => (n + 1) % STAKEHOLDERS.length), 2800);
    return () => clearInterval(t);
  }, [auto]);

  const s = STAKEHOLDERS[active];

  return (
    <section className="tz-section tz-section-alt" id="ecosystem" aria-labelledby="ecosystem-title">
      <div className="tz-wrap">
        <SectionHead n="05" id="ecosystem" title={{ en: "The ecosystem around one record", vi: "Hệ sinh thái quanh một hồ sơ giao dịch" }}>
          <p>
            <B
              stack
              t={{
                en: "Nine groups of partners, one digital trade record between them. Tap a group to see what it does and what it is allowed to see.",
                vi: "Chín nhóm đối tác, một hồ sơ giao dịch số ở giữa. Chạm vào một nhóm để xem vai trò và phần được phép xem.",
              }}
            />
          </p>
        </SectionHead>

        <div className="tz-eco">
          <div className="tz-eco-map">
            <svg viewBox="0 0 100 100" className="tz-eco-lines" aria-hidden="true">
              <circle cx="50" cy="50" r={R} className="tz-eco-orbit" />
              <circle cx="50" cy="50" r="22" className="tz-eco-orbit tz-eco-orbit-in" />
              {STAKEHOLDERS.map((st, i) => {
                const p = spot(i, STAKEHOLDERS.length);
                return (
                  <g key={st.n}>
                    <line x1="50" y1="50" x2={p.x} y2={p.y} className="tz-eco-line" data-on={i === active} />
                    {i === active ? (
                      <circle r="1.300" className="tz-eco-pulse">
                        <animate attributeName="cx" values={`${p.x};50;${p.x}`} dur="2.400s" repeatCount="indefinite" />
                        <animate attributeName="cy" values={`${p.y};50;${p.y}`} dur="2.400s" repeatCount="indefinite" />
                      </circle>
                    ) : null}
                  </g>
                );
              })}
            </svg>
            <div className="tz-eco-core">
              <Lotus size={30} />
              <strong>Trade record</strong>
              <span lang="vi">Hồ sơ giao dịch</span>
            </div>
            {STAKEHOLDERS.map((st, i) => {
              const p = spot(i, STAKEHOLDERS.length);
              return (
                <button
                  key={st.n}
                  type="button"
                  className="tz-eco-node"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  data-on={i === active}
                  aria-pressed={i === active}
                  aria-label={st.name.en}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                >
                  <Icon name={st.icon} size={20} />
                  <span className="tz-eco-num">{st.n}</span>
                </button>
              );
            })}
          </div>

          <div className="tz-eco-panel" key={s.n}>
            <p className="tz-eco-n">{s.n} / 09</p>
            <h3 className="tz-eco-name">
              <B t={s.name} stack />
            </h3>
            <dl>
              <dt>
                <B t={{ en: "What they do", vi: "Vai trò" }} />
              </dt>
              <dd>
                <B t={s.does} stack />
              </dd>
              <dt>
                <B t={{ en: "What they see", vi: "Phần được xem" }} />
              </dt>
              <dd>
                <B t={s.sees} stack />
              </dd>
            </dl>
            <ul className="tz-eco-list">
              {STAKEHOLDERS.map((st, i) => (
                <li key={st.n}>
                  <button
                    type="button"
                    data-on={i === active}
                    onClick={() => {
                      setAuto(false);
                      setActive(i);
                    }}
                  >
                    <span>{st.n}</span>
                    {st.name.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="tz-note">
          <B
            stack
            t={{
              en: "Participation and system integration depend on partner agreements.",
              vi: "Việc tham gia và tích hợp hệ thống phụ thuộc thỏa thuận với các đối tác.",
            }}
          />
        </p>
      </div>
    </section>
  );
}

export function Roadmap() {
  const owner = usePublic() ? "Owner" : "Taozone";
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const p = PHASES[phase - 1];

  return (
    <section className="tz-section" id="roadmap" aria-labelledby="roadmap-title">
      <div className="tz-wrap">
        <SectionHead n="06" id="roadmap" title={{ en: "Phased roadmap", vi: "Lộ trình theo giai đoạn" }}>
          <p>
            <B
              stack
              t={{
                en: "The whole concept, built in three phases. Each phase is useful on its own and earns the next. Tap a phase.",
                vi: "Toàn bộ ý tưởng, xây dựng qua ba giai đoạn. Mỗi giai đoạn tự có giá trị và mở đường cho giai đoạn sau. Chạm vào một giai đoạn.",
              }}
            />
          </p>
        </SectionHead>

        <ol className="tz-flow">
          {PHASES.map((ph) => (
            <li key={ph.n}>
              <button type="button" className="tz-flow-step" aria-pressed={phase === ph.n} onClick={() => setPhase(ph.n)}>
                <span className="tz-flow-n">
                  Phase {ph.n} · <span lang="vi">Giai đoạn {ph.n}</span>
                </span>
                <span className="tz-flow-title">
                  <B t={ph.title} stack />
                </span>
                {ph.n === 1 ? (
                  <span className="tz-flow-here">
                    <B t={{ en: "This prototype", vi: "Bản mẫu này" }} />
                  </span>
                ) : null}
              </button>
              <span className="tz-flow-arrow" aria-hidden="true">
                <Icon name="arrow" size={20} />
              </span>
            </li>
          ))}
          <li>
            <div className="tz-flow-step tz-flow-later">
              <span className="tz-flow-n">
                Later research item* · <span lang="vi">Nghiên cứu về sau*</span>
              </span>
              <span className="tz-flow-title">
                <B t={{ en: "Blockchain & smart contracts", vi: "Blockchain & hợp đồng thông minh" }} stack />
              </span>
            </div>
          </li>
        </ol>

        <div className="tz-phase" key={phase}>
          <div className="tz-phase-main">
            <p className="tz-phase-sum">
              <B t={p.summary} stack />
            </p>
            <ul className="tz-delivers">
              {p.delivers.map((d) => (
                <li key={d.en}>
                  <span className="tz-check-dot">
                    <Icon name="check" size={13} />
                  </span>
                  <B t={d} stack />
                </li>
              ))}
            </ul>
            <p className="tz-phase-tz">
              <Lotus size={20} />
              <B t={p.taozone} stack />
            </p>
          </div>

          <div className="tz-fns">
            <h3 className="tz-fns-h">
              <B t={{ en: "12 core business functions", vi: "12 nhóm chức năng chiến lược" }} stack />
            </h3>
            <ul>
              {FUNCTIONS.map((f) => (
                <li key={f.n} data-on={f.phase === phase} data-built={f.phase < phase}>
                  <span className="tz-fn-n">{f.n}</span>
                  <B t={f.name} stack />
                  <span className="tz-fn-p">P{f.phase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tz-layers">
          <h3 className="tz-fns-h">
            <B t={{ en: "Four-layer strategic architecture", vi: "Kiến trúc chiến lược bốn tầng" }} stack />
          </h3>
          <ol>
            {LAYERS.map((l, i) => (
              <li key={l.en} data-ours={i === 1 || i === 2}>
                <span className="tz-fn-n">0{i + 1}</span>
                <B t={l} stack />
                <span className="tz-layer-who">
                  {i === 1 || i === 2 ? `dd/studio + ${owner}` : owner}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="tz-note">
          <B
            stack
            t={{
              en: "* Future blockchain and equity digitization: subject to feasibility and legal review.",
              vi: "* Blockchain và số hóa cổ phần trong tương lai: cần đánh giá khả thi và pháp lý.",
            }}
          />
        </p>
      </div>
    </section>
  );
}
