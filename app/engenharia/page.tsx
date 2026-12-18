import type { Metadata } from "next";
import Link from "next/link";
import { PortalChrome } from "../components/PortalChrome";

export const metadata: Metadata = {
  title: "Experiência Profissional | Fábio Teraoka",
  description: "Trajetória de Fábio Teraoka por empresa: engenharia e manutenção, qualidade e aeronavegabilidade/CAMO, materiais e Supply Chain, processos e gestão.",
};

type CareerItem = {
  period: string;
  role: string;
  company: string;
  detail: string;
  mark: string;
  logo?: string;
  logoAlt?: string;
};

const career: CareerItem[] = [
  { period: "Jul/2026 — atual", role: "Gerente de Qualidade e Processos", company: "Impacto Aviation", detail: "Contexto: operação aeronáutica que exige conformidade contínua. Intervenção: gestão da qualidade e de processos, com foco em compliance, auditoria, documentação técnica e melhoria dos controles. Resultado: qualidade tratada como sistema, não como inspeção no fim do processo.", mark: "IA", logo: "https://impactoaviation.com/images/logo/logo-dark.png", logoAlt: "Logotipo Impacto Aviation" },
  { period: "Jan/2025 — Mar/2026", role: "Material Logistics Manager", company: "SAS · Smart Airport Systems", detail: "Contexto: equipamentos de apoio de solo distribuídos por cerca de 22 bases no Brasil, com estoque sem controle de entrada e saída, sem localização, inventário caótico e compras emergenciais repetidas, com equipe pequena. Intervenção: criar controle e rastreabilidade dos materiais nas bases, organizar o estoque e estabilizar o abastecimento. Resultado: processo mais previsível, custos identificáveis e queda das emergências — controle primeiro, mesmo trocando o pneu com o carro andando.", mark: "SAS", logo: "https://solarimpulse.com/files/companies/logo/2019-11-01-114646/logoSmartAirportSystems.jpg", logoAlt: "Logotipo Smart Airport Systems" },
  { period: "Jul/2023 — Nov/2024", role: "Gerente de Suprimentos", company: "Helipark", detail: "Contexto: manutenção de helicópteros com sistema em implantação, estoque sem controle e localização definidos e importação sem processo estruturado. Intervenção: organizar compras nacionais e internacionais, estoque, logística e parâmetros de mínimo e máximo, coordenando equipe enxuta. Resultado: suprimentos com processo, em vez de reação a cada falta de material.", mark: "H", logo: "https://abraphe.org.br/12seminario/assets/img/helipark.png", logoAlt: "Logotipo Helipark — Carapicuíba/SP" },
  { period: "Jul/2022 — Jul/2023", role: "Gestor de Suprimentos", company: "VOAR · Táxi Aéreo", detail: "Contexto: táxi aéreo com estoque sem controle e localização, importação sem processo e ausência de mínimo e máximo. Intervenção: estruturar aquisição, recebimento, armazenagem, controle e distribuição, com equipe dividida entre compras nacionais e internacionais, estoque e logística. Resultado: abastecimento organizado para sustentar a operação, com menos compra emergencial.", mark: "VOAR", logo: "https://www.google.com/s2/favicons?domain=voar.aero&sz=128", logoAlt: "Logotipo VOAR Aviation" },
  { period: "Mar/2022 — Jul/2022", role: "Aeronavegabilidade", company: "SkyOn Aeroengineering", detail: "Consultoria técnica em aeronavegabilidade continuada (CAMO): conformidade, documentação técnica e suporte à decisão de engenharia, no padrão de rigor de quem responde pelo registro.", mark: "SKY", logo: "https://www.google.com/s2/favicons?domain=skyon.com.co&sz=128", logoAlt: "Logotipo SkyOn Aeroengineering" },
  { period: "Ago/2021 — Dez/2021", role: "Aeronavegabilidade", company: "PCA Airworthiness", detail: "Processos de aeronavegabilidade e documentação técnica: controle de registros, requisitos e conformidade regulatória.", mark: "PCA", logo: "https://www.google.com/s2/favicons?domain=pcairworthiness.com&sz=128", logoAlt: "Logotipo PCA Airworthiness" },
  { period: "Ago/2020 — Jul/2021", role: "Perito Judicial", company: "Justiça Federal", detail: "Análises e avaliações técnicas em perícias judiciais aeronáuticas — o rigor analítico de quem precisa sustentar cada conclusão com evidência.", mark: "JF" },
  { period: "Jun/2018 — Mar/2020", role: "Gerente de Engenharia", company: "Connect Cargo Linhas Aéreas", detail: "Contexto: companhia cargueira em homologação, sem setores nem processos de controle técnico. Intervenção: criar do zero os setores, métodos e processos de engenharia e controle técnico. Resultado: estrutura técnica montada para a operação nascer com controle, não para corrigir depois.", mark: "CC", logo: "https://www.google.com/s2/favicons?domain=connect-cargo.com&sz=128", logoAlt: "Logotipo Connect Cargo Linhas Aéreas — go above" },
  { period: "Fev/2012 — Fev/2018", role: "Engenheiro de Planejamento", company: "Líder Signature", detail: "Contexto: manutenção de helicópteros e aviões com paradas sem cronograma nem material garantido. Intervenção: levantamento de materiais por tarefa, mão de obra, orçamento e tempo estimado de cada parada. Resultado: parada planejada com material, custo e prazo conhecidos antes de a aeronave entrar no hangar.", mark: "LÍDER", logo: "https://thumb.wikimedia.org/wikipedia/en/thumb/3/34/L%C3%ADder_Avia%C3%A7%C3%A3o_logo.jpg/250px-L%C3%ADder_Avia%C3%A7%C3%A3o_logo.jpg", logoAlt: "Logotipo Líder Aviação" },
  { period: "Ago/2010 — Set/2011", role: "Gerente Geral de Engenharia", company: "TAM Linhas Aéreas (hoje LATAM)", detail: "Gestão geral de engenharia em companhia aérea de grande porte: coordenação das atividades técnicas, planejamento e controle de manutenção.", mark: "TAM", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/TAM_Airlines_Logo.svg/250px-TAM_Airlines_Logo.svg.png", logoAlt: "Logotipo TAM Linhas Aéreas, 2008 a 2016" },
  { period: "1999 — 2010", role: "Superintendente Técnico de Engenharia", company: "Pantanal Linhas Aéreas", detail: "Contexto: companhia regional sem controle técnico, manuais recusados pela autoridade, sem sistema, estoque ou setores estruturados. Intervenção: criação do CTM, da engenharia, de suprimentos, da qualidade e dos manuais. Resultado: a base técnica e de conformidade sobre a qual a operação pôde crescer — o caso mais completo da trajetória.", mark: "P", logo: "https://static.wikia.nocookie.net/logopedia/images/c/c4/Pantanal_Linhas_A%C3%A9reas_1993.png/revision/latest?cb=20260119013120", logoAlt: "Logotipo Pantanal Linhas Aéreas, duas setas" },
  { period: "1998 — 1999", role: "Consultor de Engenharia", company: "Vórtice Consultoria Aeronáutica", detail: "Consultoria e implantação de sistemas de controle de manutenção para operadores aeronáuticos.", mark: "V" },
  { period: "1996 — 1997", role: "Projetista Mecânico", company: "Dataregis S.A.", detail: "Desenvolvimento de projetos mecânicos em AutoCAD.", mark: "D", logo: "https://www.google.com/s2/favicons?domain=dataregis.com.br&sz=128", logoAlt: "Logotipo Dataregis" },
  { period: "1992 — 1995", role: "Técnico de Planejamento", company: "VASP", detail: "Controle técnico de manutenção, com foco em Boletins de Serviço.", mark: "VASP", logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/VASP_logo_%281985-2001%29_%28horizontal%29.svg/250px-VASP_logo_%281985-2001%29_%28horizontal%29.svg.png", logoAlt: "Logotipo VASP tradicional, 1985 a 2001" },
  { period: "1992", role: "Técnico Mecânico", company: "Metalúrgica Brasitalia", detail: "Atuação técnica em processos de fabricação.", mark: "B" },
];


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
          <p className="site-page-lead">Trajetória iniciada em 1992 e construída na combinação que é o diferencial: engenharia e manutenção, qualidade e aeronavegabilidade/CAMO, materiais e Supply Chain, processos e gestão. O fio condutor é um só — entrar em operação desorganizada, criar controle e processo, reduzir emergência e custo. Cada empresa abaixo está contada como caso: contexto, intervenção e resultado.</p>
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
                {career.map((item, index) => (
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
