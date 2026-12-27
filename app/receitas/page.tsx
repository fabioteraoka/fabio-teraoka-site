import { PortalChrome } from "../components/PortalChrome";

const items = [
  ["Iogurte grego caseiro", "Testado em casa: cerca de 3 L de leite com fermento/iogurte natural, fermentação de pelo menos 12 horas e dessoragem até render aproximadamente 1,3 a 1,5 kg. Família com 5 variantes em teste, incluindo potes de 100 g.", "TESTADO EM CASA · MEDIDAS E RENDIMENTO"],
  ["Crepioca de aveia do café da manhã", "Rotina da casa: 1 ovo, 1 colher de sopa de tapioca, 3 colheres de sopa de aveia, 2 colheres de sopa de leite, sal e muçarela, sem óleo. Versão pesada entra na fila de teste para sair da colher para a grama.", "TESTADO EM CASA · A PESAR"],
  ["Massa fresca — pappardelle", "Na fila para testar, medidas precisas primeiro: 100 g de farinha por ovo, metade sêmola e metade trigo, descanso de 30 minutos e cozimento de cerca de 3 minutos.", "QUERO FAZER · MEDIDAS PRECISAS"],
  ["Pão proteico de 2 ingredientes", "Na fila para testar: formulação com 200 g de parmesão registrada com peso exato; resultado e rendimento ainda não confirmados.", "QUERO FAZER · MEDIDAS PRECISAS"],
  ["Cookie de avelã com beurre noisette", "Na fila para testar, receita em gramas: massa com 165 g de farinha, 75 g de manteiga, 45 g de açúcar mascavo, 75 g de açúcar refinado, 50 g de ovos e 150 g de gotas de chocolate; recheio e cobertura com creme de avelã e avelã tostada.", "QUERO FAZER · MEDIDAS PRECISAS"],
  ["Biscoito amanteigado com glacê", "Na fila para testar, receita em gramas: 100 g de manteiga, 150 g de açúcar, 1 ovo e 275 g de farinha sem fermento; glacê real com 200 g de açúcar de confeiteiro e 60 ml de água.", "QUERO FAZER · MEDIDAS PRECISAS"],
  ["Família Baunilha — sorvetes", "18 variantes agrupadas para testar em ordem, comparando gema, tipo de creme, glicose/estabilizante, mel e alvo de PAC. Nenhuma variante é dada como aprovada antes do teste.", "FAMÍLIA EM TESTE · 18 VARIANTES"],
  ["Famílias de sorvete em teste", "Bases neutras/gelato (8), leite condensado/nata (8), café (10), doce de leite (7), pistache (6), chocolate (5), limão (5), morango (4), manga (4) e fit/sem açúcar (16), cada família com ordem sugerida de teste.", "FAMÍLIAS EM TESTE"],
  ["Famílias de cozinha em teste", "Pães de iogurte/aveia (7), café da manhã/crepioca (4), doces rápidos (4), polvilho e queijo (3), bolos leves (3), frango principal (3), kibe (2) e butter mochi (2), agrupadas para comparar variantes parecidas.", "FAMÍLIAS EM TESTE"],
  ["Critério da casa", "Receita boa é a que dá para repetir: peso de cada ingrediente e medidas exatas vêm antes de viralização. Colher e olho ficam em segundo plano, e quantidade não lida na fonte nunca é inventada.", "CRITÉRIO · MEDIDAS EXATAS PRIMEIRO"],
];

export default function Recipes() {
  return (
    <PortalChrome active="receitas">
      <main className="site-page portal-inner-page">
        <section className="site-page-main portal-main">
          <div className="portal-page-grid">
            <div className="portal-primary-column">
              <header className="portal-page-intro"><div className="section-kicker">EXPERIMENTOS / COZINHA</div><h1>Cozinha & <em>receitas.</em></h1><p className="site-page-lead">Um caderno de formulações e preparos. Cada ficha terá ingredientes em gramas, rendimento, processo e status de teste. Não classificamos como aprovada uma receita cuja execução não foi confirmada.</p></header>
              <article className="site-page-card" style={{ marginTop: 42 }}><small>FERRAMENTA · BALANCEAMENTO</small><h2>Calculadora de balanceamento de gelato</h2><p>Formule gelato e sorvete em gramas, com e sem açúcar: PAC, POD, sólidos, SNGL e estimativa de congelamento a −12/−14/−18 °C, com coeficientes editáveis e fonte declarada de cada ingrediente.</p><a href="/receitas/balanceamento-gelato">Abrir a calculadora ↗</a></article>
              <div className="site-page-grid">{items.map(([title, description, status]) => <article className="site-page-card" key={title}><small>{status}</small><h2>{title}</h2><p>{description}</p></article>)}</div>
              <header className="portal-page-intro" style={{ marginTop: 64 }}><div className="section-kicker">DIÁRIO / RESTAURANTES</div><h2>Onde comi, <em>o que comi.</em></h2><p className="site-page-lead">Registro direto dos lugares visitados: o que pedimos, o que valeu a pena e o que incomodou. Sem nota inventada.</p></header>
              <div className="site-page-grid">
                <article className="site-page-card"><small>26/12/2026 · VILA CLEMENTINO, SÃO PAULO · COM SILVANA E CAROL</small><h2>A Libanesinha</h2><p><a href="https://www.google.com/maps/search/?api=1&query=A+Libanesinha+Rua+dos+Otonis+915+Vila+Clementino+S%C3%A3o+Paulo" target="_blank" rel="noreferrer">Rua dos Otonis, 915A (esquina com a Rua Loefgren), Vila Clementino, São Paulo ↗</a></p><p>Comemos esfiha de zaatar, torre de kibe cru, sandubanes de kibe cru, esfiha de pistache e trio de pastas. Gostamos bastante. A torre de kibe cru foi o melhor de tudo, muito saborosa; depois, a esfiha de zaatar. O sandubanes estava bom também.</p><p>Único inconveniente da casa: não tem garçom. Cada pedido é um pagamento no balcão, e como escolhemos um lugar na parte superior, foram 3 vezes descendo e subindo, tanto para pedir como para pegar.</p><blockquote className="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/p/DhIkzgfvtyZ/" data-instgrm-version="14" style={{ margin: "16px 0", maxWidth: 540, width: "100%" }}><a href="https://www.instagram.com/p/DhIkzgfvtyZ/" target="_blank" rel="noreferrer">Sandubanês de kibe cru no Instagram oficial da Libanesinha ↗</a></blockquote><script async src="https://www.instagram.com/embed.js"></script><p><small>Foto: post oficial de <a href="https://www.instagram.com/a.libanesinha/" target="_blank" rel="noreferrer">@a.libanesinha</a>, incorporado do Instagram deles.</small></p></article>
              </div>
            </div>
            <aside className="portal-aside">
              <section className="portal-aside-card"><span className="profile-index">CADERNO</span><strong className="portal-aside-stat">10</strong><h2>Preparos e famílias</h2><p>Testados em casa, fila de quero fazer com medidas precisas e famílias de variantes em teste, cada um marcado pelo seu estágio real.</p></section>
              <section className="portal-aside-card"><span className="profile-index">FICHA TÉCNICA</span><div className="portal-aside-list"><span>Ingredientes em gramas</span><span>Rendimento final</span><span>Etapas e tempos</span><span>Conservação</span><span>Status de validação</span></div></section>
              <section className="portal-aside-card"><span className="profile-index">VALIDAÇÃO</span><h2>Teste antes de aprovar</h2><p>Uma formulação discutida ou estimada não será tratada como receita testada. Resultado, rendimento e ajustes precisam ser confirmados.</p></section>
              <section className="portal-aside-card"><span className="profile-index">NAVEGAÇÃO</span><div className="portal-aside-nav"><a href="/receitas/balanceamento-gelato">Balanceamento de gelato ↗</a><a href="/ideias">Ideias e experimentos ↗</a><a href="/pesquisas">Estudos e métodos ↗</a></div></section>
            </aside>
          </div>
        </section>
      </main>
    </PortalChrome>
  );
}
