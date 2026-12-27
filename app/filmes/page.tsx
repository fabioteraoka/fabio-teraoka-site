import { PortalChrome } from "../components/PortalChrome";

// Lista de filmes e séries/franquias que o Fabio considera que todos têm que
// assistir. Para acrescentar: copie um bloco, ajuste os campos. Sem nota
// inventada; sinopse curta e sem spoiler.
const filmes = [
  {
    titulo: "Top Gun — Ases Indomáveis",
    ano: "1986",
    tipo: "Filme",
    classificacao: "CLÁSSICO · AÇÃO · AVIAÇÃO MILITAR · ANOS 80",
    ficha: "Direção de Tony Scott. Com Tom Cruise, Kelly McGillis, Val Kilmer e Anthony Edwards.",
    sinopse:
      "Pete “Maverick” Mitchell, piloto de caça da Marinha americana talentoso e impulsivo, entra para a escola de elite Top Gun, onde os melhores pilotos treinam combate aéreo. Entre rivalidade com o colega Iceman, a relação com a instrutora Charlie e a amizade com Goose, ele precisa provar que sabe voar em equipe, não só no limite.",
    porque:
      "É um clássico, como o Fabio resumiu. Virou a referência popular de aviação de caça no cinema: o F-14 Tomcat, os voos rasantes, a trilha e a estética dos anos 80 marcaram uma geração e ajudaram a formar a imagem pública do piloto militar. Foi o maior sucesso de bilheteria de 1986 e, décadas depois, ainda rendeu uma sequência de enorme repercussão. Para quem gosta de aviação, é parada obrigatória.",
    temas: "Temas: rivalidade, amizade, disciplina, risco e amadurecimento. Impacto: fenômeno cultural dos anos 80 e referência de aviação no cinema.",
    ordem: null as string[] | null,
  },
  {
    titulo: "Rocky Balboa — a série",
    ano: "1976–2006 · Creed 2015–2023",
    tipo: "Série / franquia",
    classificacao: "DRAMA ESPORTIVO · BOXE · ANOS 70/80 · FENÔMENO CULTURAL",
    ficha: "Criada e estrelada por Sylvester Stallone. O primeiro filme foi dirigido por John G. Avildsen e venceu o Oscar de Melhor Filme.",
    sinopse:
      "Rocky Balboa é um boxeador pobre e desconhecido da Filadélfia que recebe, do nada, a chance de lutar pelo título mundial dos pesos-pesados. A série acompanha a carreira, a família e o envelhecimento dele ao longo de décadas, sempre voltando ao mesmo ponto: levantar depois de cair, dentro e fora do ringue. Na fase Creed, Rocky passa o bastão como treinador de Adonis Creed, filho do antigo rival e amigo Apollo.",
    porque:
      "Vale pela história de superação mais copiada do cinema esportivo e por ter atravessado gerações: nasceu nos anos 70 como drama simples e barato, virou fenômeno nos anos 80 e ainda rendeu uma nova fase respeitada com Creed. A subida da escadaria, o treino e a trilha viraram símbolos que todo mundo reconhece, mesmo quem nunca viu os filmes.",
    temas: "Temas: superação, família, orgulho, envelhecimento e legado. Impacto: um dos maiores filmes esportivos de todos os tempos e referência do gênero.",
    ordem: [
      "Rocky (1976)",
      "Rocky II (1979)",
      "Rocky III (1982)",
      "Rocky IV (1985)",
      "Rocky V (1990)",
      "Rocky Balboa (2006)",
      "Creed (2015) — nova fase",
      "Creed II (2018)",
      "Creed III (2023)",
    ],
  },
  {
    titulo: "Rambo — a série",
    ano: "1982–2019",
    tipo: "Série / franquia",
    classificacao: "AÇÃO · GUERRA · ANOS 80 · MARCO DO CINEMA DE AÇÃO",
    ficha: "Estrelada por Sylvester Stallone como John Rambo, a partir do romance First Blood, de David Morrell (1972).",
    sinopse:
      "John Rambo é um veterano da Guerra do Vietnã, treinado para sobreviver e lutar sozinho, que não consegue se encaixar na vida civil. O primeiro filme é o drama desse retorno e do conflito com a polícia de uma cidade pequena; nas sequências, Rambo volta a missões de resgate e guerra, no Vietnã, no Afeganistão e depois em outros cenários, sempre como o homem que só sabe resolver na força o que o mundo não resolveu por ele.",
    porque:
      "Marco de época do cinema de ação: Rambo virou sinônimo do herói de ação dos anos 80, copiado no mundo inteiro, da bandana à metralhadora. Vale assistir sabendo da virada de tom: o primeiro é um drama sobre o veterano abandonado; os seguintes são o espetáculo de ação que definiu o gênero na década.",
    temas: "Temas: trauma de guerra, abandono do veterano, sobrevivência e vingança. Impacto: ícone cultural dos anos 80 e referência do filme de ação militar.",
    ordem: [
      "Rambo: Programado para Matar (First Blood, 1982)",
      "Rambo II: A Missão (1985)",
      "Rambo III (1988)",
      "Rambo IV (2008)",
      "Rambo: Até o Fim (Last Blood, 2019)",
    ],
  },
  {
    titulo: "Grease — Nos Tempos da Brilhantina",
    ano: "1978",
    tipo: "Filme",
    classificacao: "MUSICAL · ROMANCE · ANOS 70 · FENÔMENO CULTURAL",
    ficha: "Direção de Randal Kleiser. Com John Travolta e Olivia Newton-John, a partir do musical de palco de Jim Jacobs e Warren Casey.",
    sinopse:
      "No verão de 1958, Danny Zuko, líder da turma dos T-Birds, e Sandy Olsson, australiana de férias nos Estados Unidos, se apaixonam na praia. Quando as aulas voltam, Sandy entra justamente na escola de Danny, e os dois precisam lidar com a diferença entre o romance das férias e a imagem que cada um tem diante da turma, entre jaquetas de couro, carros, bailes e muita música.",
    porque:
      "Marco do musical no cinema e fenômeno cultural dos anos 70: a trilha, com “Summer Nights” e “You're the One That I Want”, atravessou gerações e continua reconhecível por quem nem era nascido. Vale pela energia, pelas coreografias e por ter fixado a imagem idealizada dos anos 50 no imaginário popular, da brilhantina no cabelo às Pink Ladies.",
    temas: "Temas: romance adolescente, imagem e pertencimento, amizade e juventude. Impacto: um dos musicais mais populares do século XX.",
    ordem: null as string[] | null,
  },
];

export default function Filmes() {
  return (
    <PortalChrome active="filmes">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <div className="portal-page-grid">
            <div className="portal-primary-column">
              <header className="portal-page-intro">
                <div className="section-kicker">CINEMA / LISTA DO FABIO</div>
                <h1>Filmes que todos <em>têm que assistir.</em></h1>
                <p className="site-page-lead">
                  Dos históricos aos mais novos: filmes e séries que valem a pena de alguma forma, que marcaram época.
                  Cada entrada tem sinopse curta sem spoiler, por que vale assistir e classificação por estilo, época,
                  temas e impacto. A lista cresce aos poucos, conforme o Fabio relaciona.
                </p>
              </header>
              <div className="site-page-grid">
                {filmes.map((filme) => (
                  <article className="site-page-card" key={filme.titulo}>
                    <small>{filme.classificacao}</small>
                    <h2>{filme.titulo} <span>({filme.ano})</span></h2>
                    <p><strong>{filme.tipo}.</strong> {filme.ficha}</p>
                    <p>{filme.sinopse}</p>
                    <p><strong>Por que vale assistir:</strong> {filme.porque}</p>
                    <p>{filme.temas}</p>
                    {filme.ordem ? (
                      <>
                        <p><strong>Ordem para assistir:</strong></p>
                        <ol>
                          {filme.ordem.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ol>
                      </>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
            <aside className="portal-aside">
              <section className="portal-aside-card">
                <span className="profile-index">LISTA</span>
                <strong className="portal-aside-stat">{filmes.length}</strong>
                <h2>Entradas até agora</h2>
                <p>Filmes e franquias relacionados pelo Fabio, um de cada vez, sem pressa de fechar a lista.</p>
              </section>
              <section className="portal-aside-card">
                <span className="profile-index">CRITÉRIO</span>
                <div className="portal-aside-list">
                  <span>Marcou época</span>
                  <span>Vale a pena de alguma forma</span>
                  <span>Histórico ou novo</span>
                  <span>Sinopse sem spoiler</span>
                  <span>Sem nota inventada</span>
                </div>
              </section>
              <section className="portal-aside-card">
                <span className="profile-index">NAVEGAÇÃO</span>
                <div className="portal-aside-nav">
                  <a href="/receitas">Receitas e onde comi ↗</a>
                  <a href="/ideias">Ideias e experimentos ↗</a>
                  <a href="/pesquisas">Estudos e métodos ↗</a>
                </div>
              </section>
            </aside>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
