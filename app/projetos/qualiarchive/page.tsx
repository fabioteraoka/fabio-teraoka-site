import { PortalChrome } from "../../components/PortalChrome";

export default function QualiArchive() {
  return (
    <PortalChrome active="projetos">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <header className="portal-page-intro">
            <div className="section-kicker">PROJETOS / QUALIDADE · DOCUMENTOS</div>
            <h1>QualiArchive</h1>
            <p className="site-page-lead">Captura de documentos de grupos específicos do WhatsApp para baixar, verificar se estão corretos, arquivar com histórico e enviar a clientes.</p>
          </header>
          <div className="site-page-grid">
            <article className="site-page-card"><small>ESTÁGIO REAL</small><h2>Parado na conexão</h2><p>A conexão cai e o monitoramento para; ao cair, os grupos marcados se perdem e precisam ser marcados de novo. Muitos documentos ainda não são entendidos pela análise.</p></article>
            <article className="site-page-card"><small>PRÓXIMA ETAPA</small><h2>Reconectar sem perder os grupos</h2><p>Lista de grupos salva fora da sessão, reconexão automática com aviso de queda e análise em camadas: o legível e padrão primeiro, o duvidoso marcado para confirmação humana, nunca chute.</p></article>
            <article className="site-page-card"><small>REGRA</small><h2>Autorização antes de operar</h2><p>Documento de cliente só sai do grupo para esse fluxo com autorização da empresa. Captura por conector não oficial sempre terá risco de queda, mitigado com fila e registro de tudo que foi capturado.</p></article>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
