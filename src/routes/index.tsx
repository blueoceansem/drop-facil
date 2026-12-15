import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle2, Headphones, Package, Play, ShoppingBag, Sparkles, Truck, Wallet, X } from "lucide-react";

/**
 * Drop Fácil Brasil — página de vendas fiel ao briefing da LP/VSL.
 * Substitua os endereços abaixo pelos URLs oficiais antes da publicação de vendas.
 */
const CHECKOUT: Record<"mensal" | "anual" | "trimestral", string> = {
  mensal: "",
  anual: "",
  trimestral: "",
};
const WHATSAPP = "";
// Hospede o arquivo DropFacil_VSL_16x9.mp4 no Lovable/public/vsl ou em CDN externa.
const VSL_URL = "/vsl/dropfacil-vsl.mp4";

const logos = [
  { name: "MERCADO LIVRE", major: true, label: "Integração automática" },
  { name: "shopee", major: true, label: "Integração automática" },
  { name: "shopify", major: false, label: "Cadastro manual" },
  { name: "nuvemshop", major: false, label: "Cadastro manual" },
  { name: "WooCommerce", major: false, label: "Cadastro manual" },
  { name: "amazon", major: false, label: "Cadastro manual" },
  { name: "Magalu", major: false, label: "Cadastro manual" },
  { name: "TikTok Shop", major: false, label: "Cadastro manual" },
];

function Airplane({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 112 112" fill="none" aria-hidden="true"><path d="m99 14-85 36a3 3 0 0 0 .2 5.7L46 67l11 31a3 3 0 0 0 5.6.3L102 19a3 3 0 0 0-3-5Z" fill="currentColor" opacity=".88"/><path d="M46 67 102 17 56 78" stroke="#1F2F1C" strokeWidth="3" strokeLinejoin="round"/><path d="m56 78 1 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>;
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={`brand ${footer ? "brand--footer" : ""}`} href="#inicio" aria-label="Drop Fácil Brasil, voltar ao início"><span className="brand-icon"><Airplane /></span><span className="brand-type"><strong>Drop <em>Fácil</em></strong><small>BRASIL</small></span></a>;
}

function ButtonPlan({ label = "Escolher meu plano", secondary = false }: { label?: string; secondary?: boolean }) {
  return <a className={`button-main ${secondary ? "button-main--outline" : ""}`} href="#planos">{label}<ArrowRight size={19} strokeWidth={2.6} /></a>;
}

function AnimationOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .08, rootMargin: "0px 0px -35px 0px" });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}

const features = [
  { icon: Wallet, title: "Sem dinheiro parado", copy: "Você só paga o produto depois que ele vende.", detail: "Mais liberdade para começar sem comprar mercadorias antecipadamente." },
  { icon: Package, title: "Pronto para anunciar", copy: "Mais de 1.000 unidades a pronta entrega, com fotos, vídeos e descrições.", detail: "Um catálogo completo para colocar seus anúncios no ar." },
  { icon: ShoppingBag, title: "Venda onde já vende", copy: "Integração automática e cadastro manual para outros canais.", detail: "Mercado Livre e Shopee com integração automática; outros canais via cadastro manual." },
];

function FeatureCard({ item, index }: { item: typeof features[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;
  return <button type="button" onClick={() => setOpen(!open)} className={`feature-card ${open ? "feature-card--open" : ""}`} style={{ animationDelay: `${index * 0.12}s` }} aria-expanded={open}>
    <div className="feature-card__top"><span className="feature-icon"><Icon size={25} strokeWidth={1.7} /></span><span className="feature-number">0{index + 1}</span></div>
    <h3>{item.title}</h3><p>{open ? item.detail : item.copy}</p><span className="feature-bottom">{open ? "Ver menos" : "Saiba mais"}<ArrowRight size={16} /></span>
  </button>;
}

function VslPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [floating, setFloating] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setFloating(!entry.isIntersecting && !!videoRef.current && !videoRef.current.paused && !videoRef.current.ended);
    }, { threshold: .32 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  const play = async () => {
    try { await videoRef.current?.play(); setPlaying(true); setError(false); } catch { setError(true); }
  };
  return <>
    <div className="vsl-area" ref={sectionRef} data-reveal>
      <div className={`vsl-frame ${playing ? "vsl-frame--playing" : ""}`}>
        <video ref={videoRef} className="vsl-video" preload="metadata" playsInline controls={playing} poster="/vsl/dropfacil-cover.svg"
          onPlay={() => setPlaying(true)} onPause={() => { setPlaying(false); setFloating(false); }} onEnded={() => { setEnded(true); setFloating(false); setPlaying(false); }} onError={() => setError(true)}>
          <source src={VSL_URL} type="video/mp4" />Seu navegador não suporta vídeo HTML5.
        </video>
        {!playing && !ended && <button type="button" className="vsl-play-overlay" onClick={play} aria-label="Reproduzir vídeo de apresentação"><span className="vsl-play-ring"><Play size={29} fill="currentColor" /></span><span>ASSISTA À APRESENTAÇÃO</span></button>}
        {ended && <div className="vsl-finish"><CheckCircle2 size={30} /><strong>Pronto para começar?</strong><a href="#planos">Conhecer os planos <ArrowRight size={16} /></a><button type="button" onClick={() => { setEnded(false); if (videoRef.current) videoRef.current.currentTime = 0; }} >Assistir novamente</button></div>}
        {error && <div className="vsl-error" role="status">A apresentação estará disponível após o envio do vídeo ao armazenamento do projeto.</div>}
      </div>
      <div className="vsl-shadow" />
    </div>
    {floating && <div className="mini-player"><button className="mini-player__close" type="button" aria-label="Fechar mini player" onClick={() => { videoRef.current?.pause(); setFloating(false); }}><X size={18} /></button><div className="mini-player__caption">Apresentação em andamento</div><div className="mini-player__body"><button type="button" className="mini-player__return" onClick={() => sectionRef.current?.scrollIntoView({behavior:"smooth",block:"center"})}>Voltar ao vídeo <ArrowRight size={15}/></button></div></div>}
  </>;
}

const plans = [
  { id: "mensal" as const, name: "MENSAL", price: "49,90", interval: "por mês", desc: "Para começar com baixo compromisso.", cta: "Quero o mensal" },
  { id: "anual" as const, name: "ANUAL", price: "217,00", interval: "por ano", desc: "Para manter sua operação ativa o ano todo, com o menor valor por mês.", cta: "Quero o anual", featured: true },
  { id: "trimestral" as const, name: "TRIMESTRAL", price: "139,90", interval: "a cada 3 meses", desc: "Para testar, ajustar e ganhar ritmo.", cta: "Quero o trimestral" },
];

function PlanCard({ plan }: { plan: typeof plans[number] }) {
  const checkout = CHECKOUT[plan.id];
  return <article className={`plan-card ${plan.featured ? "plan-card--featured" : ""}`} data-reveal>
    {plan.featured && <div className="plan-ribbon"><Sparkles size={14} /> MELHOR CUSTO-BENEFÍCIO</div>}
    <div className="plan-name">{plan.name}</div>
    <div className="plan-price"><small>R$</small> {plan.price}</div>
    <span className="plan-interval">{plan.interval}</span>
    {plan.featured && <span className="monthly-stamp">SOMENTE R$ 18/MÊS</span>}
    <p>{plan.desc}</p>
    <a href={checkout || "#contato"} className={`plan-cta ${!checkout ? "plan-cta--pending" : ""}`} aria-label={`${plan.cta}${!checkout ? ": checkout a configurar" : ""}`} onClick={(e) => { if (!checkout) { e.preventDefault(); document.getElementById("checkout-notice")?.scrollIntoView({ behavior: "smooth" }); } }}>{plan.cta}<ArrowRight size={17}/></a>
  </article>;
}

function App() {
  return <main id="inicio" className="landing">
    <AnimationOnScroll />
    <div className="ambient ambient-one" aria-hidden="true" /><div className="ambient ambient-two" aria-hidden="true" />
    <header className="site-header container"><Brand /><a className="header-action" href="#planos">Conhecer planos <ArrowRight size={16} /></a></header>
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-art hero-art--left" aria-hidden="true"><Headphones/><Package/></div><div className="hero-art hero-art--right" aria-hidden="true"><ShoppingBag/><Truck/></div>
      <p className="eyebrow hero-eyebrow"><span className="eyebrow-line"/> VENDA SEM ESTOQUE. DO JEITO FÁCIL. <span className="eyebrow-line"/></p>
      <h1 id="hero-title">Assista e veja como vender online <span>sem investir em estoque.</span></h1>
      <p className="hero-sub">Anuncie produtos com mais de 1.000 unidades a pronta entrega e só pague depois de vender.</p>
      <div className="plane-wrap" aria-hidden="true"><Airplane className="travel-plane"/><svg viewBox="0 0 1000 130" preserveAspectRatio="none"><path d="M70 50 C190 110, 340 -12, 500 61 S820 130, 940 45" stroke="currentColor" strokeWidth="2" strokeDasharray="4 11" fill="none"/></svg></div>
      <VslPlayer />
      <div className="hero-conversion" data-reveal><ButtonPlan /><p>Para quem está começando e para quem já vende online.</p></div>
      <div className="hero-proof" data-reveal><span><Check size={16}/> +1.000 unidades a pronta entrega</span><span><Check size={16}/> Venda em mais de 10 marketplaces</span><span><Check size={16}/> Pague só depois de vender</span></div>
    </section>
    <section className="benefits-section" aria-labelledby="benefits-title">
      <div className="container benefits-container"><p className="section-kicker" data-reveal><span>01 / COMO FUNCIONA</span></p><h2 id="benefits-title" data-reveal>O estoque é nosso.<br/><span>As vendas são suas.</span></h2>
        <p className="section-description" data-reveal>Você cuida das vendas. A Drop Fácil cuida do estoque e da logística para sua operação continuar crescendo.</p>
        <div className="feature-grid" data-reveal>{features.map((item,i)=><FeatureCard item={item} index={i} key={item.title}/>)}</div>
        <div className="marketplaces" data-reveal><div className="marketplaces-head"><span>VENDA NOS PRINCIPAIS MARKETPLACES</span><span>Integrações e canais de venda</span></div><div className="marquee" aria-label="Canais de venda disponíveis"><div className="marquee-track">{[...logos,...logos].map((logo,i)=><div className={`market-logo ${logo.major ? "market-logo--major" : ""}`} key={`${logo.name}-${i}`} title={`${logo.name} — ${logo.label}`}>{logo.name}</div>)}</div></div><div className="marketplaces-legend"><span><span className="legend-dot legend-dot--yellow" />Mercado Livre e Shopee: integração automática</span><span><span className="legend-dot" />Demais canais: cadastro manual</span></div></div>
        <div className="benefits-cta" data-reveal><ButtonPlan /></div>
      </div>
    </section>
    <section id="planos" className="pricing-section" aria-labelledby="pricing-title"><div className="container"><p className="section-kicker" data-reveal><span>02 / ESCOLHA O SEU PLANO</span></p><h2 id="pricing-title" data-reveal>Escolha seu plano e comece a<br/>vender <span>sem estoque.</span></h2><p className="section-description" data-reveal>Todos os planos têm o mesmo acesso. No anual, você paga somente R$ 18 por mês.</p>
      <div className="pricing-grid">{plans.map(p=><PlanCard key={p.id} plan={p}/>)}</div>
      <div className="plan-inclusions" data-reveal><span className="plan-inclusions__label"><CheckCircle2 size={19}/> EM TODOS OS PLANOS</span><div className="inclusions-grid">{["Você só compra depois da venda","+1.000 unidades em estoque, a pronta entrega","Integração automática com 2 lojas","Pedidos de +10 marketplaces","Despacho em até 24h úteis","Embalagem por nossa conta","Suporte em horário comercial"].map(x=><span key={x}><Check size={16}/>{x}</span>)}</div></div>
      <div id="contato" className="contact-line" data-reveal>Ficou com dúvida? {WHATSAPP ? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Fale com a nossa equipe no WhatsApp <ArrowRight size={15}/></a> : <span>Fale com a nossa equipe no WhatsApp.</span>}</div>
      {!Object.values(CHECKOUT).every(Boolean) && <p id="checkout-notice" className="checkout-notice" role="status">Os links de checkout ainda precisam ser configurados para habilitar as contratações.</p>}
    </div></section>
    <footer className="site-footer"><div className="container footer-content"><Brand footer /><p>© 2026 Drop Fácil Brasil. Todos os direitos reservados. Somos marca registrada.</p><a href="#inicio" className="back-top">Voltar ao topo ↑</a></div></footer>
  </main>;
}

export const Route = createFileRoute("/")({ head: () => ({ meta: [ { title: "Drop Fácil Brasil | Venda sem estoque. Do jeito fácil." }, { name: "description", content: "Assista à apresentação da Drop Fácil Brasil e descubra como vender online sem investir em estoque. Mais de 1.000 unidades a pronta entrega." }, { property: "og:title", content: "Drop Fácil Brasil — venda sem estoque" }, { property: "og:description", content: "Venda online sem investir em estoque. Veja como funciona e escolha seu plano." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }), component: App });
