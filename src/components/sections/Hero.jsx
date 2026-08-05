import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-grid pt-40 pb-24">
      {/* Vinheta radial para suavizar o grid no centro */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0B0F14_75%)]" />

      <div className="relative mx-auto grid max-w-5xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 font-mono text-[13px] text-signal"
          >
            $ whoami
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] text-ink text-balance sm:text-5xl"
          >
            Albert Santos
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-lg font-display text-lg font-medium text-muted text-balance"
          >
            Engenharia de Software Fullstack & Infraestrutura de Redes.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted"
          >
            Construo sistemas que unem a lógica do código à solidez da
            infraestrutura por trás dele. De APIs REST a servidores Linux,
            transformo problemas reais em soluções que funcionam de ponta a
            ponta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="#projetos" icon={ArrowRight}>
              Ver projetos
            </Button>
            <Button href="/resume-albert-santos.pdf" variant="secondary" icon={FileDown}>
              Baixar currículo
            </Button>
          </motion.div>
        </div>

        <NetworkTrace />
      </div>
    </section>
  );
}

/**
 * Elemento assinatura: um "traceroute" estilizado — pacote saltando de nó em
 * nó até chegar em "AS" (Albert Santos). Referência direta e literal à base
 * em Redes, sem ser um ícone genérico de código.
 */
function NetworkTrace() {
  const hops = [
    { x: 40, y: 210, label: "you" },
    { x: 150, y: 90, label: "gtw" },
    { x: 260, y: 160, label: "cin" },
    { x: 340, y: 50, label: "as" },
  ];

  const pathD = hops.map((h, i) => `${i === 0 ? "M" : "L"} ${h.x} ${h.y}`).join(" ");

  return (
    <div className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
      <svg viewBox="0 0 380 260" className="h-full w-full overflow-visible">
        <path
          d={pathD}
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          strokeLinecap="round"
          className="animate-[dash_2.4s_ease-out_forwards]"
          style={{ strokeDashoffset: 0 }}
          opacity="0.55"
        />

        {hops.map((h, i) => (
          <g key={h.label}>
            <circle
              cx={h.x}
              cy={h.y}
              r={i === hops.length - 1 ? 7 : 4.5}
              fill={i === hops.length - 1 ? "#FF6B4A" : "#0B0F14"}
              stroke={i === hops.length - 1 ? "#FF6B4A" : "#2DD4BF"}
              strokeWidth="1.5"
            />
            <text
              x={h.x}
              y={h.y - 14}
              textAnchor="middle"
              className="font-mono"
              fill="#8E9BA8"
              fontSize="10"
            >
              {h.label}
            </text>
          </g>
        ))}
      </svg>

      <p className="absolute -bottom-2 left-1/2 -translate-x-1/2 font-mono text-[11px] text-muted">
        4 hops · trace completo
      </p>
    </div>
  );
}