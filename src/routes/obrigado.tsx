import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import logoBranca from "@/assets/dropfacil-logo-branca.png.asset.json";
import logoColorida from "@/assets/dropfacil-logo-colorida.png.asset.json";

const PLATFORM_LOGIN = "https://app.dropfacilbrasil.com/";

const nextSteps: Array<{ text: string; bold?: boolean }> = [
  {
    text: "Seu primeiro acesso é o seu e-mail e a senha é o seu CPF. Depois você pode alterar.",
    bold: true,
  },
  {
    text: "Entre na plataforma com o login e a senha que você recebeu.",
  },
  {
    text: "Conecte suas contas, escolha seus produtos e anuncie. Você só paga o produto depois que o cliente comprar.",
  },
];

function ThankYouPage() {
  return (
    <div className="thank-you-page">
      <header className="thank-you-header">
        <img
          className="thank-you-logo"
          src={logoColorida.url}
          alt="Drop Fácil Brasil"
          width={640}
          height={542}
          fetchPriority="high"
        />
      </header>

      <main className="thank-you-main">
        <CheckCircle2 className="thank-you-check" size={54} strokeWidth={1.8} aria-hidden="true" />
        <h1>Pagamento confirmado. Bem-vindo à Drop Fácil Brasil!</h1>
        <p className="thank-you-subtitle">Sua compra deu certo. Agora é só entrar na plataforma e começar.</p>

        <section className="thank-you-steps" aria-labelledby="next-steps-title">
          <h2 id="next-steps-title">Próximos passos</h2>
          <ol>
            {nextSteps.map((step, index) => (
              <li key={step.text}>
                <span className="thank-you-step-number" aria-hidden="true">{index + 1}</span>
                <p>{step.bold ? <strong>{step.text}</strong> : step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <a className="button-main thank-you-cta" href={PLATFORM_LOGIN} target="_blank" rel="noopener noreferrer">
          Acessar a plataforma
          <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
        </a>
        <p className="thank-you-support">Não recebeu o e-mail em alguns minutos? Fale com a nossa equipe.</p>
      </main>

      <footer className="thank-you-footer">
        <img src={logoBranca.url} alt="Drop Fácil Brasil" width={640} height={542} loading="lazy" />
      </footer>
    </div>
  );
}

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Pagamento confirmado | Drop Fácil Brasil" },
      { name: "description", content: "Sua compra foi confirmada. Veja os próximos passos e acesse a plataforma Drop Fácil Brasil." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Pagamento confirmado | Drop Fácil Brasil" },
      { property: "og:description", content: "Sua compra deu certo. Agora é só entrar na plataforma e começar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ThankYouPage,
});
