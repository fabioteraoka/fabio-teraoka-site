import type { Metadata } from "next";
import Link from "next/link";
import { PortalChrome } from "../../components/PortalChrome";

export const metadata: Metadata = {
  title: "Política de Privacidade do QualiArchive | Fábio Teraoka",
  description:
    "Como o QualiArchive usa o acesso autorizado ao Google Drive para arquivar documentos e gerar pacotes de serviço.",
};

export default function QualiArchivePrivacy() {
  return (
    <PortalChrome active="projetos">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <header className="portal-page-intro">
            <div className="section-kicker">QUALIARCHIVE / PRIVACIDADE</div>
            <h1>Política de Privacidade do QualiArchive</h1>
            <p className="site-page-lead">
              Última atualização: 23 de dezembro de 2026.
            </p>
          </header>

          <div className="site-page-grid">
            <article className="site-page-card">
              <small>FINALIDADE</small>
              <h2>Ferramenta interna em teste funcional</h2>
              <p>
                O QualiArchive é uma ferramenta interna, em teste funcional,
                mantida por Fabio Teraoka para organizar documentos cuja
                captura e arquivamento foram autorizados pelo responsável
                pela operação. Ele não é oferecido como serviço público de
                armazenamento ou compartilhamento de arquivos.
              </p>
            </article>

            <article className="site-page-card">
              <small>GOOGLE DRIVE</small>
              <h2>Acesso somente com autorização</h2>
              <p>
                O acesso ao Google Drive ocorre somente depois da
                autorização da conta Google responsável. O QualiArchive usa
                o escopo <code>drive.file</code>, limitado aos arquivos e
                pastas criados ou abertos pelo próprio aplicativo, para
                arquivar documentos autorizados e gerar pacotes de serviço.
              </p>
            </article>

            <article className="site-page-card">
              <small>USO DOS DADOS</small>
              <h2>Sem venda nem publicidade</h2>
              <p>
                Os dados tratados pelo QualiArchive não são vendidos e não
                são usados para publicidade. Eles são utilizados apenas
                para operar o arquivamento, manter o histórico necessário,
                evitar duplicidades e disponibilizar os pacotes ao fluxo
                autorizado de conferência.
              </p>
            </article>

            <article className="site-page-card">
              <small>COMPARTILHAMENTO</small>
              <h2>Somente serviços necessários</h2>
              <p>
                Não há compartilhamento com terceiros para fins comerciais.
                Para funcionar, o QualiArchive pode usar os serviços
                necessários escolhidos pelo responsável, como Google Drive,
                hospedagem e banco de dados, sempre dentro da finalidade de
                operação e arquivamento descrita nesta política.
              </p>
            </article>

            <article className="site-page-card">
              <small>RETENÇÃO E EXCLUSÃO</small>
              <h2>Controle do responsável pela conta</h2>
              <p>
                Arquivos e registros permanecem pelo tempo necessário ao
                arquivamento e à conferência operacional. A retenção,
                correção e exclusão ficam sob controle do responsável pela
                conta e pela operação, que também pode revogar a autorização
                de acesso ao Google Drive nas configurações da conta Google.
              </p>
            </article>

            <article className="site-page-card">
              <small>CONTATO</small>
              <h2>Dúvidas sobre privacidade</h2>
              <p>
                Para dúvidas relacionadas a esta política ou ao uso do
                QualiArchive, entre em contato pelo e-mail{" "}
                <a href="mailto:fteraoka@gmail.com">fteraoka@gmail.com</a>.
              </p>
              <p>
                <Link href="/projetos/qualiarchive">
                  Voltar para a página do QualiArchive
                </Link>
              </p>
            </article>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
