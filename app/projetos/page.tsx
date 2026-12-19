import { PortalChrome } from "../components/PortalChrome";

const projects = [
  { name: "QualyQuest", category: "QUALIDADE · SGQ", description: "O projeto mais completo: SGQ e roster pensados como uma coisa só — não conformidades, risco, treinamentos, validades e pré-auditoria no mesmo sistema. Falta o teste com caso real e a união plena do roster ao SGQ, sem tratá-lo como anexo.", demo: "https://qualyquest.onrender.com", details: "/projetos/qualyquest", source: "https://github.com/fabioteraoka/QualyQuest", sourceLabel: "Código-fonte no GitHub", status: "MAIS COMPLETO · TESTE REAL PENDENTE" },
  { name: "Airworthiness Compliance", category: "ENGENHARIA AERONÁUTICA", description: "Plataforma de aeronavegabilidade continuada (CAMO): IA lê e estrutura ADs, motor determinístico decide aplicabilidade e o engenheiro mantém a autoridade. Pausado por não ter sido possível testar plenamente; retomada em camadas — motor de regras, leitura de AD e persistência.", demo: "https://airworthinesscompliance.onrender.com", details: "/projetos/airworthiness-compliance", source: "https://github.com/fabioteraoka/Airworthiness-Compliance-", sourceLabel: "Código-fonte no GitHub", status: "PAUSADO · TESTE PENDENTE" },
  { name: "Design System", category: "TECNOLOGIA · UX/UI", description: "Projeto de sistema de design para organizar padrões visuais e componentes de interface.", demo: "https://design-system-9pu5.onrender.com", sourceLabel: "Repositório privado", status: "DEMONSTRAÇÃO" },
  { name: "Impacto Dashboard", category: "GESTÃO · OPERAÇÕES", description: "Camada de consolidação e análise de ordens de serviço, materiais e serviços, com padronização de dados e relatórios executivos.", demo: "https://dashboard-impacto-soex.onrender.com", details: "/projetos/impacto-dashboard", sourceLabel: "Repositório privado", status: "ACESSO CONTROLADO" },
  { name: "Painel da Vida", category: "PRODUTIVIDADE · AUTOMAÇÃO", description: "Sendo refeito junto a este site: privado por dentro (contas, tarefas, receitas, projetos e histórico) e vitrine pública só do que for aprovado para publicar.", demo: "https://painel-da-vida-git-main-fabioteraokas-projects.vercel.app/", details: "/projetos/painel-da-vida", source: "https://github.com/fabioteraoka/painel-da-vida", sourceLabel: "Código-fonte no GitHub", status: "EM REFORMULAÇÃO" },
  { name: "QualiArchive", category: "QUALIDADE · DOCUMENTOS", description: "Captura de documentos de grupos específicos do WhatsApp para baixar, verificar, arquivar e enviar a clientes. Em teste funcional — últimas correções ainda não aprovadas no teste: quando a instância gratuita cai ou hiberna, grupos autorizados, sessão e arquivos ainda se perdem. Próxima etapa: prova do caminho gratuito, sem anunciar nada como pronto antes de ela passar.", demo: "https://qualiarchive-2.onrender.com/", details: "/projetos/qualiarchive", source: "https://github.com/fabioteraoka/QualiArchive", sourceLabel: "Código-fonte no GitHub", status: "TESTE FUNCIONAL" },
  { name: "Passagem de Serviço", category: "OPERAÇÃO · MANUTENÇÃO", description: "Registro e continuidade de passagem de serviço entre turnos, com aprovação e relatórios. Pronto para uso real da equipe, para observar o comportamento em operação.", details: "/projetos/passagem-de-servico", source: "https://github.com/fabioteraoka/Passagem-de-servi-o", sourceLabel: "Código-fonte no GitHub", status: "PRONTO PARA USO DA EQUIPE" },
  { name: "Personal Archive / Cérebro Virtual", category: "CONHECIMENTO · ARQUIVO PESSOAL", description: "Arquivo pessoal privado de conversas com IAs, projetos, ideias e decisões, organizado em cards conectados por temas. Nada se torna público sem seleção explícita.", sourceLabel: "Projeto privado, sem acesso público", status: "PRIVADO" },
];

export default function Projects() {
  return (
    <PortalChrome active="projetos">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <div className="portal-page-grid">
            <div className="portal-primary-column">
              <header className="portal-page-intro">
                <div className="section-kicker">PORTFÓLIO / PROJETOS AUTORAIS</div>
                <h1>Projetos & <em>soluções.</em></h1>
                <p className="site-page-lead">Aplicações desenvolvidas por mim para transformar necessidades de qualidade, aeronavegabilidade, gestão operacional e organização em soluções digitais. Os projetos refletem a integração entre experiência de negócio, engenharia e tecnologia.</p>
              </header>
              <div className="site-page-grid">
                {projects.map((project) => (
                  <article className="site-page-card" key={project.name}>
                    <small>{project.category} · {project.status}</small>
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    <div className="project-links">
                      {project.details ? <a className="project-link-button project-link-primary" href={project.details}>Conhecer projeto <span aria-hidden="true">↗</span></a> : null}
                      {project.demo ? <a className={project.details ? "project-link-button" : "project-link-button project-link-primary"} href={project.demo} target="_blank" rel="noreferrer">Abrir aplicação <span aria-hidden="true">↗</span></a> : null}
                      {project.source ? <a className="project-link-button project-link-quiet" href={project.source} target="_blank" rel="noreferrer">{project.sourceLabel} <span aria-hidden="true">↗</span></a> : <span className="project-link-note">{project.sourceLabel}</span>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <aside className="portal-aside">
              <section className="portal-aside-card"><span className="profile-index">VISÃO GERAL</span><strong className="portal-aside-stat">08</strong><h2>Projetos autorais</h2><p>Aplicações em diferentes estágios de publicação, demonstração e evolução.</p></section>
              <section className="portal-aside-card"><span className="profile-index">ÁREAS</span><div className="portal-aside-list"><span>Qualidade e SGQ</span><span>Aeronavegabilidade</span><span>UX / Design System</span><span>Gestão operacional</span><span>Produtividade e automação</span></div></section>
              <section className="portal-aside-card"><span className="profile-index">CRITÉRIO DE LEITURA</span><h2>Status transparente</h2><p>Os rótulos indicam a condição informada de cada projeto. Demonstração ou link público não significam, por si só, disponibilidade irrestrita ou validação operacional.</p></section>
              <section className="portal-aside-card"><span className="profile-index">NAVEGAÇÃO</span><div className="portal-aside-nav"><a href="/sobre">Perfil profissional ↗</a><a href="/engenharia">Trajetória ↗</a><a href="/pesquisas">Estudos e pesquisas ↗</a></div></section>
            </aside>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
