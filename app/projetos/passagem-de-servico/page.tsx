import { PortalChrome } from "../../components/PortalChrome";

export default function PassagemDeServico() {
  return (
    <PortalChrome active="projetos">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <header className="portal-page-intro">
            <div className="section-kicker">PROJETOS / OPERAÇÃO · MANUTENÇÃO</div>
            <h1>Passagem de Serviço</h1>
            <p className="site-page-lead">Registro de passagem de serviço entre turnos com continuidade por base, aprovação, relatórios e apuração de horas.</p>
          </header>
          <div className="site-page-grid">
            <article className="site-page-card"><small>ESTÁGIO REAL</small><h2>Pronto para uso da equipe</h2><p>Não está travando. O próximo passo é o uso real pelos mecânicos, para observar como o sistema se comporta em operação antes de novas frentes.</p></article>
            <article className="site-page-card"><small>FLUXO</small><h2>Do registro à aprovação</h2><p>Formulário de registro, pendências por turno, auditoria e aprovação, texto padrão para copiar e relatórios em PDF e Excel.</p></article>
            <article className="site-page-card"><small>CRITÉRIO</small><h2>Observar antes de expandir</h2><p>Comportamento real de uso decide a ordem das correções e melhorias. Nenhum dado interno de operação é publicado nesta página.</p></article>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
