import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import ParticleField from "../canvas/ParticleField";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg pt-40 pb-28">
      <ParticleField density={65} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#0B0F14_70%)]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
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
          className="font-display text-4xl font-semibold leading-[1.1] text-ink text-balance sm:text-6xl"
        >
          Albert Santos
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-4 max-w-lg font-display text-lg font-medium text-muted text-balance"
        >
          Engenharia de Software Fullstack & Infraestrutura de Redes.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-muted"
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
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href="#projetos" icon={ArrowRight}>
            Ver projetos
          </Button>
          <Button href="/resume-albert-santos.pdf" variant="secondary" icon={FileDown}>
            Baixar currículo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}