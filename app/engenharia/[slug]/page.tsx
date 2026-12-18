import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortalChrome } from "../../components/PortalChrome";
import { companies } from "../empresas";

export function generateStaticParams() {
  return companies.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = companies.find((item) => item.slug === slug);
  if (!company) return { title: "Empresa | Fábio Teraoka" };
  return {
    title: `${company.company} | Fábio Teraoka`,
    description: `${company.role} na ${company.company} (${company.period}): contexto, intervenção, método e resultado.`,
  };
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = companies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const company = companies[index];
  const previous = companies[index - 1];
  const next = companies[index + 1];

  return (
    <PortalChrome active="engenharia">
      <main className="site-page career-page">
        <section className="site-page-main career-main">
          <div className="company-hero">
            <div className="company-hero-logo">
              {company.logo ? (
                <img src={company.logo} alt={company.logoAlt || `Logotipo ${company.company}`} />
              ) : (
                <span>{company.mark}</span>
              )}
            </div>
            <div>
              <div className="section-kicker">TRAJETÓRIA · {company.period.toUpperCase()}</div>
              <h1>{company.company}</h1>
              <p className="company-role">{company.role}</p>
              <p className="site-page-lead">{company.detail}</p>
              <div className="company-areas">
                {company.areas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="company-sections">
            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">01 / CONTEXTO</span>
                <h2>O cenário encontrado.</h2>
              </div>
              <p className="company-text">{company.context}</p>
            </section>

            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">02 / O QUE FIZ</span>
                <h2>Intervenção e responsabilidades.</h2>
              </div>
              <ul className="company-list">
                {company.did.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">03 / RESULTADO</span>
                <h2>O que mudou.</h2>
              </div>
              <p className="company-text">{company.result}</p>
            </section>

            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">04 / MÉTODO</span>
                <h2>Como o trabalho foi conduzido.</h2>
              </div>
              <p className="company-text">{company.method}</p>
              <p className="company-note">
                Números deste caso entram nesta página só depois de conferidos. Sem dado interno de empresa ou cliente.
              </p>
            </section>
          </div>

          <nav className="company-nav">
            {previous ? (
              <Link href={`/engenharia/${previous.slug}`}>← {previous.company}</Link>
            ) : (
              <span />
            )}
            <Link href="/engenharia">Todas as empresas</Link>
            {next ? <Link href={`/engenharia/${next.slug}`}>{next.company} →</Link> : <span />}
          </nav>

          <Link className="back-link" href="/engenharia">
            ← Voltar à Engenharia
          </Link>
        </section>
      </main>
    </PortalChrome>
  );
}
