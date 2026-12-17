import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Headphones,
  Images,
  Pause,
  Play,
  Shirt,
  Sparkles,
  Store,
  Wallet,
  Watch,
  X,
} from "lucide-react";

import logoBranca from "@/assets/dropfacil-logo-branca.png.asset.json";
import logoColorida from "@/assets/dropfacil-logo-colorida.png.asset.json";
import simboloAviao from "@/assets/dropfacil-simbolo-aviao.png.asset.json";
import vslVideo from "@/assets/dropfacil-apresentacao.mp4.asset.json";
import logoAmazon from "@/assets/canal-amazon.png.asset.json";
import logoMagalu from "@/assets/canal-magalu.png.asset.json";
import logoMercadoLivre from "@/assets/canal-mercado-livre.png.asset.json";
import logoNuvemshop from "@/assets/canal-nuvemshop.png.asset.json";
import logoShopee from "@/assets/canal-shopee.png.asset.json";
import logoShopify from "@/assets/canal-shopify.png.asset.json";
import logoTikTok from "@/assets/canal-tiktok-shop.png.asset.json";
import logoWoo from "@/assets/canal-woocommerce.png.asset.json";

/**
 * Drop Fácil Brasil — página de vendas (LP/VSL) no padrão do manual da marca.
 * Substitua os endereços abaixo pelos URLs oficiais antes da publicação de vendas.
 */
const CHECKOUT: Record<"mensal" | "anual" | "trimestral", string> = {
  mensal: "",
  anual: "",
  trimestral: "",
};
const WHATSAPP = "";
const VSL_URL = vslVideo.url;

const CHANNELS = [
  { name: "Mercado Livre", logo: logoMercadoLivre.url, w: 440, h: 303, auto: true },
  { name: "Shopee", logo: logoShopee.url, w: 393, h: 440, auto: true },
  { name: "Shopify", logo: logoShopify.url, w: 387, h: 440, auto: false },
  { name: "Nuvemshop", logo: logoNuvemshop.url, w: 440, h: 73, auto: false },
  { name: "WooCommerce", logo: logoWoo.url, w: 440, h: 89, auto: false },
  { name: "Amazon", logo: logoAmazon.url, w: 440, h: 401, auto: false },
  { name: "Magalu", logo: logoMagalu.url, w: 440, h: 373, auto: false },
  { name: "TikTok Shop", logo: logoTikTok.url, w: 390, h: 440, auto: false },
];

/** Atraso de entrada em sequência, igual em todos os blocos. */
const delay = (index: number, step = 90) => ({ "--d": `${index * step}ms` }) as CSSProperties;

const formatNumber = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Entrada ao rolar (fade + subida) e destaque do card no meio da tela para quem não tem hover. */
function ScrollEffects() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            reveal.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const focus = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-focus", entry.isIntersecting)),
      { rootMargin: "-38% 0px -38% 0px" },
    );
    document.querySelectorAll("[data-focus]").forEach((el) => focus.observe(el));

    return () => {
      reveal.disconnect();
      focus.disconnect();
    };
  }, []);
  return null;
}

/** Contagem animada quando o número entra na tela. */
function CountUp({ to, duration = 1500, reserve = false }: { to: number; duration?: number; reserve?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className="count" {...(reserve ? { style: { minWidth: `${String(to).length + (formatNumber(to).length - String(to).length) * 0.45}ch` } } : {})}>
      {formatNumber(value)}
    </span>
  );
}

/** Fio condutor da marca: o avião da logo voa por uma linha pontilhada. */
function FlightPath({
  path,
  end,
  className,
  loop = false,
  duration = "7s",
}: {
  path: string;
  end: [number, number];
  className: string;
  loop?: boolean;
  duration?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const [mode, setMode] = useState<"waiting" | "flying" | "still">("waiting");
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (prefersReducedMotion()) {
      setMode("still");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setMode("flying");
        motionRef.current?.beginElement();
      },
      { threshold: 0.5 },
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  return (
    <svg ref={svgRef} className={`flight ${className}`} viewBox="0 0 1200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" />
      <image
        href={simboloAviao.url}
        width="104"
        height="37"
        x="-52"
        y="-22"
        opacity={mode === "waiting" ? 0 : 1}
        {...(mode === "still" ? { transform: `translate(${end[0]} ${end[1]})` } : {})}
      >
        {mode !== "still" && (
          <animateMotion
            ref={motionRef}
            begin="indefinite"
            dur={duration}
            path={path}
            rotate="auto"
            calcMode="spline"
            keyTimes="0;1"
            keySplines="0.45 0 0.2 1"
            {...(loop ? { repeatCount: "indefinite" } : { fill: "freeze" })}
          />
        )}
      </image>
    </svg>
  );
}

function Watermark({ className = "" }: { className?: string }) {
  return <img className={`watermark ${className}`} src={simboloAviao.url} alt="" width={561} height={198} loading="lazy" aria-hidden="true" />;
}

function ButtonPlan({ label = "Escolher meu plano", glow = false }: { label?: string; glow?: boolean }) {
  return (
    <a className={`button-main ${glow ? "button-main--glow" : ""}`} href="#planos">
      {label}
      <ArrowRight size={20} strokeWidth={2.6} />
    </a>
  );
}

function VslPlayer({ onStart }: { onStart: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(true);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { threshold: 0 });
    if (areaRef.current) observer.observe(areaRef.current);
    return () => observer.disconnect();
  }, []);
  // O vídeo só acompanha a rolagem enquanto está tocando de verdade e o espaço dele saiu inteiro da tela.
  const floating = playing && !inView && !error;
  const play = async () => {
    try {
      await videoRef.current?.play();
      setError(false);
    } catch {
      setPlaying(false);
      setError(true);
    }
  };
  return (
    <div className="vsl-area enter" style={delay(3, 120)} ref={areaRef}>
      <div className={`vsl-frame ${floating ? "is-floating" : ""}`}>
        <video
          ref={videoRef}
          className="vsl-video"
          preload="none"
          playsInline
          controls={playing}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
            setEnded(false);
            onStart();
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setEnded(true);
            setPlaying(false);
          }}
          onError={() => {
            setPlaying(false);
            setError(true);
          }}
          src={VSL_URL}
        >
          Seu navegador não suporta vídeo HTML5.
        </video>
        {floating && (
          <button type="button" className="vsl-mini-close" aria-label="Pausar e fechar o vídeo flutuante" onClick={() => videoRef.current?.pause()}>
            <X size={16} strokeWidth={2.6} />
          </button>
        )}
        {!playing && !ended && (
          <button
            type="button"
            className={`vsl-play-overlay ${started ? "" : "vsl-play-overlay--cover"}`}
            onClick={play}
            aria-label="Reproduzir vídeo de apresentação"
          >
            {!started && (
              <>
                <img className="vsl-cover-plane" src={simboloAviao.url} alt="" width={561} height={198} />
                <img className="vsl-cover-logo" src={logoColorida.url} alt="" width={640} height={542} />
              </>
            )}
            <span className="vsl-play-ring">
              <Play size={34} fill="currentColor" />
            </span>
            <span>ASSISTA À APRESENTAÇÃO</span>
          </button>
        )}
        {ended && (
          <div className="vsl-finish">
            <CheckCircle2 size={34} />
            <strong>Pronto para começar?</strong>
            <a href="#planos">
              Conhecer os planos <ArrowRight size={18} />
            </a>
            <button
              type="button"
              onClick={() => {
                if (videoRef.current) videoRef.current.currentTime = 0;
                void play();
              }}
            >
              Assistir novamente
            </button>
          </div>
        )}
        {error && (
          <div className="vsl-error" role="status">
            Não foi possível carregar o vídeo agora. Tente novamente em instantes.
          </div>
        )}
      </div>
    </div>
  );
}

const features = [
  { icon: Wallet, title: "Sem dinheiro parado", copy: "Você só paga o produto depois que ele vende.", detail: "Mais liberdade para começar sem comprar mercadorias antecipadamente." },
  { icon: Images, title: "Pronto para anunciar", copy: "Mais de 1.000 unidades a pronta entrega, com fotos, vídeos e descrições.", detail: "Um catálogo completo para colocar seus anúncios no ar." },
  { icon: Store, title: "Venda onde já vende", copy: "Integração automática e cadastro manual para outros canais.", detail: "Mercado Livre e Shopee com integração automática; outros canais via cadastro manual." },
];

function FeatureCard({ item, index }: { item: (typeof features)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;
  return (
    <button type="button" onClick={() => setOpen(!open)} className={`feature-card ${open ? "feature-card--open" : ""}`} style={delay(index)} aria-expanded={open} data-reveal data-focus>
      <div className="feature-card__top">
        <span className="feature-icon">
          <Icon size={27} strokeWidth={1.8} />
        </span>
        <span className="feature-number">0{index + 1}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{open ? item.detail : item.copy}</p>
      <span className="feature-bottom">
        {open ? "Ver menos" : "Saiba mais"}
        <ArrowRight size={16} />
      </span>
    </button>
  );
}

/** Passo a passo ilustrado (sem dados reais): do estoque compartilhado até a venda. */
function Showcase() {
  const stock = [
    { Icon: Headphones, name: "Fone de ouvido" },
    { Icon: Watch, name: "Relógio" },
    { Icon: Shirt, name: "Camiseta" },
  ];
  const [picked, setPicked] = useState(1);
  const [published, setPublished] = useState(false);
  const [sold, setSold] = useState(false);
  const product = stock[picked] ?? stock[1]!;
  const ProductIcon = product.Icon;
  const reset = () => { setPublished(false); setSold(false); };
  return (
    <div className="showcase" data-reveal>
      <Watermark />
      <div className="showcase-head">
        <span className="kicker">Estoque compartilhado</span>
        <h3>Do nosso estoque para o seu anúncio.</h3>
        <p>Experimente: escolha um produto, crie seu anúncio e simule uma venda.</p>
        <span className="flow-demo-note">Uma demonstração rápida, sem compra ou publicação real.</span>
      </div>
      <ol className="flow">
        <li className={`flow-step ${!published ? "is-active" : "is-complete"}`}>
          <div className="flow-art">
            <span className="flow-art__label">Nosso estoque</span>
            <div className="flow-stock">
              {stock.map(({ Icon, name }, i) => (
                <button type="button" aria-label={`Escolher ${name}`} aria-pressed={picked === i}
                  onClick={() => { setPicked(i); reset(); }}
                  className={`flow-tile ${picked === i ? "is-picked" : ""}`} key={name}>
                  <Icon size={30} strokeWidth={1.6} />
                  {picked === i && <b><Check size={12} strokeWidth={3.5} /></b>}
                </button>
              ))}
            </div>
            <span className="flow-pill"><Check size={13} strokeWidth={3} />{product.name}</span>
          </div>
          <div className="flow-title"><span className="flow-num">1</span><h4>Você escolhe</h4></div>
          <p>Mais de 1.000 unidades a pronta entrega no nosso estoque.</p>
          <span className="flow-hint">Toque em um produto para começar.</span>
          <span className="flow-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={2.8} /></span>
        </li>
        <li className={`flow-step ${published ? "is-complete" : ""}`}>
          <div className="flow-art">
            <span className="flow-art__label">Seu anúncio</span>
            <div className="flow-ad">
              <span className="flow-ad__photo" key={picked}><ProductIcon size={40} strokeWidth={1.4} /></span>
              <span className="flow-ad__body"><strong>{product.name}</strong><i /><em>{published ? "Anúncio pronto" : "Seu próximo anúncio"}</em></span>
            </div>
            <div className="flow-chips">
              <span><Check size={12} strokeWidth={3.5} />Fotos</span>
              <span><Check size={12} strokeWidth={3.5} />Vídeos</span>
              <span><Check size={12} strokeWidth={3.5} />Descrição</span>
            </div>
          </div>
          <div className="flow-title"><span className="flow-num">2</span><h4>Você anuncia</h4></div>
          <p>Fotos, vídeos e descrições já vêm prontos para publicar.</p>
          <button type="button" className="flow-action" onClick={() => { setPublished(true); setSold(false); }} disabled={published}>
            {published ? <Check size={16} /> : <ArrowRight size={16} />}{published ? "Anúncio criado" : "Criar anúncio de exemplo"}
          </button>
          <span className="flow-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={2.8} /></span>
        </li>
        <li className={`flow-step ${published && !sold ? "is-active" : ""} ${sold ? "is-complete" : ""}`}>
          <div className="flow-art" aria-live="polite">
            <span className="flow-art__label">Sua venda</span>
            <div className={`flow-toast ${sold ? "is-sold" : ""}`} key={String(sold)}><b>{sold ? <Check size={15} strokeWidth={3.2} /> : <Store size={15} />}</b>{sold ? "Venda simulada!" : "Venda primeiro. Pague depois."}</div>
            <div className="flow-row"><Wallet size={18} strokeWidth={1.9} />{sold ? "Agora sim, você paga o produto" : "Sem comprar estoque antes"}</div>
            <div className="flow-row"><Clock size={18} strokeWidth={1.9} />{sold ? "Despacho em até 24h úteis" : "A Drop Fácil cuida do despacho"}</div>
          </div>
          <div className="flow-title"><span className="flow-num">3</span><h4>Vendeu? Só então paga</h4></div>
          <p>A gente embala e despacha. Você fica livre para vender mais.</p>
          <button type="button" className="flow-action" disabled={!published} onClick={() => sold ? reset() : setSold(true)}>
            {sold ? "Experimentar de novo" : "Simular venda"}<ArrowRight size={16} />
          </button>
          {!published && <span className="flow-hint">Crie o anúncio de exemplo primeiro.</span>}
        </li>
      </ol>
      <div className="flow-split">
        <div className="flow-side flow-side--us">
          <small>A Drop Fácil Brasil cuida de</small>
          <div><span>Estoque</span><span>Embalagem</span><span>Despacho</span></div>
        </div>
        <div className="flow-side">
          <small>Você cuida de</small>
          <div><span>Anunciar</span><span>Vender</span></div>
        </div>
      </div>
    </div>
  );
}

function Marketplaces() {
  const [stopped, setStopped] = useState(true);
  useEffect(() => { setStopped(prefersReducedMotion()); }, []);
  return (
    <>
      <div className="major-grid">
        {CHANNELS.filter((c) => c.auto).map((c, i) => (
          <div className="major-logo" key={c.name} style={delay(i)} data-reveal data-focus>
            <img src={c.logo} alt="" width={c.w} height={c.h} loading="lazy" />
            <strong>{c.name}</strong>
            <span className="badge"><Check size={14} strokeWidth={3} />Integração automática</span>
          </div>
        ))}
      </div>
      <div className="minor" data-reveal>
        <div className="minor-head">
          <span className="minor-title">Todos os canais para você vender</span>
          <button type="button" className="marquee-toggle" onClick={() => setStopped((value) => !value)}>
            {stopped ? <Play size={15} /> : <Pause size={15} />}
            {stopped ? "Continuar" : "Pausar"}
          </button>
        </div>
        <div
          className={`marquee ${stopped ? "is-paused" : ""}`}
          role="group"
          aria-label="Canais de venda"
        >
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                {CHANNELS.map((c) => (
                  <div className={`market-chip ${c.auto ? "is-auto" : ""}`} key={c.name}>
                    <img src={c.logo} alt="" width={c.w} height={c.h} loading="lazy" />
                    <strong>{c.name}</strong>
                    <small>{c.auto ? "Integração automática" : "Cadastro manual"}</small>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const comparison = {
  antigo: {
    label: "Do jeito antigo",
    items: [
      "Compra o estoque antes de vender a primeira unidade",
      "Dinheiro parado em produto que ainda não vendeu",
      "Fotos, vídeos e descrições por sua conta",
      "Embalagem e envio de cada pedido com você",
    ],
    tag: "Antes",
    title: "Você investe primeiro e só depois descobre se vende.",
    text: "Estoque comprado é dinheiro que fica parado.",
  },
  drop: {
    label: "Com a Drop Fácil Brasil",
    items: [
      "Só paga cada produto depois de vender",
      "Mais de 1.000 unidades a pronta entrega",
      "Fotos, vídeos e descrições prontas para anunciar",
      "Embalagem por nossa conta e despacho em até 24h úteis",
    ],
    tag: "Do jeito fácil",
    title: "O estoque é nosso. As vendas são suas.",
    text: "Você anuncia, vende e só então paga o produto.",
  },
} as const;

type Side = keyof typeof comparison;

function Compare() {
  const [side, setSide] = useState<Side>("drop");
  const current = comparison[side];
  return (
    <div data-reveal>
      <div className="compare-switch" role="tablist" aria-label="Comparar formas de vender" data-side={side}>
        <span className="compare-thumb" aria-hidden="true" />
        {(Object.keys(comparison) as Side[]).map((key) => (
          <button key={key} type="button" role="tab" id={`tab-${key}`} aria-selected={side === key} aria-controls="compare-panel" onClick={() => setSide(key)}>
            {comparison[key].label}
          </button>
        ))}
      </div>
      <div className="compare-panel" id="compare-panel" role="tabpanel" aria-labelledby={`tab-${side}`} data-side={side} key={side}>
        <ul className="compare-list">
          {current.items.map((item, i) => (
            <li key={item} style={delay(i, 70)} data-focus>
              <span className="compare-mark">{side === "drop" ? <Check size={18} strokeWidth={3} /> : <X size={18} strokeWidth={2.4} />}</span>
              {item}
            </li>
          ))}
        </ul>
        <div className="compare-summary">
          {side === "drop" && <Watermark />}
          <small>{current.tag}</small>
          <strong>{current.title}</strong>
          <p>{current.text}</p>
          {side === "drop" && <ButtonPlan />}
        </div>
      </div>
    </div>
  );
}

const plans = [
  { id: "mensal" as const, name: "MENSAL", price: "49,90", interval: "por mês", desc: "Para começar com baixo compromisso.", cta: "Quero o mensal" },
  { id: "anual" as const, name: "ANUAL", price: "217,00", interval: "por ano", desc: "Para manter sua operação ativa o ano todo, com o menor valor por mês.", cta: "Quero o anual", featured: true },
  { id: "trimestral" as const, name: "TRIMESTRAL", price: "139,90", interval: "a cada 3 meses", desc: "Para testar, ajustar e ganhar ritmo.", cta: "Quero o trimestral" },
];

function PlanCard({ plan, index }: { plan: (typeof plans)[number]; index: number }) {
  const checkout = CHECKOUT[plan.id];
  return (
    <article className={`plan-card ${plan.featured ? "plan-card--featured" : ""}`} style={delay(index, 110)} data-reveal data-focus>
      {plan.featured && (
        <div className="plan-ribbon">
          <Sparkles size={14} /> MELHOR CUSTO-BENEFÍCIO
        </div>
      )}
      <div className="plan-name">{plan.name}</div>
      <div className="plan-price">
        <small>R$</small>
        {plan.price}
      </div>
      <span className="plan-interval">{plan.interval}</span>
      {plan.featured && (
        <span className="monthly-stamp">
          SOMENTE R$ <CountUp to={18} duration={1200} />/MÊS
        </span>
      )}
      <p>{plan.desc}</p>
      <a
        href={checkout || "#contato"}
        className={`button-main plan-cta ${plan.featured ? "button-main--glow" : ""}`}
        aria-label={`${plan.cta}${!checkout ? ": checkout a configurar" : ""}`}
        onClick={(e) => {
          if (!checkout) {
            e.preventDefault();
            document.getElementById("checkout-notice")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }}
      >
        {plan.cta}
        <ArrowRight size={18} strokeWidth={2.6} />
      </a>
    </article>
  );
}

const inclusions = [
  "Você só compra depois da venda",
  "+1.000 unidades em estoque, a pronta entrega",
  "Integração automática com 2 lojas",
  "Pedidos de +10 marketplaces",
  "Despacho em até 24h úteis",
  "Embalagem por nossa conta",
  "Suporte em horário comercial",
];

function App() {
  const [videoStarted, setVideoStarted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [plansInView, setPlansInView] = useState(false);
  const plansRef = useRef<HTMLElement>(null);

  // Barra fixa do celular: aparece depois do play ou da primeira rolagem e some quando os planos estão na tela.
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const observer = new IntersectionObserver(([entry]) => setPlansInView(!!entry?.isIntersecting), { rootMargin: "0px 0px -25% 0px" });
    if (plansRef.current) observer.observe(plansRef.current);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const stickyOn = (videoStarted || scrolled) && !plansInView;

  return (
    <main id="inicio" className="landing">
      <ScrollEffects />

      <section className="section section--green hero" aria-labelledby="hero-title">
        <Watermark className="watermark--hero" />
        <header className="site-header container">
          <a className="brand" href="#inicio" aria-label="Drop Fácil Brasil, voltar ao início">
            <img src={logoColorida.url} alt="Drop Fácil Brasil" width={640} height={542} fetchPriority="high" />
          </a>
          <a className="header-action" href="#planos">
            Conhecer planos <ArrowRight size={16} />
          </a>
        </header>
        <div className="container hero-inner">
          <p className="eyebrow enter">
            <span className="eyebrow-line" /> Venda sem estoque. Do jeito fácil. <span className="eyebrow-line" />
          </p>
          <h1 id="hero-title" className="enter" style={delay(1, 120)}>
            Assista e veja como vender online <span className="hl">sem investir em estoque.</span>
          </h1>
          <p className="hero-sub enter" style={delay(2, 120)}>
            Anuncie produtos com mais de 1.000 unidades a pronta entrega e só pague depois de vender.
          </p>
          <div className="vsl-wrap">
            <FlightPath className="flight--hero" path="M-40 86 C 180 10, 420 4, 600 38 S 1010 96, 1240 22" end={[1120, 46]} duration="16s" loop />
            <VslPlayer onStart={() => setVideoStarted(true)} />
          </div>
          <div className="hero-conversion enter" style={delay(4, 120)}>
            <ButtonPlan glow />
            <p>Para quem está começando e para quem já vende online.</p>
          </div>
          <div className="hero-proof" data-reveal>
            <span><Check size={18} strokeWidth={3} /><span>+<CountUp to={1000} reserve /> unidades a pronta entrega</span></span>
            <span><Check size={18} strokeWidth={3} /><span>Venda em mais de <CountUp to={10} duration={900} reserve /> marketplaces</span></span>
            <span><Check size={18} strokeWidth={3} />Pague só depois de vender</span>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">01 / Como funciona</span>
            <h2 id="benefits-title">
              O estoque é nosso.
              <br />
              <span className="hl">As vendas são suas.</span>
            </h2>
            <p>Você cuida das vendas. A Drop Fácil cuida do estoque e da logística para sua operação continuar crescendo.</p>
          </div>
          <div className="feature-grid">
            {features.map((item, i) => (
              <FeatureCard item={item} index={i} key={item.title} />
            ))}
          </div>
          <Showcase />
          <div className="center-cta" data-reveal>
            <ButtonPlan />
          </div>
        </div>
      </section>

      <section className="section section--green" aria-labelledby="channels-title">
        <Watermark className="watermark--left" />
        <div className="container">
          <FlightPath className="flight--section" path="M-20 30 C 220 96, 420 0, 640 46 S 1020 92, 1220 34" end={[1100, 62]} duration="6s" />
          <div className="section-head" data-reveal>
            <span className="kicker">02 / Onde você vende</span>
            <h2 id="channels-title">
              Venda nos principais <span className="hl">marketplaces.</span>
            </h2>
            <p>Mercado Livre e Shopee com integração automática. Os demais canais entram por cadastro manual.</p>
          </div>
          <Marketplaces />
          <div className="stats">
            <div className="stat" data-reveal style={delay(0)}>
              <strong>+<CountUp to={10} duration={1000} /></strong>
              <span>marketplaces para receber pedidos</span>
            </div>
            <div className="stat" data-reveal style={delay(1)}>
              <strong><CountUp to={2} duration={700} /></strong>
              <span>lojas com integração automática</span>
            </div>
            <div className="stat" data-reveal style={delay(2)}>
              <strong><CountUp to={24} duration={1200} />h</strong>
              <span>úteis para o despacho do pedido</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">03 / Compare</span>
            <h2 id="compare-title">
              Vender online ficou <span className="hl">mais fácil.</span>
            </h2>
            <p>Deslize o seletor e veja o que muda quando o estoque não é mais um problema seu.</p>
          </div>
          <Compare />
        </div>
      </section>

      <section id="planos" ref={plansRef} className="section section--green pricing-section" aria-labelledby="pricing-title">
        <Watermark className="watermark--right" />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">04 / Escolha o seu plano</span>
            <h2 id="pricing-title">
              Escolha seu plano e comece a vender <span className="hl">sem estoque.</span>
            </h2>
            <p>Todos os planos têm o mesmo acesso. No anual, você paga somente R$ 18 por mês.</p>
          </div>
          <FlightPath className="flight--landing" path="M-20 18 C 200 96, 400 -6, 600 62" end={[600, 62]} duration="4.5s" />
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
          <div className="plan-inclusions" data-reveal>
            <span className="plan-inclusions__label">
              <CheckCircle2 size={19} /> EM TODOS OS PLANOS
            </span>
            <div className="inclusions-grid">
              {inclusions.map((item) => (
                <span key={item}>
                  <Check size={18} strokeWidth={3} />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div id="contato" className="contact-line" data-reveal>
            Ficou com dúvida?{" "}
            {WHATSAPP ? (
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Fale com a nossa equipe no WhatsApp <ArrowRight size={16} />
              </a>
            ) : (
              <span>Fale com a nossa equipe no WhatsApp.</span>
            )}
          </div>
          {!Object.values(CHECKOUT).every(Boolean) && (
            <p id="checkout-notice" className="checkout-notice" role="status">
              Os links de checkout ainda precisam ser configurados para habilitar as contratações.
            </p>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-content">
          <a className="brand" href="#inicio" aria-label="Drop Fácil Brasil, voltar ao início">
            <img src={logoBranca.url} alt="Drop Fácil Brasil" width={640} height={542} loading="lazy" />
          </a>
          <p>© 2026 Drop Fácil Brasil. Todos os direitos reservados. Somos marca registrada.</p>
          <a href="#inicio" className="back-top">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>

      <div className={`sticky-cta ${stickyOn ? "is-on" : ""}`} aria-hidden={!stickyOn}>
        <a className="button-main" href="#planos" tabIndex={stickyOn ? 0 : -1}>
          Escolher meu plano
          <ArrowRight size={20} strokeWidth={2.6} />
        </a>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Drop Fácil Brasil | Venda sem estoque. Do jeito fácil." },
      { name: "description", content: "Assista à apresentação da Drop Fácil Brasil e descubra como vender online sem investir em estoque. Mais de 1.000 unidades a pronta entrega." },
      { property: "og:title", content: "Drop Fácil Brasil — venda sem estoque" },
      { property: "og:description", content: "Venda online sem investir em estoque. Veja como funciona e escolha seu plano." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});
