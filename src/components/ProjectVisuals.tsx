import type { ProjectItem } from "@/data/projects";

interface ProjectVisualsProps {
  variant: ProjectItem["visualVariant"];
  className?: string;
}

/**
 * Original monochrome data-inspired schematics & technical illustrations.
 * Never simulates fake software screenshots; each diagram communicates system architecture.
 */
export function ProjectVisuals({ variant, className = "" }: ProjectVisualsProps) {
  if (variant === "prescript") {
    return (
      <div
        className={`relative overflow-hidden border border-white/15 bg-[#121212] p-5 sm:p-6 ${className}`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
          <span>SCHEMATIC // CLOSED-LOOP PRESCRIPTIVE PIPELINE</span>
          <span>FIG. 01</span>
        </div>
        <svg
          role="img"
          aria-label="Conceptual architecture diagram for Supply Prescript predictive and optimisation workflow"
          viewBox="0 0 560 300"
          className="h-auto max-h-[260px] xl:max-h-[300px] w-full"
        >
          {/* Grid lines */}
          <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
            <line x1="0" y1="75" x2="560" y2="75" />
            <line x1="0" y1="150" x2="560" y2="150" />
            <line x1="0" y1="225" x2="560" y2="225" />
            <line x1="140" y1="0" x2="140" y2="300" />
            <line x1="280" y1="0" x2="280" y2="300" />
            <line x1="420" y1="0" x2="420" y2="300" />
          </g>

          {/* Risk curve */}
          <path
            d="M 28 210 C 80 205, 110 110, 168 118 C 225 126, 250 182, 310 165 C 365 150, 400 72, 468 84 L 530 92"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Stage Boxes */}
          <g>
            <rect
              x="24"
              y="44"
              width="142"
              height="92"
              fill="#171717"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <text x="36" y="68" fill="#777777" fontSize="9" fontFamily="monospace">
              01 // PREDICTIVE
            </text>
            <text x="36" y="92" fill="#FFFFFF" fontSize="12" fontFamily="sans-serif" fontWeight="700">
              XGBoost / LightGBM
            </text>
            <text x="36" y="114" fill="#E5E5E5" fontSize="9" fontFamily="monospace">
              DISRUPTION RISK
            </text>
          </g>

          <g>
            <rect
              x="208"
              y="44"
              width="144"
              height="92"
              fill="#171717"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <text x="220" y="68" fill="#777777" fontSize="9" fontFamily="monospace">
              02 // OPTIMISATION
            </text>
            <text x="220" y="92" fill="#FFFFFF" fontSize="12" fontFamily="sans-serif" fontWeight="700">
              SciPy + PuLP
            </text>
            <text x="220" y="114" fill="#E5E5E5" fontSize="9" fontFamily="monospace">
              CONSTRAINTS SOLVER
            </text>
          </g>

          <g>
            <rect
              x="394"
              y="44"
              width="142"
              height="92"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <text x="406" y="68" fill="#777777" fontSize="9" fontFamily="monospace">
              03 // API + STORE
            </text>
            <text x="406" y="92" fill="#080808" fontSize="12" fontFamily="sans-serif" fontWeight="700">
              FastAPI → Snowflake
            </text>
            <text x="406" y="114" fill="#171717" fontSize="9" fontFamily="monospace">
              WRITE-BACK LOOP
            </text>
          </g>

          {/* Forward arrows */}
          <line x1="166" y1="90" x2="208" y2="90" stroke="#FFFFFF" strokeWidth="1.4" />
          <polygon points="208,90 200,86 200,94" fill="#FFFFFF" />
          <line x1="352" y1="90" x2="394" y2="90" stroke="#FFFFFF" strokeWidth="1.4" />
          <polygon points="394,90 386,86 386,94" fill="#FFFFFF" />

          {/* Feedback loop return path */}
          <path
            d="M 465 136 L 465 244 L 95 244 L 95 136"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <polygon points="95,136 91,144 99,144" fill="#FFFFFF" />
          <rect x="194" y="229" width="172" height="28" fill="#080808" stroke="rgba(255,255,255,0.4)" />
          <text
            x="280"
            y="247"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            OUTCOME FEEDBACK CAPTURE
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "shopping") {
    return (
      <div
        className={`relative overflow-hidden border border-white/15 bg-[#121212] p-5 sm:p-6 ${className}`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
          <span>ANALYTICAL SCHEMATIC // 3,900+ RECORDS PIPELINE</span>
          <span>FIG. 02</span>
        </div>
        <svg
          role="img"
          aria-label="Conceptual analytics diagram for Customer Shopping Behavior Analysis"
          viewBox="0 0 560 300"
          className="h-auto max-h-[260px] xl:max-h-[300px] w-full"
        >
          {/* Relational table block */}
          <rect x="24" y="34" width="178" height="232" fill="#171717" stroke="rgba(255,255,255,0.35)" />
          <rect x="24" y="34" width="178" height="32" fill="#FFFFFF" />
          <text x="36" y="54" fill="#080808" fontSize="10" fontFamily="monospace" fontWeight="700">
            POSTGRESQL // SCHEMA
          </text>
          {[
            "PK customer_id",
            "FK product_category",
            "   purchase_amount",
            "   frequency_index",
            "   segment_cohort",
            "   seasonal_flag",
          ].map((col, idx) => (
            <g key={col}>
              <line
                x1="24"
                y1={96 + idx * 28}
                x2="202"
                y2={96 + idx * 28}
                stroke="rgba(255,255,255,0.1)"
              />
              <text
                x="36"
                y={88 + idx * 28}
                fill={idx < 2 ? "#FFFFFF" : "#A3A3A3"}
                fontSize="10"
                fontFamily="monospace"
              >
                {col}
              </text>
            </g>
          ))}

          {/* Bar distribution graphic */}
          <rect x="234" y="34" width="302" height="148" fill="#171717" stroke="rgba(255,255,255,0.25)" />
          <text x="250" y="56" fill="#777777" fontSize="9" fontFamily="monospace">
            PANDAS + SQL // COHORT DISTRIBUTION CONCEPT
          </text>
          {[42, 74, 58, 92, 66, 84, 48, 79].map((h, i) => (
            <rect
              key={i}
              x={256 + i * 32}
              y={162 - h}
              width="20"
              height={h}
              fill={i === 3 || i === 5 ? "#FFFFFF" : "rgba(255,255,255,0.28)"}
            />
          ))}
          <line x1="250" y1="162" x2="516" y2="162" stroke="rgba(255,255,255,0.4)" />

          {/* Bottom BI Blocks */}
          {[
            { x: 234, title: "KPI CARDS", sub: "REVENUE" },
            { x: 338, title: "SEGMENTS", sub: "BEHAVIOUR" },
            { x: 442, title: "POWER BI", sub: "PRODUCTS" },
          ].map((block) => (
            <g key={block.title}>
              <rect
                x={block.x}
                y="200"
                width="94"
                height="66"
                fill="#080808"
                stroke="rgba(255,255,255,0.35)"
              />
              <text x={block.x + 12} y="226" fill="#777777" fontSize="8.5" fontFamily="monospace">
                {block.sub}
              </text>
              <text x={block.x + 12} y="248" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="700">
                {block.title}
              </text>
            </g>
          ))}

          {/* Connector */}
          <line x1="202" y1="108" x2="234" y2="108" stroke="#FFFFFF" strokeDasharray="3 3" />
          <line x1="202" y1="233" x2="234" y2="233" stroke="#FFFFFF" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  if (variant === "smartgrid") {
    return (
      <div
        className={`relative overflow-hidden border border-white/15 bg-[#121212] p-5 sm:p-6 ${className}`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
          <span>CONCEPTUAL TOPOLOGY // DIGITAL TWIN &amp; LOAD FORECASTING</span>
          <span>FIG. 03</span>
        </div>
        <svg
          role="img"
          aria-label="Conceptual network topology for Smart Grid Digital Twin and Load Forecasting"
          viewBox="0 0 560 300"
          className="h-auto max-h-[260px] xl:max-h-[300px] w-full"
        >
          {/* Twin Grid Ring */}
          <circle
            cx="155"
            cy="150"
            r="98"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeDasharray="4 5"
          />
          <circle cx="155" cy="150" r="56" fill="none" stroke="rgba(255,255,255,0.28)" />
          <g stroke="rgba(255,255,255,0.4)" strokeWidth="1.2">
            <line x1="155" y1="52" x2="155" y2="150" />
            <line x1="242" y1="104" x2="155" y2="150" />
            <line x1="242" y1="196" x2="155" y2="150" />
            <line x1="68" y1="196" x2="155" y2="150" />
            <line x1="68" y1="104" x2="155" y2="150" />
          </g>
          {[
            [155, 52],
            [242, 104],
            [242, 196],
            [68, 196],
            [68, 104],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="7"
              fill={idx === 2 ? "#FFFFFF" : "#171717"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
          <circle cx="155" cy="150" r="14" fill="#FFFFFF" />
          <text
            x="155"
            y="272"
            textAnchor="middle"
            fill="#A3A3A3"
            fontSize="9"
            fontFamily="monospace"
          >
            GRID NODES ↔ DIGITAL TWIN
          </text>

          {/* Forecast waveform */}
          <rect x="292" y="34" width="244" height="156" fill="#171717" stroke="rgba(255,255,255,0.25)" />
          <text x="306" y="56" fill="#777777" fontSize="9" fontFamily="monospace">
            LOAD FORECASTING ENVELOPE
          </text>
          <path
            d="M 308 148 Q 345 92, 384 128 T 456 96 T 520 112"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M 308 164 Q 345 108, 384 144 T 456 112 T 520 128"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeDasharray="3 4"
          />

          {/* Fault detection indicator */}
          <rect x="292" y="206" width="244" height="60" fill="#080808" stroke="rgba(255,255,255,0.35)" />
          <text x="306" y="229" fill="#777777" fontSize="9" fontFamily="monospace">
            FAULT DETECTION CONCEPT
          </text>
          <text x="306" y="249" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
            ML ANOMALY ISOLATION · EVO TECH 7.0
          </text>

          <line x1="253" y1="150" x2="292" y2="112" stroke="#FFFFFF" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border border-white/15 bg-[#121212] p-5 sm:p-6 ${className}`}
    >
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
        <span>ARCHITECTURE // INDEPENDENT REPLICA (DUMMY DATA)</span>
        <span>FIG. 04</span>
      </div>
      <svg
        role="img"
        aria-label="Conceptual web architecture diagram for EESL Website Replica"
        viewBox="0 0 560 300"
        className="h-auto max-h-[260px] xl:max-h-[300px] w-full"
      >
        <rect x="28" y="38" width="218" height="224" fill="#171717" stroke="rgba(255,255,255,0.35)" />
        <rect x="28" y="38" width="218" height="28" fill="#FFFFFF" />
        <text x="40" y="56" fill="#080808" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          FRONTEND PORTAL UI
        </text>
        <rect x="44" y="84" width="186" height="32" fill="#080808" stroke="rgba(255,255,255,0.2)" />
        <text x="54" y="104" fill="#E5E5E5" fontSize="9" fontFamily="monospace">
          HERO &amp; PROGRAMME MODULES
        </text>
        <rect x="44" y="128" width="88" height="52" fill="#080808" stroke="rgba(255,255,255,0.2)" />
        <rect x="142" y="128" width="88" height="52" fill="#080808" stroke="rgba(255,255,255,0.2)" />
        <text x="54" y="158" fill="#777777" fontSize="8.5" fontFamily="monospace">
          DUMMY KPI
        </text>
        <text x="152" y="158" fill="#777777" fontSize="8.5" fontFamily="monospace">
          INFO VIEW
        </text>
        <rect x="44" y="194" width="186" height="48" fill="#080808" stroke="rgba(255,255,255,0.45)" strokeDasharray="3 3" />
        <text x="137" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
          UNOFFICIAL REPLICA · DUMMY DATA
        </text>

        <line x1="246" y1="150" x2="314" y2="150" stroke="#FFFFFF" strokeWidth="1.5" />
        <polygon points="314,150 306,146 306,154" fill="#FFFFFF" />

        <rect x="314" y="54" width="218" height="82" fill="#171717" stroke="#FFFFFF" />
        <text x="330" y="82" fill="#777777" fontSize="9" fontFamily="monospace">
          API LAYER
        </text>
        <text x="330" y="106" fill="#FFFFFF" fontSize="13" fontFamily="sans-serif" fontWeight="700">
          FastAPI Backend
        </text>

        <line x1="423" y1="136" x2="423" y2="178" stroke="#FFFFFF" strokeWidth="1.5" />
        <polygon points="423,178 419,170 427,170" fill="#FFFFFF" />

        <rect x="314" y="178" width="218" height="82" fill="#080808" stroke="rgba(255,255,255,0.35)" />
        <text x="330" y="206" fill="#777777" fontSize="9" fontFamily="monospace">
          PERSISTENCE LAYER
        </text>
        <text x="330" y="230" fill="#E5E5E5" fontSize="12" fontFamily="monospace">
          Database Connectivity
        </text>
      </svg>
    </div>
  );
}
