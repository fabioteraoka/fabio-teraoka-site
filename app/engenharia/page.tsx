import type { Metadata } from "next";
import Link from "next/link";
import { PortalChrome } from "../components/PortalChrome";
import { companies } from "./empresas";

export const metadata: Metadata = {
  title: "Experiência Profissional | Fábio Teraoka",
  description: "Trajetória de Fábio Teraoka por empresa: engenharia e manutenção, qualidade e aeronavegabilidade/CAMO, materiais e Supply Chain, processos e gestão.",
};



const education = [
  ["Engenharia Industrial Mecânica", "Universidade Santa Cecília (UNISANTA) · 1999 · CREA ativo"],
  ["Técnico em Mecânica", "ETFESP · 1991"],
  ["Inglês", "Fluente em leitura e escrita; boa desenvoltura em conversação"],
  ["Base", "São Paulo/SP"],
];
const specificCourses = ["Manutenção de Linha e de Base Nível 3 — B737-400","Ramp and Transit — A319/A320/A321","Familiarização ATR 42","Familiarização King Air","Familiarização Hawker","Familiarização Beechjet","RVSM","PBN","SMS","Auditor da Qualidade","Formação de instrutores","Artigos Perigosos — Categoria 6","Treinamento Inicial de PCA"];
const managementCourses = ["Six Sigma — Green Belt","Fundamentos do Scrum","Microsoft Project","Gestão de Orçamentos em Projetos","Gestão de Equipe de Projetos","Gestão de Novos Gerentes","Fundamentos da Excelência Operacional","Fundamentos de Gestão de Projetos","Fundamentos de Gestão de Tempo","Lógica de Programação Essencial","Excel avançado e programação"];
const competencies = ["Engenharia e controle de manutenção","Aeronavegabilidade continuada / CAMO","Qualidade e compliance (ANAC/RBAC, FAA, EASA)","AD/SB e documentação técnica","Materiais, compras e importação","Estoque mínimo/máximo e inventário","Logística multibase","Planejamento de paradas e orçamento","Negociação com fornecedores","Controle de custos e eficiência","Estruturação de áreas e processos","Liderança de equipes multidisciplinares","Automação de processos e IA aplicada"];

const visualReferences = [
  {
    image: "https://impactoaviation.com/images/servicos/real-frota-impacto-rampa.jpg",
    alt: "Veículo de apoio da Impacto Aviation ao lado de aeronave de carga no pátio",
    title: "Manutenção e suporte em pista",
    source: "Impacto Aviation",
    href: "https://impactoaviation.com/pt/empresa",
  },
  {
    image: "https://flapinternational.com.br/wp-content/uploads/2023/03/317098553_842772017053154_767659805115999018_n-2.jpg",
    alt: "Helicóptero em frente ao edifício da Helipark",
    title: "Aviação de asas rotativas",
    source: "Flap International",
    href: "https://flapinternational.com.br/destaque/helipark-recebe-homenagem-na-hai-heli-expo/",
  },
  {
    image: "https://aviacaobrasil.com.br/wp-content/uploads/2022/10/VOAR_Jun21-127.jpg",
    alt: "Hangar e aeronaves executivas da VOAR",
    title: "Operação de aviação executiva",
    source: "Portal Aviação Brasil",
    href: "https://aviacaobrasil.com.br/voar-aviation-abre-40-vagas-de-estagio-e-trainee/",
  },
];

export default function Engineering() {
  return (
    <PortalChrome active="engenharia">
    <main className="site-page career-page">
      <section className="site-page-main career-main">
        <div className="career-intro">
          <div className="section-kicker">EXPERIÊNCIA PROFISSIONAL</div>
          <h1>Engenharia, qualidade, materiais <em>e gestão.</em></h1>
          <p className="site-page-lead">Trajetória iniciada em 1992 e construída na combinação que é o diferencial: engenharia e manutenção, qualidade e aeronavegabilidade/CAMO, materiais e Supply Chain, processos e gestão. O fio condutor é um só — entrar em operação desorganizada, criar controle e processo, reduzir emergência e custo. Cada empresa abaixo está contada como caso — contexto, intervenção e resultado — e tem página própria com o detalhamento completo.</p>
          <div className="career-stats">
            <div><strong>1992</strong><span>INÍCIO DA TRAJETÓRIA</span></div>
            <div><strong>4 frentes</strong><span>ENGENHARIA · QUALIDADE/CAMO · MATERIAIS · GESTÃO</span></div>
            <div><strong>Aviação</strong><span>SETOR DE ATUAÇÃO CENTRAL</span></div>
          </div>
        </div>

        <div className="career-layout">
          <div className="career-main-column">
            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">01 / TRAJETÓRIA</span>
                <h2>Empresa por empresa: o caos encontrado, a intervenção, o resultado.</h2>
                <p>Da base técnica à liderança de engenharia e materiais, até a gestão da qualidade e processos. Números de cada caso entram só depois de conferidos.</p>
              </div>
              <div className="career-timeline">
                {companies.map((item, index) => (
                  <article className="career-item" key={item.period + item.company}>
                    <div className="career-timeline-rail">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="career-item-card">
                      <div className="career-item-logo">
                        {item.logo ? <img src={item.logo} alt={item.logoAlt || `Logotipo ${item.company}`} loading="lazy" /> : <span>{item.mark}</span>}
                      </div>
                      <div className="career-item-copy">
                        <time>{item.period}</time>
                        <h3>{item.role}</h3>
                        <strong>{item.company}</strong>
                        <p>{item.detail}</p>
                        <Link className="company-more-link" href={`/engenharia/${item.slug}`}>Ver página da empresa →</Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">02 / FORMAÇÃO E IDIOMAS</span>
                <h2>Formação, como em um currículo.</h2>
              </div>
              <div className="career-focus-list">
                {education.map(([title, detail]) => (<div key={title}><strong>{title}</strong><small>{detail}</small></div>))}
              </div>
            </section>
            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">03 / CURSOS ESPECÍFICOS</span>
                <h2>Treinamentos técnicos de aviação.</h2>
              </div>
              <div className="career-focus-list">
                {specificCourses.map((course) => (<div key={course}><strong>{course}</strong></div>))}
              </div>
            </section>
            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">04 / GESTÃO E PROGRAMAÇÃO</span>
                <h2>Cursos de gestão, projetos e tecnologia.</h2>
              </div>
              <div className="career-focus-list">
                {managementCourses.map((course) => (<div key={course}><strong>{course}</strong></div>))}
              </div>
            </section>
            <section className="career-section">
              <div className="career-section-heading">
                <span className="profile-index">05 / COMPETÊNCIAS</span>
                <h2>Competências confirmadas na trajetória.</h2>
                <p>Engenharia e gestão de projetos com mais de 30 anos em manutenção de aeronaves, controle de inventário e conformidade regulatória; liderança, negociação, coordenação de projetos e desenvolvimento de processos para eficiência operacional.</p>
              </div>
              <div className="career-focus-list">
                {competencies.map((item) => (<div key={item}><strong>{item}</strong></div>))}
              </div>
            </section>
          </div>

          <aside className="career-aside">
            <section className="career-aside-card career-current">
              <span className="profile-index">ATUAÇÃO ATUAL</span>
              <img src="https://impactoaviation.com/images/logo/logo-dark.png" alt="Impacto Aviation" />
              <h2>Gerente de Qualidade e Processos</h2>
              <p>Impacto Aviation · desde julho de 2026</p>
            </section>
            <section className="career-aside-card">
              <span className="profile-index">ÁREAS DE ATUAÇÃO</span>
              <div className="career-focus-list">
                <div><span>01</span><strong>Engenharia e manutenção</strong><small>Planejamento · CTM · Controle de manutenção</small></div>
                <div><span>02</span><strong>Qualidade e aeronavegabilidade</strong><small>CAMO · Compliance ANAC/RBAC · FAA · EASA</small></div>
                <div><span>03</span><strong>Materiais e Supply Chain</strong><small>Compras e importação · Estoque mín./máx. · Logística multibase</small></div>
                <div><span>04</span><strong>Processos e gestão</strong><small>Estruturação de áreas · Indicadores · Equipes enxutas</small></div>
              </div>
            </section>
            <section className="career-aside-card">
              <span className="profile-index">MÉTODO</span>
              <div className="career-focus-list">
                <div><span>01</span><strong>Contexto</strong><small>Estudar o operacional na prática antes de mudar o processo</small></div>
                <div><span>02</span><strong>Controle primeiro</strong><small>Entrada, saída e localização antes de inventário e indicador</small></div>
                <div><span>03</span><strong>Resultado</strong><small>Menos emergência, custo identificável, equipe sem sufoco</small></div>
              </div>
            </section>
            <section className="career-aside-card">
              <span className="profile-index">CONTEXTO DA INDÚSTRIA</span>
              <p className="career-visual-note">Imagens institucionais e editoriais para contextualizar segmentos da aviação. Não são apresentadas como registros pessoais do trabalho.</p>
              <div className="career-visual-list">
                {visualReferences.map((item) => (
                  <a className="career-visual-item" href={item.href} target="_blank" rel="noreferrer" key={item.title}>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <span><strong>{item.title}</strong><small>Fonte: {item.source} ↗</small></span>
                  </a>
                ))}
              </div>
            </section>
            <section className="career-aside-card career-contact">
              <span className="profile-index">CONTATO</span>
              <a href="mailto:fteraoka@gmail.com">fteraoka@gmail.com ↗</a>
              <a href="https://www.linkedin.com/in/fabioteraoka/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </section>
          </aside>
        </div>

        <Link className="back-link" href="/sobre">← Voltar ao perfil profissional</Link>
      </section>
    </main>
    </PortalChrome>
  );
}
