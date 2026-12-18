import type { Metadata } from "next";
import Link from "next/link";
import { PortalChrome } from "../../components/PortalChrome";
import GelatoCalculator from "./GelatoCalculator";

export const metadata: Metadata = {
  title: "Balanceamento de gelato — PAC/POD | Fábio Teraoka",
  description: "Calculadora pública de balanceamento de gelato e sorvete, com e sem açúcar: PAC, POD, sólidos, SNGL e estimativa de congelamento, com coeficientes editáveis e fonte declarada.",
};

export default function GelatoBalance() {
  return (
    <PortalChrome active="receitas">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <header className="portal-page-intro">
            <div className="section-kicker">RECEITAS / FERRAMENTA</div>
            <h1>Balanceamento de <em>gelato.</em></h1>
            <p className="site-page-lead">Ferramenta de formulação para gelato e sorvete, inclusive sem açúcar: ingredientes em gramas,
              gordura, sólidos, SNGL/MSNF, PAC (anticongelante), POD (doçura) e estimativa de água congelada a −12, −14 e −18 °C.
              Uma escala só — sacarose PAC/POD = 100 — com coeficiente e fonte de cada ingrediente, todos editáveis.</p>
          </header>
          <GelatoCalculator />
          <Link className="back-link" href="/receitas">← Voltar para receitas</Link>
        </section>
      </main>
    </PortalChrome>
  );
}
