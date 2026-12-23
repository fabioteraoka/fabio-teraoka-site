import Link from "next/link";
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
            <p><Link href="/privacidade/qualiarchive">Política de Privacidade do QualiArchive</Link></p>
          </header>
          <div className="site-page-grid">
            <article className="site-page-card"><small>ESTÁGIO REAL · TESTE FUNCIONAL</small><h2>Últimas correções ainda não aprovadas no teste</h2><p>Estágio atual: teste funcional. As correções recentes de conexão e persistência não funcionaram no teste real: no ambiente gratuito atual, quando a instância cai ou hiberna, os grupos autorizados, a sessão e os arquivos ainda se perdem.</p></article>
            <article className="site-page-card"><small>CRITÉRIO DE APROVAÇÃO</small><h2>Baixar, identificar e arquivar sem perder</h2><p>Baixar automaticamente os arquivos dos grupos autorizados, identificar cada um e arquivar sem perder grupos nem arquivos quando a conexão cai. Só depois disso, ler mensagens para a Passagem de Serviço.</p></article>
            <article className="site-page-card"><small>PRÓXIMA ETAPA</small><h2>Prova do caminho gratuito</h2><p>Render apenas de passagem, arquivo definitivo fora dele e registro dos grupos/fila em banco gratuito — com um grupo, um PDF e uma foto, forçando queda e conferindo grupo, arquivo e integridade. Nada é dado como pronto antes dessa prova passar.</p></article>
            <article className="site-page-card"><small>REGRA</small><h2>Autorização antes de operar</h2><p>Documento de cliente só sai do grupo para esse fluxo com autorização da empresa. Captura por conector não oficial sempre terá risco de queda, mitigado com fila e registro de tudo que foi capturado.</p></article>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
