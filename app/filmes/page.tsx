import { PortalChrome } from "../components/PortalChrome";

// Lista de filmes e séries/franquias que o Fabio considera que todos têm que
// assistir. Para acrescentar: copie um bloco, ajuste os campos. Sem nota
// inventada; sinopse curta e sem spoiler.
const filmes = [
  {
    titulo: "Top Gun — Ases Indomáveis",
    cartaz: "https://thumb.wikimedia.org/wikipedia/pt/thumb/6/69/Top_Gun_poster.png/250px-Top_Gun_poster.png",
    cartazFonte: "https://pt.wikipedia.org/wiki/Top_Gun_-_Ases_Indom%C3%A1veis",
    atores: "Tom Cruise (Maverick), Kelly McGillis (Charlie), Val Kilmer (Iceman), Anthony Edwards (Goose) e Tom Skerritt (Viper)",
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
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/1/18/Rocky_poster.jpg/250px-Rocky_poster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Rocky",
    atores: "Sylvester Stallone (Rocky), Talia Shire (Adrian), Carl Weathers (Apollo Creed), Burgess Meredith (Mickey), Burt Young (Paulie) e, na fase Creed, Michael B. Jordan (Adonis Creed)",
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
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d6/First_blood_poster.jpg/250px-First_blood_poster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/First_Blood",
    atores: "Sylvester Stallone (John Rambo), Richard Crenna (coronel Trautman) e Brian Dennehy (xerife Teasle)",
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
    cartaz: "https://upload.wikimedia.org/wikipedia/en/e/e2/Grease_ver2.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Grease_(film)",
    atores: "John Travolta (Danny Zuko), Olivia Newton-John (Sandy Olsson), Stockard Channing (Rizzo) e Jeff Conaway (Kenickie)",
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
  {
    titulo: "Matrix — a série",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png",
    cartazFonte: "https://en.wikipedia.org/wiki/The_Matrix",
    atores: "Keanu Reeves (Neo), Laurence Fishburne (Morpheus), Carrie-Anne Moss (Trinity), Hugo Weaving (agente Smith) e Joe Pantoliano (Cypher)",
    ano: "1999–2021",
    tipo: "Série / franquia",
    classificacao: "FICÇÃO CIENTÍFICA · AÇÃO · FIM DOS ANOS 90 · MARCO TÉCNICO E CULTURAL",
    ficha: "Criada pelas irmãs Wachowski. Com Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss e Hugo Weaving.",
    sinopse:
      "Thomas Anderson, programador de dia e hacker conhecido como Neo à noite, sente que algo está errado com o mundo. Ao conhecer Morpheus e Trinity, ele descobre que a realidade que conhece é uma simulação, a Matrix, criada para manter a humanidade sob controle, e passa a lutar ao lado dos rebeldes que tentam libertá-la, perseguidos pelos agentes do sistema, como o agente Smith.",
    porque:
      "O primeiro filme, de 1999, é o marco: juntou filosofia, artes marciais e efeitos visuais novos para a época, como o bullet time, e mudou a cara do cinema de ação e ficção científica da virada do século. A pílula vermelha, o visual de couro e óculos escuros e a pergunta “e se o mundo não for real?” entraram para a cultura popular de um jeito que dura até hoje, na era da inteligência artificial com ainda mais força.",
    temas: "Temas: realidade e simulação, liberdade, controle e destino. Impacto: referência técnica e cultural do cinema moderno.",
    ordem: [
      "Matrix (1999)",
      "Matrix Reloaded (2003)",
      "Matrix Revolutions (2003)",
      "Matrix Resurrections (2021)",
    ],
  },
  {
    titulo: "John Wick — a série",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/9/98/John_Wick_TeaserPoster.jpg/250px-John_Wick_TeaserPoster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/John_Wick_(film)",
    atores: "Keanu Reeves (John Wick), Ian McShane (Winston), Lance Reddick (Charon), Willem Dafoe (Marcus) e Michael Nyqvist (Viggo Tarasov)",
    ano: "2014–2023",
    tipo: "Série / franquia",
    classificacao: "AÇÃO · NEO-NOIR · ANOS 2010–2020 · MARCO RECENTE DO CINEMA DE AÇÃO",
    ficha: "Criada por Derek Kolstad e dirigida por Chad Stahelski. Com Keanu Reeves como John Wick.",
    sinopse:
      "John Wick é um assassino de aluguel aposentado que tentava viver em paz depois de perder a esposa. Quando criminosos invadem a casa dele e matam o cachorro que ela deixou, Wick volta ao submundo que tinha abandonado e descobre que sair dele é bem mais difícil do que entrar: cada filme amplia as regras, os hotéis, as moedas e as dívidas desse mundo de assassinos profissionais.",
    porque:
      "Marco recente do cinema de ação: coreografia de luta e tiro filmada de forma limpa, sem corte a cada segundo, com Keanu Reeves fazendo grande parte das cenas. A série resgatou o respeito pelo dublê e pela coreografia e virou referência para quase todo filme de ação que veio depois, além de criar um universo próprio reconhecível na hora.",
    temas: "Temas: luto, vingança, honra e regras do submundo. Impacto: referência de coreografia e de construção de mundo no cinema de ação atual.",
    ordem: [
      "John Wick (2014)",
      "John Wick: Um Novo Dia para Matar (Chapter 2, 2017)",
      "John Wick 3: Parabellum (2019)",
      "John Wick 4 (2023)",
    ],
  },
  {
    titulo: "O Exterminador do Futuro — a série",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/6/6d/The_Terminator.png/250px-The_Terminator.png",
    cartazFonte: "https://en.wikipedia.org/wiki/The_Terminator",
    atores: "Arnold Schwarzenegger (Exterminador), Linda Hamilton (Sarah Connor), Michael Biehn (Kyle Reese) e Paul Winfield (tenente Traxler)",
    ano: "1984–2019",
    tipo: "Série / franquia",
    classificacao: "FICÇÃO CIENTÍFICA · AÇÃO · ANOS 80 · MARCO DO GÊNERO",
    ficha: "Criada por James Cameron e Gale Anne Hurd. O primeiro filme, de 1984, é de James Cameron, com Arnold Schwarzenegger e Linda Hamilton.",
    sinopse:
      "Num futuro em que as máquinas, comandadas pela inteligência artificial Skynet, travam guerra contra a humanidade, um exterminador é enviado ao passado para matar Sarah Connor, mãe do futuro líder da resistência. Um soldado humano também volta no tempo para protegê-la. A série segue a luta para impedir, adiar ou sobreviver ao Dia do Julgamento.",
    porque:
      "Marco da ficção científica de ação: filme barato que lançou James Cameron e consolidou Schwarzenegger, e cuja ideia de máquina caçando humanos ficou ainda mais atual na era da inteligência artificial. O segundo filme, de 1991, virou referência de efeitos visuais. A frase “I'll be back” entrou para a cultura popular.",
    temas: "Temas: inteligência artificial, destino, sobrevivência e maternidade. Impacto: referência do cinema de ficção científica e de ação, preservado no registro nacional de filmes dos Estados Unidos.",
    ordem: [
      "O Exterminador do Futuro (1984)",
      "O Exterminador do Futuro 2: O Julgamento Final (1991)",
      "O Exterminador do Futuro 3: A Rebelião das Máquinas (2003)",
      "O Exterminador do Futuro: A Salvação (2009)",
      "O Exterminador do Futuro: Gênesis (2015)",
      "O Exterminador do Futuro: Destino Sombrio (2019)",
    ],
  },
  {
    titulo: "De Volta para o Futuro — a trilogia",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d2/Back_to_the_Future.jpg/250px-Back_to_the_Future.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Back_to_the_Future",
    atores: "Michael J. Fox (Marty McFly), Christopher Lloyd (Doc Brown), Lea Thompson (Lorraine), Crispin Glover (George) e Thomas F. Wilson (Biff)",
    ano: "1985–1990",
    tipo: "Trilogia",
    classificacao: "FICÇÃO CIENTÍFICA · AVENTURA · COMÉDIA · ANOS 80 · CLÁSSICO",
    ficha: "Direção de Robert Zemeckis, roteiro de Zemeckis e Bob Gale. Com Michael J. Fox e Christopher Lloyd.",
    sinopse:
      "Marty McFly, adolescente de 1985, é enviado sem querer para 1955 na máquina do tempo que o amigo cientista Doc Brown construiu num DeLorean. Lá, ele interfere sem querer no encontro dos próprios pais e precisa consertar o passado para não apagar a própria existência, enquanto tenta voltar para casa. As continuações levam a dupla ao futuro e ao Velho Oeste.",
    porque:
      "Um dos filmes mais redondos dos anos 80: roteiro amarrado, humor, aventura e o DeLorean viraram ícones. Foi a maior bilheteria de 1985, venceu Oscar e é citado entre os melhores filmes de ficção científica já feitos. É daqueles que funcionam para qualquer idade e em qualquer reprise.",
    temas: "Temas: tempo, família, escolhas e destino. Impacto: fenômeno cultural, com o DeLorean e os 88 mph reconhecidos no mundo inteiro.",
    ordem: [
      "De Volta para o Futuro (1985)",
      "De Volta para o Futuro II (1989)",
      "De Volta para o Futuro III (1990)",
    ],
  },
  {
    titulo: "Forrest Gump — O Contador de Histórias",
    cartaz: "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Forrest_Gump",
    atores: "Tom Hanks (Forrest Gump), Robin Wright (Jenny), Gary Sinise (tenente Dan), Mykelti Williamson (Bubba) e Sally Field (mãe de Forrest)",
    ano: "1994",
    tipo: "Filme",
    classificacao: "DRAMA · COMÉDIA DRAMÁTICA · ANOS 90 · CLÁSSICO MODERNO",
    ficha: "Direção de Robert Zemeckis, a partir do romance de Winston Groom. Com Tom Hanks no papel principal.",
    sinopse:
      "Forrest Gump, homem simples do Alabama, conta a própria vida sentado num banco de praça. Sem perceber a dimensão do que vive, ele atravessa décadas da história americana, do futebol universitário à Guerra do Vietnã, do pingue-pongue ao barco de camarão, sempre guiado pela lealdade a quem ama, em especial Jenny, sua amiga de infância.",
    porque:
      "Venceu seis Oscars, incluindo Melhor Filme, Direção e Ator para Tom Hanks, e virou um dos filmes mais influentes dos anos 90. Vale pela emoção sem forçar, pela trilha que resume décadas e pelas frases que todo mundo conhece. É o retrato de uma época contado por quem só queria fazer o certo.",
    temas: "Temas: inocência, amor, destino e história americana. Impacto: clássico moderno, preservado no registro nacional de filmes dos Estados Unidos.",
    ordem: null as string[] | null,
  },
  {
    titulo: "Um Sonho de Liberdade",
    cartaz: "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/The_Shawshank_Redemption",
    atores: "Tim Robbins (Andy Dufresne), Morgan Freeman (Red), Bob Gunton (diretor Norton), William Sadler, Clancy Brown e James Whitmore",
    ano: "1994",
    tipo: "Filme",
    classificacao: "DRAMA · PRISÃO · ANOS 90 · CLÁSSICO MODERNO",
    ficha: "Direção e roteiro de Frank Darabont, a partir de novela de Stephen King. Com Tim Robbins e Morgan Freeman.",
    sinopse:
      "Andy Dufresne, banqueiro condenado à prisão perpétua por um crime que diz não ter cometido, passa décadas na penitenciária de Shawshank. Lá, faz amizade com Red, preso veterano que consegue qualquer coisa lá dentro, e usa a inteligência para melhorar a vida dos presos e lidar com a corrupção do diretor, sem perder a esperança.",
    porque:
      "Fracassou na estreia e virou, pelo boca a boca e pelas reprises, um dos filmes mais amados pelo público no mundo inteiro. Vale pela história de esperança e amizade contada sem pressa, pelas atuações de Robbins e Freeman e por ser daqueles filmes que a gente termina diferente de como começou.",
    temas: "Temas: esperança, amizade, injustiça e liberdade. Impacto: referência do drama prisional e presença constante no topo das listas de favoritos do público.",
    ordem: null as string[] | null,
  },
  {
    titulo: "Clube da Luta",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fc/Fight_Club_poster.jpg/250px-Fight_Club_poster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Fight_Club",
    atores: "Brad Pitt (Tyler Durden), Edward Norton (narrador) e Helena Bonham Carter (Marla Singer)",
    ano: "1999",
    tipo: "Filme",
    classificacao: "DRAMA · SUSPENSE PSICOLÓGICO · FIM DOS ANOS 90 · CULT",
    ficha: "Direção de David Fincher, a partir do romance de Chuck Palahniuk. Com Brad Pitt, Edward Norton e Helena Bonham Carter.",
    sinopse:
      "Um funcionário de escritório insone e entediado com a vida de consumo conhece Tyler Durden, vendedor de sabão carismático e provocador. Juntos, eles criam um clube secreto em que homens comuns lutam entre si para se sentir vivos. O clube cresce, ganha regras e intenções bem maiores, e o narrador percebe que perdeu o controle do que ajudou a criar.",
    porque:
      "Polêmico na estreia, virou filme cult e um dos mais discutidos dos anos 90. Vale pela crítica ao consumismo e à masculinidade vazia, pela direção de Fincher e por ser daqueles filmes que pedem uma segunda assistida. A primeira regra todo mundo conhece, mesmo sem ter visto.",
    temas: "Temas: consumismo, identidade, masculinidade e revolta. Impacto: cult definidor da virada do século e referência de narrativa com reviravolta.",
    ordem: null as string[] | null,
  },
  {
    titulo: "Gladiador",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fb/Gladiator_%282000_film_poster%29.png/250px-Gladiator_%282000_film_poster%29.png",
    cartazFonte: "https://en.wikipedia.org/wiki/Gladiator_(2000_film)",
    atores: "Russell Crowe (Maximus), Joaquin Phoenix (Commodus), Connie Nielsen (Lucilla), Oliver Reed (Proximo), Djimon Hounsou (Juba) e Richard Harris (Marco Aurélio)",
    ano: "2000",
    tipo: "Filme",
    classificacao: "ÉPICO · AÇÃO · DRAMA HISTÓRICO · ANOS 2000 · MARCO",
    ficha: "Direção de Ridley Scott. Com Russell Crowe e Joaquin Phoenix.",
    sinopse:
      "Maximus, general romano respeitado, é traído quando Commodus, filho ambicioso do imperador Marco Aurélio, toma o poder. Reduzido a escravo e vendido como gladiador, Maximus sobe nas arenas até chegar ao Coliseu de Roma, onde a popularidade com o povo vira sua arma para enfrentar o imperador e vingar a família.",
    porque:
      "Venceu cinco Oscars, incluindo Melhor Filme e Melhor Ator para Russell Crowe, e reviveu o épico histórico no cinema moderno. Vale pelas batalhas, pela trilha de Hans Zimmer e pela história de honra e vingança contada em escala grande, do jeito que o cinema épico clássico fazia.",
    temas: "Temas: honra, vingança, poder e família. Impacto: referência do épico moderno e do filme de arena.",
    ordem: null as string[] | null,
  },
  {
    titulo: "O Senhor dos Anéis — a trilogia",
    cartaz: "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Fellowship_of_the_Ring",
    atores: "Elijah Wood (Frodo), Ian McKellen (Gandalf), Viggo Mortensen (Aragorn), Sean Astin (Sam), Orlando Bloom (Legolas), Liv Tyler (Arwen), Cate Blanchett (Galadriel), Christopher Lee (Saruman) e Andy Serkis (Gollum)",
    ano: "2001–2003",
    tipo: "Trilogia",
    classificacao: "FANTASIA ÉPICA · AVENTURA · ANOS 2000 · MARCO DO CINEMA",
    ficha: "Direção de Peter Jackson, a partir da obra de J. R. R. Tolkien. Filmada na Nova Zelândia, com Elijah Wood e Ian McKellen.",
    sinopse:
      "Na Terra-média, o hobbit Frodo Bolseiro recebe o Um Anel, artefato de poder do Senhor do Escuro Sauron, que precisa ser destruído no fogo da Montanha da Perdição. Ao lado de Gandalf, Aragorn, Legolas, Gimli, Boromir e dos amigos hobbits, Frodo atravessa um mundo em guerra, enquanto o Anel tenta corromper quem o carrega.",
    porque:
      "Marco do cinema de fantasia: três filmes filmados de uma vez, escala nunca vista no gênero e fidelidade rara à obra de Tolkien. A trilogia venceu 17 Oscars no total e mudou o que se esperava de adaptação literária e de efeitos visuais. É a referência contra a qual toda fantasia épica posterior é medida.",
    temas: "Temas: amizade, poder e corrupção, sacrifício e esperança. Impacto: um dos maiores feitos do cinema moderno e fenômeno cultural mundial.",
    ordem: [
      "O Senhor dos Anéis: A Sociedade do Anel (2001)",
      "O Senhor dos Anéis: As Duas Torres (2002)",
      "O Senhor dos Anéis: O Retorno do Rei (2003)",
    ],
  },
  {
    titulo: "Batman: O Cavaleiro das Trevas",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1c/The_Dark_Knight_%282008_film%29.jpg/250px-The_Dark_Knight_%282008_film%29.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/The_Dark_Knight",
    atores: "Christian Bale (Bruce Wayne/Batman), Heath Ledger (Coringa), Aaron Eckhart (Harvey Dent), Gary Oldman (Gordon), Michael Caine (Alfred), Maggie Gyllenhaal (Rachel) e Morgan Freeman (Lucius Fox)",
    ano: "2008",
    tipo: "Filme (trilogia de Christopher Nolan)",
    classificacao: "AÇÃO · CRIME · SUPER-HERÓI · ANOS 2000 · MARCO DO GÊNERO",
    ficha: "Direção de Christopher Nolan. Com Christian Bale e Heath Ledger, vencedor póstumo do Oscar pelo Coringa.",
    sinopse:
      "Batman, o tenente Gordon e o promotor Harvey Dent unem forças para desmontar o crime organizado de Gotham. O plano desmorona com a chegada do Coringa, criminoso anárquico que quer provar que qualquer pessoa, até o herói, pode ser levada ao caos. Dent, o rosto limpo da justiça, fica no meio dessa guerra.",
    porque:
      "Considerado um dos melhores filmes de super-herói já feitos justamente por ser, antes de tudo, um filme de crime. Vale pela atuação de Heath Ledger, pela tensão constante e por tratar moral, medo e ordem sem simplificar. Mudou o padrão do gênero e foi preservado no registro nacional de filmes dos Estados Unidos.",
    temas: "Temas: caos e ordem, moral, sacrifício e vigilância. Impacto: referência do cinema de super-herói adulto e realista.",
    ordem: [
      "Batman Begins (2005) — começo da trilogia",
      "Batman: O Cavaleiro das Trevas (2008)",
      "Batman: O Cavaleiro das Trevas Ressurge (2012)",
    ],
  },
  {
    titulo: "Mad Max — a fase Mel Gibson",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5a/MadMazAus.jpg/250px-MadMazAus.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Mad_Max_(film)",
    atores: "Mel Gibson (Max Rockatansky), Joanne Samuel (Jessie), Hugh Keays-Byrne (Toecutter) e Steve Bisley (Goose)",
    ano: "1979–1985",
    tipo: "Série / franquia",
    classificacao: "AÇÃO · DISTOPIA · PÓS-APOCALÍPTICO · ANOS 70/80 · MARCO",
    ficha: "Criada e dirigida por George Miller. Com Mel Gibson como Max Rockatansky nos três primeiros filmes.",
    sinopse:
      "Numa Austrália perto do colapso, sem lei e com falta de combustível, Max Rockatansky é um policial de estrada que perde tudo para as gangues de motoqueiros e vira um andarilho solitário do deserto. Nos filmes seguintes, ele atravessa um mundo pós-apocalíptico em que gasolina e água valem mais que ouro, sempre tentando não se envolver, e sempre se envolvendo.",
    porque:
      "Feito com orçamento mínimo, o primeiro Mad Max virou fenômeno mundial e abriu o cinema australiano para o mundo. O segundo filme é referência de perseguição de carro e criou a imagem do deserto pós-apocalíptico que o cinema copia até hoje. É a origem de tudo que a fase nova depois ampliou.",
    temas: "Temas: colapso da sociedade, sobrevivência, vingança e solidão. Impacto: referência do cinema pós-apocalíptico e de perseguição automobilística.",
    ordem: [
      "Mad Max (1979)",
      "Mad Max 2: A Caçada Continua (1981)",
      "Mad Max: Além da Cúpula do Trovão (1985)",
    ],
  },
  {
    titulo: "Mad Max — a fase nova: Estrada da Fúria e Furiosa",
    cartaz: "https://thumb.wikimedia.org/wikipedia/en/thumb/6/6e/Mad_Max_Fury_Road.jpg/250px-Mad_Max_Fury_Road.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Mad_Max:_Fury_Road",
    atores: "Tom Hardy (Max) e Charlize Theron (Furiosa) em Estrada da Fúria; Anya Taylor-Joy (Furiosa jovem), Chris Hemsworth (Dementus) e Tom Burke (Jack) em Furiosa",
    ano: "2015 · 2024",
    tipo: "Série / franquia (fase nova)",
    classificacao: "AÇÃO · PÓS-APOCALÍPTICO · ANOS 2010–2020 · MARCO DO CINEMA DE AÇÃO",
    ficha: "Direção de George Miller, o mesmo criador da fase Mel Gibson. Estrada da Fúria é de 2015; Furiosa, de 2024, conta a origem da personagem.",
    sinopse:
      "Em Estrada da Fúria, Max, prisioneiro do tirano Immortan Joe, cruza o caminho de Imperator Furiosa, que foge com as esposas do tirano num caminhão de guerra pelo deserto, perseguida por um exército inteiro. Em Furiosa, acompanhamos a personagem desde criança, arrancada de casa, até virar a guerreira que conhecemos, anos antes da fuga.",
    porque:
      "Estrada da Fúria é citado entre os maiores filmes de ação de todos os tempos: perseguição quase sem parar, efeitos práticos, carros e acrobacias reais, e venceu seis Oscars. Furiosa aprofunda esse mundo e a personagem com a mesma força visual. Juntos, mostram um diretor retomando a própria obra décadas depois e superando o original em escala.",
    temas: "Temas: liberdade, tirania, sobrevivência e redenção. Impacto: referência moderna de ação prática e de construção de mundo pós-apocalíptico.",
    ordem: [
      "Mad Max: Estrada da Fúria (2015)",
      "Furiosa: Uma Saga Mad Max (2024) — origem da Furiosa, se passa antes",
    ],
  },
  {
    titulo: "Questão de Tempo",
    cartaz: "https://upload.wikimedia.org/wikipedia/en/7/7c/About_Time_%282013_film%29_Poster.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/About_Time_(2013_film)",
    atores: "Domhnall Gleeson (Tim), Rachel McAdams (Mary), Bill Nighy (pai de Tim), Tom Hollander (Harry) e Margot Robbie (Charlotte)",
    ano: "2013",
    tipo: "Filme — o que o Fabio sempre indica",
    classificacao: "DRAMA · ROMANCE · VIAGEM NO TEMPO · ANOS 2010 · INDICAÇÃO DO FABIO",
    ficha: "Escrito e dirigido por Richard Curtis. Com Domhnall Gleeson, Rachel McAdams e Bill Nighy. Nas palavras do Fabio: “este eu sempre indico”.",
    sinopse:
      "Tim descobre, ao fazer 21 anos, que os homens da família dele conseguem voltar no tempo para momentos que já viveram. Ele decide usar o dom para melhorar a vida amorosa, muda para Londres e conhece Mary. Mas cada volta para corrigir um erro cobra um preço, e Tim aprende que nem tudo se resolve refazendo o passado.",
    porque:
      "É o filme que o Fabio sempre indica, e dá para entender: usa a viagem no tempo não como truque de ficção científica, mas para falar de família, amor e de aproveitar o dia comum. Emociona sem apelar, tem humor leve e uma relação pai e filho que fica na cabeça depois que o filme acaba.",
    temas: "Temas: tempo, família, amor e felicidade no cotidiano. Impacto: queridinho do boca a boca, daqueles que quem assiste passa a indicar também.",
    ordem: null as string[] | null,
  },
  {
    titulo: "Psicose",
    cartaz: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg/250px-Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg",
    cartazFonte: "https://en.wikipedia.org/wiki/Psycho_(1960_film)",
    atores: "Anthony Perkins (Norman Bates), Janet Leigh (Marion Crane), Vera Miles (Lila Crane), John Gavin (Sam Loomis) e Martin Balsam (detetive Arbogast)",
    ano: "1960",
    tipo: "Filme",
    classificacao: "SUSPENSE · TERROR PSICOLÓGICO · ANOS 60 · MARCO DO CINEMA",
    ficha: "Direção de Alfred Hitchcock, a partir do romance de Robert Bloch. Com Anthony Perkins e Janet Leigh, música de Bernard Herrmann.",
    sinopse:
      "Marion Crane, secretária que foge com dinheiro roubado do patrão, para numa noite de chuva no motel Bates, de beira de estrada, administrado pelo tímido Norman Bates, que vive sob a sombra da mãe doente. O desaparecimento de Marion leva a irmã, o namorado e um detetive particular a investigar o motel.",
    porque:
      "Marco do suspense e talvez o filme mais famoso de Hitchcock: filmado barato, em preto e branco, mudou o que era aceitável mostrar no cinema americano e criou a cena de chuveiro mais conhecida da história do cinema, com a música de cordas de Bernard Herrmann. É a aula definitiva de como gerar medo com montagem, som e sugestão, sem mostrar quase nada.",
    temas: "Temas: culpa, obsessão, identidade e medo. Impacto: referência do suspense e do terror psicológico, preservado no registro nacional de filmes dos Estados Unidos.",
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
                    <p><a href={filme.cartazFonte} target="_blank" rel="noreferrer"><img src={filme.cartaz} alt={`Cartaz de ${filme.titulo}`} loading="lazy" style={{ width: "100%", maxWidth: 250, height: "auto", display: "block", margin: "12px 0" }} /></a><small>Cartaz: imagem via <a href={filme.cartazFonte} target="_blank" rel="noreferrer">Wikipédia ↗</a>, direitos dos respectivos estúdios.</small></p>
                    <p><strong>{filme.tipo}.</strong> {filme.ficha}</p>
                    <p><strong>Principais atores:</strong> {filme.atores}.</p>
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
