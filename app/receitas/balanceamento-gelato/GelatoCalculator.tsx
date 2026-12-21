"use client";
import { useMemo, useRef, useState } from "react";
import styles from "./gelato.module.css";

type Ingredient = { id: string; n: string; fat: number; sol: number; msnf: number; sug: number; pac: number; pod: number; salt?: number; src: string; sugar?: number };
type Style = { n: string; fat: [number, number]; sug: [number, number]; msnf: [number, number]; sol: [number, number]; pac: [number, number]; pod: [number, number]; note: string };
type Row = { uid: number; id: string; g: number };
type Metrics = { total: number; fat: number; sol: number; msnf: number; sug: number; pac: number; pod: number; water: number; salt: number };
type Proposal = { rows: Row[]; before: Metrics; after: Metrics; warnings: string[]; flavorName: string; flavorCat: string; flavorNote: string; zero: boolean };

const INITIAL_DB: Ingredient[] = [
{id:'leite',n:'Leite integral 3%',fat:3,sol:12.4,msnf:8.7,sug:4.8,pac:4.8,pod:0.8,salt:8.7,src:'Literatura — lactose 4,8%; PAC só da lactose, sais na curva'},
{id:'leiteDesn',n:'Leite desnatado',fat:0.2,sol:9.3,msnf:9.1,sug:5,pac:5,pod:0.8,salt:9.1,src:'Literatura — composição típica'},
{id:'creme17',n:'Creme de leite 17%',fat:17,sol:24.5,msnf:7.5,sug:4.1,pac:4.1,pod:0.7,salt:7.5,src:'Estimativa pela fase não gordurosa do leite'},
{id:'creme35',n:'Creme 35% / nata',fat:35,sol:40.9,msnf:5.9,sug:3.2,pac:3.2,pod:0.5,salt:5.9,src:'Estimativa pela fase não gordurosa do leite'},
{id:'poDesn',n:'Leite em pó desnatado',fat:0.8,sol:97,msnf:95.3,sug:51,pac:51,pod:8.2,salt:95.3,src:'Literatura — lactose ~51%, proteína ~36%; confirmar rótulo'},
{id:'poInt',n:'Leite em pó integral',fat:26.8,sol:97.8,msnf:71,sug:38,pac:38,pod:6.1,salt:71,src:'Literatura — lactose ~38%; confirmar rótulo'},
{id:'acucar',n:'Açúcar (sacarose)',fat:0,sol:100,msnf:0,sug:100,pac:100,pod:100,src:'Referência PAC/POD = 100',sugar:1},
{id:'dextrose',n:'Dextrose monohidratada (comercial)',fat:0,sol:91,msnf:0,sug:91,pac:173,pod:64,src:'Literatura — seca PAC 190/POD 70; como pesada ~91% sólidos',sugar:1},
{id:'dextroseAnidra',n:'Dextrose anidra',fat:0,sol:100,msnf:0,sug:100,pac:190,pod:70,src:'Literatura — massa molar 180,2; POD tabelas 70–75',sugar:1},
{id:'glicose42',n:'Glicose 42DE em pó (95% sólidos)',fat:0,sol:95,msnf:0,sug:95,pac:76,pod:46,src:'Literatura — seca PAC ~80/POD ~48; xarope exige outro valor',sugar:1},
{id:'malto10',n:'Maltodextrina DE10',fat:0,sol:95,msnf:0,sug:95,pac:18,pod:10,src:'Literatura — PAC seco ~19; POD varia ~5–11',sugar:1},
{id:'malto18',n:'Maltodextrina DE18',fat:0,sol:95,msnf:0,sug:95,pac:33,pod:12,src:'Literatura — PAC seco ~34; POD tabelas ~12–21',sugar:1},
{id:'mel',n:'Mel',fat:0,sol:82,msnf:0,sug:78,pac:142,pod:91,src:'Calculado do perfil médio de açúcares; card divergia PAC ~110',sugar:1},
{id:'condensado',n:'Leite condensado',fat:8.5,sol:72,msnf:20,sug:66,pac:66,pod:57,salt:20,src:'Card — açúcar 55–56% + lactose 10–12%; confirmar rótulo',sugar:1},
{id:'doceDeLeite',n:'Doce de leite',fat:7.4,sol:71.3,msnf:13.5,sug:49.7,pac:53,pod:44,salt:13.5,src:'Estimativa USDA por 100 g — sacarose 41,8% + lactose 4,9% + glicose/frutose/galactose; confirmar rótulo, pois marca/receita variam',sugar:1},
{id:'eritritol',n:'Eritritol',fat:0,sol:100,msnf:0,sug:0,pac:280,pod:65,src:'Literatura — PAC teórico 280; POD 60–70; cristaliza em dose alta'},
{id:'stevia',n:'Stevia Reb A 97%',fat:0,sol:100,msnf:0,sug:0,pac:0,pod:20000,src:'Literatura — 200–300× sacarose; adotado limite conservador 200×'},
{id:'inulina',n:'Inulina nativa (DP médio ~10–12)',fat:0,sol:95,msnf:0,sug:0,pac:18,pod:10,src:'Estimativa — PAC por DP; POD ~10; grau muda muito'},
{id:'polidextrose',n:'Polidextrose',fat:0,sol:96,msnf:0,sug:0,pac:17,pod:5,src:'Estimativa — MW médio ~2000; POD fontes 5–15'},
{id:'fibraMilho',n:'Fibra solúvel de milho / dextrina resistente',fat:0,sol:95,msnf:0,sug:0,pac:25,pod:10,src:'Estimativa — Mn/DP varia; POD ~10–15'},
{id:'iogurte',n:'Iogurte grego caseiro',fat:5,sol:18,msnf:13,sug:4,pac:4,pod:0.6,salt:13,src:'Estimativa — depende da drenagem'},
{id:'soroPo',n:'Soro de leite em pó (doce)',fat:1.2,sol:96.5,msnf:0,sug:72,pac:72,pod:11.5,salt:96.5,src:'Literatura — lactose ~72%; não é SNGL de leite'},
{id:'whey',n:'Whey protein (genérico)',fat:1,sol:95,msnf:0,sug:5,pac:5,pod:0.8,salt:10,src:'Estimativa — WPC/WPI e lactose dependem do rótulo'},
{id:'gema',n:'Gema de ovo',fat:27,sol:50,msnf:0,sug:0,pac:0,pod:0,src:'Literatura — composição típica'},
{id:'cacau',n:'Cacau 100%',fat:11,sol:95,msnf:0,sug:0,pac:0,pod:0,src:'Estimativa — gordura depende do cacau'},
{id:'polpa',n:'Polpa de fruta (genérica)',fat:0,sol:12,msnf:0,sug:10,pac:12,pod:11,src:'Estimativa — varia por fruta e Brix'},
{id:'guar',n:'Goma guar',fat:0,sol:100,msnf:0,sug:0,pac:0,pod:0,src:'Card — 2–3 g/L'},
{id:'xantana',n:'Goma xantana',fat:0,sol:100,msnf:0,sug:0,pac:0,pod:0,src:'Card — 1–2 g/L'},
{id:'liga',n:'Liga neutra / estabilizante',fat:0,sol:100,msnf:0,sug:0,pac:0,pod:0,src:'Card — composição e dosagem variam'},
{id:'agua',n:'Água',fat:0,sol:0,msnf:0,sug:0,pac:0,pod:0,src:'—'},
{id:'sal',n:'Sal',fat:0,sol:100,msnf:0,sug:0,pac:1170,pod:0,src:'Teórico com dissociação; tabelas práticas podem usar ~585'},
{id:'baunilha',n:'Baunilha (pasta/extrato)',fat:0,sol:30,msnf:0,sug:10,pac:10,pod:10,src:'Estimativa — confirmar produto'},
{id:'cafe',n:'Café solúvel / extrato concentrado',fat:0,sol:95,msnf:0,sug:0,pac:0,pod:0,src:'Estimativa genérica — concentração e sólidos dependem do produto; confirmar rótulo/preparo'},
{id:'pistache',n:'Pasta de pistache (sem açúcar)',fat:50,sol:97,msnf:0,sug:8,pac:8,pod:1,src:'Estimativa genérica de pasta integral sem açúcar — gordura/açúcar variam muito; confirmar rótulo'},
{id:'avela',n:'Pasta de avelã (sem açúcar)',fat:60,sol:97,msnf:0,sug:5,pac:5,pod:1,src:'Estimativa genérica — pasta integral; se for creme de avelã adoçado, açúcar/gordura mudam muito; confirmar rótulo'},
{id:'matcha',n:'Matcha em pó',fat:5,sol:95,msnf:0,sug:0,pac:0,pod:0,src:'Estimativa genérica — grau e mistura com açúcar variam; confirmar rótulo'},
{id:'acai',n:'Polpa de açaí (sem açúcar)',fat:5,sol:14,msnf:0,sug:2,pac:3,pod:2,src:'Estimativa genérica — polpa integral sem açúcar; adoçada/xarope exige outro coeficiente; confirmar rótulo/Brix'},
{id:'cana',n:'Caldo de cana',fat:0,sol:20,msnf:0,sug:18,pac:20,pod:18,src:'Estimativa genérica — Brix do caldo varia; confirmar Brix',sugar:1},
{id:'coco',n:'Coco ralado seco',fat:65,sol:97,msnf:0,sug:7,pac:7,pod:5,src:'Estimativa genérica — coco seco sem açúcar; adoçado muda açúcar; confirmar rótulo'},
{id:'amendoim',n:'Pasta de amendoim integral',fat:50,sol:98,msnf:0,sug:4,pac:4,pod:2,src:'Estimativa genérica — integral sem açúcar; confirmar rótulo'},
{id:'limao',n:'Suco de limão siciliano',fat:0,sol:9,msnf:0,sug:3,pac:5,pod:3,src:'Estimativa genérica — acidez/Brix variam; confirmar no preparo'},
{id:'chocBranco',n:'Chocolate branco',fat:32,sol:99,msnf:12,sug:55,pac:58,pod:52,salt:12,src:'Estimativa genérica — cacau/leite/açúcar variam por marca; confirmar rótulo',sugar:1},
{id:'caramelo',n:'Caramelo (molho)',fat:5,sol:75,msnf:5,sug:62,pac:68,pod:58,salt:5,src:'Estimativa genérica — ponto e creme variam; confirmar receita/rótulo',sugar:1}];
type Flavor = { id: string; n: string; cat: string; ingredient: string; grams: number; variants?: number; note: string };
// Catálogo extraído dos cards/famílias de sorvete do Cérebro (155 cards, 141 fórmulas, 20 famílias).
// variants = nº de variantes da família nos cards, quando conhecido. Quantidade inicial é ponto de partida editável.
const FLAVORS: Flavor[] = [
  // Clássicos
  { id:'baunilha', n:'Baunilha', cat:'Clássicos', ingredient:'baunilha', grams:10, variants:18, note:'Maior família dos cards (italiano/argentino/americano/EOS3). Pouca massa; a base fecha quase tudo.' },
  { id:'chocolate', n:'Chocolate / cacau', cat:'Clássicos', ingredient:'cacau', grams:50, variants:5, note:'Inclui intenso com/sem leite e argentino nos cards. Cacau não adoça.' },
  { id:'chocolate-branco', n:'Chocolate branco', cat:'Clássicos', ingredient:'chocBranco', grams:120, note:'Card EOS3 creme/chocolate branco. Já traz açúcar e gordura.' },
  { id:'pistache', n:'Pistache', cat:'Clássicos', ingredient:'pistache', grams:100, variants:6, note:'Pasta integral traz bastante gordura; confira se a sua tem açúcar.' },
  { id:'doce-de-leite', n:'Doce de leite', cat:'Clássicos', ingredient:'doceDeLeite', grams:240, variants:7, note:'Sabor principal também adoça e traz sólidos/gordura.' },
  { id:'cafe', n:'Café', cat:'Clássicos', ingredient:'cafe', grams:18, variants:10, note:'Família café/cappuccino dos cards. Ajuste pela intensidade do café usado.' },
  { id:'cappuccino', n:'Cappuccino', cat:'Clássicos', ingredient:'cafe', grams:15, note:'Subgrupo da família café (inclui versão com doce de leite nos cards).' },
  { id:'avela', n:'Avelã', cat:'Clássicos', ingredient:'avela', grams:100, variants:2, note:'Cards com e sem gema. Pasta adoçada muda tudo: confira o rótulo.' },
  { id:'creme-gema', n:'Creme / gema', cat:'Clássicos', ingredient:'gema', grams:80, variants:4, note:'Família creme/pâtissière dos cards.' },
  { id:'caramelo-salgado', n:'Caramelo salgado', cat:'Clássicos', ingredient:'caramelo', grams:150, note:'Card sobre base pâtissière. Sal a gosto, fora do cálculo fino.' },
  { id:'matcha', n:'Matcha', cat:'Clássicos', ingredient:'matcha', grams:25, note:'Card matcha 1500 g e limão+matcha nos cards.' },
  { id:'coco', n:'Coco', cat:'Clássicos', ingredient:'coco', grams:80, note:'Argentino de coco nos cards (80 g na base de 1500 g).' },
  { id:'amendoim', n:'Amendoim', cat:'Clássicos', ingredient:'amendoim', grams:90, note:'Argentino de amendoim nos cards (90 g na base de 1500 g).' },
  { id:'mel-nozes', n:'Mel e nozes', cat:'Clássicos', ingredient:'mel', grams:100, note:'Argentino mel+nozes nos cards; nozes picadas entram como inclusão.' },
  { id:'lavanda-mel', n:'Lavanda com mel', cat:'Clássicos', ingredient:'mel', grams:100, note:'Sabor único dos cards; lavanda é infusão, fora da massa calculada.' },
  // Frutas e sorbets
  { id:'morango', n:'Morango', cat:'Frutas e sorbets', ingredient:'polpa', grams:300, variants:4, note:'Polpa genérica; fruta e Brix mudam açúcar e água.' },
  { id:'manga', n:'Manga', cat:'Frutas e sorbets', ingredient:'polpa', grams:300, variants:4, note:'Polpa genérica; confirme Brix da manga/polpa.' },
  { id:'limao-siciliano', n:'Limão siciliano', cat:'Frutas e sorbets', ingredient:'limao', grams:90, variants:5, note:'Família limão (e matcha) dos cards; suco ~90 g no argentino.' },
  { id:'limao-matcha', n:'Limão + matcha', cat:'Frutas e sorbets', ingredient:'limao', grams:80, note:'Híbrido dos cards; matcha ~15–25 g a gosto, ajuste na fórmula.' },
  { id:'abacaxi', n:'Abacaxi', cat:'Frutas e sorbets', ingredient:'polpa', grams:300, variants:2, note:'Polpa genérica; acidez/Brix variam.' },
  { id:'acai', n:'Açaí', cat:'Frutas e sorbets', ingredient:'acai', grams:350, variants:2, note:'Polpa sem açúcar estimada; adoçada exige outro coeficiente.' },
  { id:'maracuja', n:'Maracujá', cat:'Frutas e sorbets', ingredient:'polpa', grams:200, note:'Argentino de maracujá nos cards; polpa genérica, Brix/acidez variam.' },
  { id:'frutas-vermelhas', n:'Frutas vermelhas', cat:'Frutas e sorbets', ingredient:'polpa', grams:150, note:'Argentino frutas vermelhas 120 g/1500 g nos cards.' },
  { id:'banana-canela', n:'Banana com canela', cat:'Frutas e sorbets', ingredient:'polpa', grams:150, note:'Argentino banana 100 g + canela nos cards; polpa genérica.' },
  { id:'laranja-gengibre', n:'Laranja com gengibre', cat:'Frutas e sorbets', ingredient:'polpa', grams:200, note:'Argentino laranja+gengibre nos cards; polpa/suco genérico.' },
  { id:'pessego', n:'Pêssego', cat:'Frutas e sorbets', ingredient:'polpa', grams:300, note:'Card pêssego com leite condensado; polpa genérica.' },
  { id:'melona', n:'Melona (melão)', cat:'Frutas e sorbets', ingredient:'polpa', grams:300, note:'Cards melona com leite e sorbet; polpa genérica.' },
  { id:'groselha', n:'Groselha', cat:'Frutas e sorbets', ingredient:'polpa', grams:200, note:'Cards groselha com leite e sorbet; xarope adoçado muda açúcar.' },
  { id:'ponkan', n:'Ponkan', cat:'Frutas e sorbets', ingredient:'polpa', grams:250, note:'Cards ponkan sorbet e com leite; polpa/suco genérico.' },
  { id:'cana', n:'Cana-de-açúcar', cat:'Frutas e sorbets', ingredient:'cana', grams:600, variants:8, note:'Família cana/sorbet de cana. Caldo é a base; Brix manda no açúcar.' },
  { id:'sorbet-fruta', n:'Sorbet de fruta (genérico)', cat:'Frutas e sorbets', ingredient:'polpa', grams:500, variants:5, note:'Família sorbet de frutas dos cards. Use estilo Sorbet.' },
  // Bases e estilos
  { id:'base-neutra', n:'Base neutra / gelato', cat:'Bases e estilos', ingredient:'baunilha', grams:5, variants:8, note:'Bases neutras/caldas-base dos cards, para saborizar depois.' },
  { id:'leite-condensado', n:'Leite condensado / nata', cat:'Bases e estilos', ingredient:'condensado', grams:240, variants:8, note:'Bases condensado/nata e base argentina dos cards.' },
  { id:'argentino', n:'Argentino (base + sabor)', cat:'Bases e estilos', ingredient:'condensado', grams:320, variants:7, note:'Sabores sobre a base argentina; troque o sabor principal conforme a adição.' },
  { id:'soft', n:"Soft estilo McDonald's", cat:'Bases e estilos', ingredient:'condensado', grams:200, variants:5, note:'Família soft dos cards, incl. EOS3 1200 g.' },
  { id:'brigatta', n:'Brigatta (calda comercial)', cat:'Bases e estilos', ingredient:'baunilha', grams:5, variants:6, note:'Calda comercial + sabor dos cards; PAC da fonte é contraditório, confira.' },
  { id:'mel', n:'Mel', cat:'Bases e estilos', ingredient:'mel', grams:100, note:'Mel adoça e baixa o congelamento mais que açúcar comum.' },
  // Fit / sem açúcar
  { id:'iogurte', n:'Iogurte grego', cat:'Fit / sem açúcar', ingredient:'iogurte', grams:300, variants:16, note:'Família fit/iogurte/whey dos cards. Depende da drenagem.' },
  { id:'frozen-yogurt', n:'Frozen yogurt zero', cat:'Fit / sem açúcar', ingredient:'iogurte', grams:400, note:'Card frozen yogurt zero. Use modo sem açúcar.' },
  { id:'whey-baunilha', n:'Whey baunilha zero', cat:'Fit / sem açúcar', ingredient:'whey', grams:60, note:'Cards whey/zero. Use modo sem açúcar e confira o rótulo do whey.' },
  { id:'chocolate-whey', n:'Chocolate whey fit', cat:'Fit / sem açúcar', ingredient:'cacau', grams:40, note:'Card fit chocolate whey; whey entra pela despensa.' },
  { id:'cookies-cream', n:'Cookies & cream fit', cat:'Fit / sem açúcar', ingredient:'baunilha', grams:10, note:'Card fit cookies & cream; biscoito é inclusão, fora da massa.' },
  { id:'baunilha-zero', n:'Baunilha zero / ultra-low', cat:'Fit / sem açúcar', ingredient:'baunilha', grams:10, note:'Cards zero/ultra-low/diet. Use modo sem açúcar.' },
  // Especiais dos cards
  { id:'smores', n:"S'mores", cat:'Especiais dos cards', ingredient:'cacau', grams:40, note:'Especial único 1200 g dos cards; marshmallow/biscoito são inclusões.' },
  { id:'pipoca', n:'Pipoca', cat:'Especiais dos cards', ingredient:'baunilha', grams:5, note:'Cards pipoca Brigatta/EOS3; pipoca é infusão/inclusão.' },
  { id:'japones', n:'Japonês que não derrete', cat:'Especiais dos cards', ingredient:'baunilha', grams:10, note:'Especial único dos cards (1500 g e EOS3 1200 g).' },
];
const FLAVOR_CATS = [...new Set(FLAVORS.map((f) => f.cat))];
const PANTRY_IDS = ['leite','leiteDesn','creme17','creme35','poDesn','poInt','acucar','dextrose','dextroseAnidra','glicose42','malto10','malto18','eritritol','stevia','inulina','polidextrose','fibraMilho','soroPo','whey','gema','guar','xantana','liga','agua','sal'];
const STYLES: Record<string, Style> = {
 gelato:{n:'Gelato (card 06/02/2025)',fat:[5,8],sug:[16,22],msnf:[9,12],sol:[38,44],pac:[240,280],pod:[130,180],note:'Gordura 5–8%, açúcar 16–22%, SNGL 9–12%, sólidos 38–44%, PAC 240–280, POD 130–180.'},
 gelato1012:{n:'Gelato gordura 10–12% (alvo do Fabio)',fat:[10,12],sug:[16,22],msnf:[9,12],sol:[38,44],pac:[240,280],pod:[130,180],note:'Mesmas faixas do gelato, gordura no alvo 10–12% pedido numa etapa dos estudos.'},
 sorvete:{n:'Sorvete (card 06/02/2025)',fat:[10,16],sug:[14,18],msnf:[9,12],sol:[36,42],pac:[210,260],pod:[100,150],note:'Gordura 10–16%, açúcar 14–18%, SNGL 9–12%, sólidos 36–42%, PAC 210–260, POD 100–150.'},
 sorbet:{n:'Sorbet (card + literatura)',fat:[0,1],sug:[20,30],msnf:[0,2],sol:[30,35],pac:[220,340],pod:[200,270],note:'Card: PAC 220–260/POD 240–270. Literatura diverge: PAC até 280–340 conforme temperatura; POD 200–260.'},
 eos3:{n:'EOS3 / freezer caseiro (card)',fat:[6,8],sug:[14,22],msnf:[9,12],sol:[35,40],pac:[240,280],pod:[130,180],note:'Gordura 6–8%, sólidos 35–40%, proteína 3–4% (card). PAC/POD na escala sacarose=100.'},
 gelatoLit:{n:'Gelato (referência literatura)',fat:[6,10],sug:[16,22],msnf:[8,11],sol:[32,42],pac:[220,300],pod:[140,200],note:'Síntese Carpigiani/escolas: gordura 6–10%, açúcares 16–22%, SNGL 8–11%, sólidos 32–42%; PAC/POD variam com temperatura e fonte.'},
 zero:{n:'Sem açúcar (referência gelato)',fat:[5,12],sug:[0,8],msnf:[9,14],sol:[35,44],pac:[240,280],pod:[130,180],note:'Sem faixa própria nos cards. Açúcares aqui = lactose/fruta residual, não açúcar adicionado.'}};
const PRESETS: Record<string, [string, number][]> = {
 'Base gelato 942 g (card)':[['leite',500],['creme17',150],['acucar',100],['dextrose',80],['poDesn',60],['guar',2],['agua',50]],
 'Base sem açúcar c/ fibras 1103 g (card)':[['leite',620],['creme35',160],['poInt',70],['inulina',80],['polidextrose',60],['fibraMilho',40],['eritritol',70],['stevia',0.15],['guar',2],['xantana',1.2]],
 'Baunilha zero EOS3 1151 g (card)':[['leiteDesn',750],['creme35',80],['inulina',90],['polidextrose',70],['poDesn',60],['eritritol',90],['stevia',0.12],['guar',1.8],['xantana',1.2],['baunilha',8]],
 'Base fit baunilha 1040 g (card)':[['leite',650],['iogurte',250],['poDesn',40],['eritritol',35],['dextrose',20],['glicose42',20],['inulina',15],['liga',4],['baunilha',5],['sal',1]]};
const SUCROSE_FPD: [number, number][] = [[0,0],[3,.18],[6,.35],[9,.53],[12,.72],[15,.90],[18,1.08],[21,1.27],[24,1.47],[27,1.67],[30,1.88],[33,2.09],[36,2.32],[39,2.43],[42,2.66],[45,2.89],[48,3.13],[51,3.36],[54,3.60],[57,3.72],[60,3.85],[63,4.10],[66,4.33],[69,4.54],[72,4.77],[75,5.01],[78,5.26],[81,5.52],[84,5.79],[87,6.06],[90,6.34],[93,6.63],[96,6.93],[99,7.23],[102,7.55],[105,7.86],[108,8.19],[111,8.52],[114,8.86],[117,8.86],[120,8.92],[150,11.3],[180,13.68]];

const fmt = (v: number, d = 1) => v.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
const label = (s: string) => s.replace(/ \(card[^)]*\)/g, "").replace(/^Card/, "Estudos próprios").replace(/dos cards/g, "dos estudos").replace(/nos cards/g, "nos estudos").replace(/do card/g, "do estudo").replace(/Card:/g, "Estudo:");

function sucroseFPD(x: number): number {
  if (x <= 0) return 0;
  for (let i = 1; i < SUCROSE_FPD.length; i++) {
    const [a, fa] = SUCROSE_FPD[i - 1], [b, fb] = SUCROSE_FPD[i];
    if (x <= b) return fa + (fb - fa) * (x - a) / (b - a);
  }
  const [a, fa] = SUCROSE_FPD[SUCROSE_FPD.length - 2], [b, fb] = SUCROSE_FPD[SUCROSE_FPD.length - 1];
  return fb + (fb - fa) / (b - a) * (x - b);
}
function cls(v: number, [a, b]: [number, number], s: typeof styles) {
  if (v >= a && v <= b) return s.ok;
  const m = (b - a) * 0.25 || 1;
  return v >= a - m && v <= b + m ? s.warn : s.bad;
}

function calcMetrics(rows: Row[], db: Ingredient[]): Metrics {
  const byId = (id: string) => db.find((d) => d.id === id) as Ingredient;
  const total = rows.reduce((sum, r) => sum + r.g, 0);
  const kg = total / 1000 || 1;
  const sum = (f: (d: Ingredient) => number) => rows.reduce((acc, r) => acc + r.g * f(byId(r.id)) / 100, 0);
  return { total, fat: sum((d) => d.fat) / kg / 10, sol: sum((d) => d.sol) / kg / 10, msnf: sum((d) => d.msnf) / kg / 10,
    sug: sum((d) => d.sug) / kg / 10, pac: sum((d) => d.pac) / kg, pod: sum((d) => d.pod) / kg,
    water: 100 - sum((d) => d.sol) / kg / 10, salt: sum((d) => d.salt || 0) / kg / 10 };
}

export default function GelatoCalculator() {
  const uidRef = useRef(100);
  const mk = (pairs: [string, number][]): Row[] => pairs.map(([id, g]) => ({ uid: uidRef.current++, id, g }));
  const [db, setDb] = useState<Ingredient[]>(INITIAL_DB);
  const [recipe, setRecipe] = useState<Row[]>(() => mk(PRESETS[Object.keys(PRESETS)[0]]));
  const [styleKey, setStyleKey] = useState("eos3");
  const [zero, setZero] = useState(false);
  const [addId, setAddId] = useState(INITIAL_DB[0].id);
  const [convG, setConvG] = useState(180);
  const [convOut, setConvOut] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedRecipe, setCopiedRecipe] = useState(false);
  const [flavorKey, setFlavorKey] = useState(FLAVORS[0].id);
  const [flavorId, setFlavorId] = useState(FLAVORS[0].ingredient);
  const [flavorG, setFlavorG] = useState(FLAVORS[0].grams);
  const [pantry, setPantry] = useState<Record<string, boolean>>(() => Object.fromEntries(PANTRY_IDS.map((id) => [id, true])));
  const [targetG, setTargetG] = useState(1200);
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [proposalError, setProposalError] = useState("");
  const byId = (id: string) => db.find((d) => d.id === id) as Ingredient;

  const c = useMemo(() => calcMetrics(recipe, db), [recipe, db]);

  const fr = useMemo(() => {
    const se = c.pac / 10, w = Math.max(c.water, 1);
    const fpd = (f: number) => sucroseFPD(se * 100 / (w * (1 - f))) + c.salt * 2.37 / (w * (1 - f));
    const frozenAt = (t: number) => {
      if (fpd(0) >= -t) return 0;
      let lo = 0, hi = 0.98;
      for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (fpd(mid) < -t) lo = mid; else hi = mid; }
      return (lo + hi) / 2 * 100;
    };
    return { initial: -fpd(0), f12: frozenAt(-12), f14: frozenAt(-14), f18: frozenAt(-18) };
  }, [c]);

  const st = STYLES[styleKey];
  const sugarItems = recipe.filter((r) => byId(r.id).sugar && r.g > 0).map((r) => byId(r.id).n);
  const eritG = recipe.filter((r) => r.id === "eritritol").reduce((a, r) => a + r.g, 0) / (c.total / 1000 || 1);
  const warns: string[] = [];
  if (zero) warns.push(sugarItems.length ? "Modo sem açúcar: ainda há açúcar adicionado em " + sugarItems.join(", ") + "." : "Modo sem açúcar: nenhum açúcar adicionado. A lactose do leite continua contando nos açúcares.");
  if (eritG > 80) warns.push("Eritritol " + fmt(eritG, 0) + " g/kg: risco de cristalização; o PAC 280 pode superestimar a maciez.");
  if (c.msnf * 0.545 / Math.max(c.water, 1) * 100 > 10) warns.push("Lactose estimada acima de 10% da água: risco de arenosidade.");

  const metrics: [string, string, string?][] = [
    ["Peso total", fmt(c.total, 0) + " g"], ["Gordura", fmt(c.fat) + "%", cls(c.fat, st.fat, styles)],
    ["Sólidos totais", fmt(c.sol) + "%", cls(c.sol, st.sol, styles)], ["SNGL / MSNF", fmt(c.msnf) + "%", cls(c.msnf, st.msnf, styles)],
    ["Açúcares totais", fmt(c.sug) + "%", cls(c.sug, st.sug, styles)], ["Água", fmt(c.water) + "%"],
    ["PAC", fmt(c.pac, 0), cls(c.pac, st.pac, styles)], ["POD", fmt(c.pod, 0), cls(c.pod, st.pod, styles)],
    ["Início de congelamento est.", fmt(fr.initial) + " °C"], ["Água congelada a −12 °C", fmt(fr.f12, 0) + "%"],
    ["Água congelada a −14 °C", fmt(fr.f14, 0) + "%"], ["Água congelada a −18 °C", fmt(fr.f18, 0) + "%"],
  ];
  const subs: [string, string][] = [
    ["eritritol", "Segura o PAC com pouco peso; doçura menor e sólidos caem se trocar 1:1."],
    ["stevia", "Repõe doçura sem peso nem sólidos: sozinha, o gelato congela duro."],
    ["inulina", "Repõe sólidos e corpo; quase não adoça nem baixa o congelamento."],
    ["polidextrose", "Repõe sólidos com pouco PAC/POD; confirmar coeficiente."],
    ["fibraMilho", "Idem polidextrose; confirmar coeficiente."],
  ];


  const calculateProposal = () => {
    setProposalError("");
    const target = targetG || 0;
    const fixedFlavor = flavorG || 0;
    if (target < 100 || fixedFlavor <= 0 || fixedFlavor >= target) {
      setProposal(null);
      setProposalError("Informe peso total de pelo menos 100 g e quantidade do sabor maior que zero e menor que o total.");
      return;
    }
    const boundFrac: Record<string, [number, number]> = {
      leite: [0, .8], leiteDesn: [0, .8], creme17: [0, .35], creme35: [0, .35], poDesn: [0, .12], poInt: [0, .1],
      acucar: [0, .22], dextrose: [0, .12], dextroseAnidra: [0, .12], glicose42: [0, .1], malto10: [0, .1], malto18: [0, .1],
      inulina: [0, .08], polidextrose: [0, .08], fibraMilho: [0, .08], eritritol: [0, .1], stevia: [0, .001],
      soroPo: [0, .08], whey: [0, .05], gema: [0, .08],
      guar: [0, .003], xantana: [0, .003], liga: [0, .006], agua: [0, .35], sal: [0, .0015],
    };
    const currentMap = new Map<string, number>();
    recipe.forEach((r) => currentMap.set(r.id, (currentMap.get(r.id) || 0) + r.g));
    const adjustable = Object.keys(boundFrac).filter((id) => {
      if (id === flavorId) return false;
      if (!pantry[id]) return false;
      const d = byId(id);
      if (zero && d.sugar) return false;
      return true;
    });
    // A proposta usa só o sabor escolhido + ingredientes marcados em “O que eu tenho”.
    // Ingredientes da fórmula manual fora da despensa não são mantidos escondidos.
    const fixedRows: Row[] = [];
    const fixedTotal = fixedRows.reduce((sum, r) => sum + r.g, 0);
    const adjustableTarget = target - fixedFlavor - fixedTotal;
    if (adjustableTarget <= 0) {
      setProposal(null);
      setProposalError("Sabor fixo + ingredientes não ajustáveis já atingem ou passam do peso total. Aumente o total ou reduza o sabor.");
      return;
    }
    const amounts: Record<string, number> = {};
    adjustable.forEach((id) => { amounts[id] = currentMap.get(id) || 0; });
    const adjustableSum = adjustable.reduce((sum, id) => sum + amounts[id], 0);
    if (adjustableSum > 0) {
      adjustable.forEach((id) => { amounts[id] *= adjustableTarget / adjustableSum; });
    } else {
      const seed: Record<string, number> = { leite: .55, creme17: .15, acucar: .1, dextrose: .05, poDesn: .05, guar: .002, agua: .098 };
      adjustable.forEach((id) => { amounts[id] = (seed[id] || 0) * adjustableTarget; });
    }
    const bounds: Record<string, [number, number]> = {};
    adjustable.forEach((id) => {
      bounds[id] = [boundFrac[id][0] * target, boundFrac[id][1] * target];
      amounts[id] = Math.min(bounds[id][1], Math.max(bounds[id][0], amounts[id]));
    });
    const repairTotal = () => {
      for (let pass = 0; pass < 20; pass++) {
        const diff = adjustableTarget - adjustable.reduce((sum, id) => sum + amounts[id], 0);
        if (Math.abs(diff) < .001) return;
        let moved = false;
        for (const id of ["leite", "leiteDesn", "agua", "creme17", "creme35", ...adjustable]) {
          if (!adjustable.includes(id)) continue;
          const next = Math.min(bounds[id][1], Math.max(bounds[id][0], amounts[id] + diff));
          if (Math.abs(next - amounts[id]) > .0001) { amounts[id] = next; moved = true; break; }
        }
        if (!moved) return;
      }
    };
    repairTotal();
    const filled = adjustable.reduce((sum, id) => sum + amounts[id], 0);
    if (Math.abs(filled - adjustableTarget) > 1) {
      setProposal(null);
      setProposalError("Com o que está marcado em “O que eu tenho” não dá para fechar o peso total sem passar dos limites seguros de cada ingrediente. Falta principalmente uma fonte de volume/líquido (leite, leite desnatado ou água) ou é preciso reduzir o total/sabor. Nenhum ingrediente desmarcado foi incluído.");
      return;
    }
    const original = { ...amounts };
    const metricKeys = ["fat", "sol", "msnf", "sug", "pac", "pod"] as const;
    const ranges = metricKeys.map((k) => st[k]);
    const weights = [3, 2, 2, 2, 3, 3];
    const coeff = (id: string) => {
      const d = byId(id), kg = target / 1000;
      return [d.fat / 100 / kg / 10, d.sol / 100 / kg / 10, d.msnf / 100 / kg / 10, d.sug / 100 / kg / 10, d.pac / 100 / kg, d.pod / 100 / kg];
    };
    const coeffs: Record<string, number[]> = {};
    [...adjustable, flavorId, ...fixedRows.map((r) => r.id)].forEach((id) => { coeffs[id] = coeff(id); });
    const metricVector = [0, 0, 0, 0, 0, 0];
    const addToVector = (id: string, g: number) => coeffs[id].forEach((v, k) => { metricVector[k] += g * v; });
    adjustable.forEach((id) => addToVector(id, amounts[id]));
    addToVector(flavorId, fixedFlavor);
    fixedRows.forEach((r) => addToVector(r.id, r.g));
    const objective = (m: number[], trial: Record<string, number>) => {
      let score = 0;
      ranges.forEach(([a, b], k) => {
        const width = b - a || 1;
        const outside = Math.max(a - m[k], 0, m[k] - b);
        score += weights[k] * Math.pow(outside / width, 2) * 1000 + .05 * Math.pow((m[k] - (a + b) / 2) / width, 2);
      });
      adjustable.forEach((id) => {
        const penalty = original[id] > 0 ? 2e-6 : 8e-4;
        score += penalty * Math.pow((trial[id] - original[id]) * 1000 / target, 2);
      });
      return score;
    };
    for (let iteration = 0; iteration < 180; iteration++) {
      const currentScore = objective(metricVector, amounts);
      let bestScore = currentScore;
      let move: [string, string, number] | null = null;
      for (const i of adjustable) {
        for (const j of adjustable) {
          if (i === j) continue;
          const maxDelta = Math.min(amounts[j] - bounds[j][0], bounds[i][1] - amounts[i]);
          if (maxDelta <= 1e-9) continue;
          const valueAt = (delta: number) => {
            const m = metricVector.map((v, k) => v + delta * (coeffs[i][k] - coeffs[j][k]));
            return objective(m, { ...amounts, [i]: amounts[i] + delta, [j]: amounts[j] - delta });
          };
          let lo = 0, hi = maxDelta;
          for (let q = 0; q < 18; q++) {
            const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
            if (valueAt(m1) < valueAt(m2)) hi = m2; else lo = m1;
          }
          const delta = (lo + hi) / 2;
          const score = valueAt(delta);
          if (score < bestScore - 1e-10) { bestScore = score; move = [i, j, delta]; }
        }
      }
      if (!move) break;
      const [i, j, delta] = move;
      amounts[i] += delta;
      amounts[j] -= delta;
      metricVector.forEach((_, k) => { metricVector[k] += delta * (coeffs[i][k] - coeffs[j][k]); });
    }
    adjustable.forEach((id) => { amounts[id] = Math.round(amounts[id] * (id === "stevia" ? 100 : 10)) / (id === "stevia" ? 100 : 10); });
    repairTotal();
    const rows: Row[] = [
      { uid: uidRef.current++, id: flavorId, g: Math.round(fixedFlavor * 10) / 10 },
      ...adjustable.filter((id) => amounts[id] >= .05).map((id) => ({ uid: uidRef.current++, id, g: Math.round(amounts[id] * (id === "stevia" ? 100 : 10)) / (id === "stevia" ? 100 : 10) })),
      ...fixedRows,
    ];
    const after = calcMetrics(rows, db);
    const labels: Record<string, string> = { fat: "Gordura", sol: "Sólidos", msnf: "SNGL", sug: "Açúcares", pac: "PAC", pod: "POD" };
    const proposalWarnings: string[] = [];
    metricKeys.forEach((k) => {
      const [a, b] = st[k];
      // Tolerância de arredondamento: valor a centésimos do limite não é "fora"
      // (ex.: 22,04% exibe 22,0 e não deve gerar aviso contraditório).
      const tol = k === "pac" || k === "pod" ? 0.5 : 0.05;
      if (after[k] < a - tol || after[k] > b + tol) proposalWarnings.push(labels[k] + " ficou em " + fmt(after[k], k === "pac" || k === "pod" ? 0 : 1) + ", fora da faixa " + fmt(a, 0) + "–" + fmt(b, 0) + " do estilo.");
    });
    if (zero && byId(flavorId).sugar) proposalWarnings.push("O sabor fixado contém açúcar adicionado; no modo sem açúcar ele continua contando como açúcar.");
    const has = (...ids: string[]) => ids.some((id) => pantry[id] || id === flavorId);
    if (proposalWarnings.length) {
      if (!has("leite", "leiteDesn", "agua")) proposalWarnings.push("Na despensa falta líquido/volume: leite, leite desnatado ou água.");
      if (!has("creme17", "creme35", "poInt", "gema")) proposalWarnings.push("Na despensa falta fonte de gordura: creme, leite em pó integral ou gema.");
      if (!has("acucar", "dextrose", "dextroseAnidra", "glicose42", "mel", "condensado", "doceDeLeite", "eritritol")) proposalWarnings.push("Na despensa falta fonte para PAC/doçura: açúcar, dextrose, glicose ou eritritol.");
      if (!has("poDesn", "poInt", "soroPo", "inulina", "polidextrose", "fibraMilho")) proposalWarnings.push("Na despensa falta fonte de sólidos/SNGL: leite em pó, soro em pó ou fibras.");
      if (!has("guar", "xantana", "liga")) proposalWarnings.push("Na despensa falta estabilizante: goma guar, xantana ou liga neutra.");
    }
    const chosenFlavor = FLAVORS.find((f) => f.id === flavorKey);
    setCopiedRecipe(false);
    setProposal({ rows, before: c, after, warnings: proposalWarnings,
      flavorName: chosenFlavor?.n || byId(flavorId).n, flavorCat: chosenFlavor?.cat || "", flavorNote: chosenFlavor?.note || "", zero });
  };

  const convert = () => {
    const g = convG || 0, e = byId("eritritol"), s = byId("stevia");
    const erit = g * 100 / e.pac, podErit = erit * e.pod / 100;
    const stevia = Math.max(0, g - podErit) * 100 / s.pod;
    const fibra = Math.max(0, g - erit - stevia) / 0.95;
    setConvOut("Para substituir " + fmt(g, 0) + " g de açúcar mantendo PAC, POD e sólidos: eritritol " + fmt(erit, 0) +
      " g (segura o PAC) + stevia Reb A " + fmt(stevia, 2) + " g (completa a doçura) + fibras " + fmt(fibra, 0) +
      " g (inulina/polidextrose, repõem os sólidos). Conferir paladar e tolerância: eritritol alto pode cristalizar e dar sensação de frescor; stevia em excesso amarga.");
  };
  const copy = () => {
    const text = recipe.map((r) => byId(r.id).n + " " + r.g + " g").join("\n") +
      "\nTotal " + fmt(c.total, 0) + " g | Gordura " + fmt(c.fat) + "% | Sólidos " + fmt(c.sol) + "% | SNGL " + fmt(c.msnf) + "% | PAC " + fmt(c.pac, 0) + " | POD " + fmt(c.pod, 0);
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    setCopied(true);
  };

  // Receita pronta: quantidades práticas para pesar, sem perder o fechamento do total.
  const practicalRows = (p: Proposal) => {
    const byIngredient = new Map<string, number>();
    p.rows.forEach((r) => byIngredient.set(r.id, (byIngredient.get(r.id) || 0) + r.g));
    const roundPractical = (id: string, g: number) => {
      if (id === "stevia") return Math.round(g * 100) / 100;
      if (g >= 100) return Math.round(g);
      if (g >= 10) return Math.round(g * 2) / 2;
      return Math.round(g * 10) / 10;
    };
    const items = [...byIngredient.entries()]
      .filter(([, g]) => g > 0.1)
      .map(([id, g]) => ({ id, name: byId(id).n, g: roundPractical(id, g) }))
      .filter((item) => item.g >= 2 || ["stevia", "sal", "guar", "xantana", "liga"].includes(item.id))
      .sort((a, b) => b.g - a.g);
    const mainStabilizer = items.find((item) => ["guar", "xantana", "liga"].includes(item.id) && item.g >= 2);
    const cleanItems = mainStabilizer
      ? items.filter((item) => !["guar", "xantana", "liga"].includes(item.id) || item.id === mainStabilizer.id)
      : items;
    const roundedTotal = cleanItems.reduce((sum, item) => sum + item.g, 0);
    const diff = Math.round((p.after.total - roundedTotal) * 10) / 10;
    // Fecha sempre no peso alvo: a massa dos itens filtrados (pequenos ou
    // estabilizantes secundários) e do arredondamento prático vai para o
    // líquido principal, sem teto de diferença — senão a receita pronta
    // rende menos que o alvo (ex.: 1189 g para alvo de 1200 g).
    if (cleanItems.length && Math.abs(diff) >= 0.1) {
      const adjust = cleanItems.find((item) => item.id === "leite" || item.id === "leiteDesn" || item.id === "agua")
        || cleanItems.reduce((biggest, item) => (item.g > biggest.g ? item : biggest), cleanItems[0]);
      const next = Math.round((adjust.g + diff) * 10) / 10;
      if (next > 0) adjust.g = next;
    }
    return cleanItems;
  };
  const preparationSteps = (p: Proposal): string[] => {
    const ids = new Set(p.rows.map((r) => r.id));
    const hasDairy = ["leite", "leiteDesn", "creme17", "creme35", "iogurte", "condensado", "doceDeLeite"].some((id) => ids.has(id));
    const steps: string[] = ["Pese todos os ingredientes. Misture primeiro os secos (açúcares/adoçantes, leite em pó, fibras e gomas, se houver) para não empelotar."];
    if (p.flavorCat === "Frutas e sorbets") {
      steps.push(hasDairy
        ? "Dissolva os secos no líquido frio ou levemente morno. Junte a fruta/suco só com a calda já fria, principalmente se for ácida, para não talhar o leite."
        : "Bata a fruta/polpa com a água e os secos até dissolver. Se precisar aquecer para dissolver, aqueça só a base de água e secos e esfrie antes de juntar a fruta/suco.");
      steps.push("Leve a calda à geladeira até ficar entre 2 e 5 °C; se der, deixe maturar por 2 a 4 horas.");
    } else if (p.flavorCat === "Fit / sem açúcar" || p.zero) {
      steps.push("Junte os líquidos frios aos poucos, mexendo ou batendo até ficar homogêneo. Iogurte e whey entram por último, sem ferver.");
      steps.push("Deixe a calda na geladeira até 2 a 5 °C; maturar por 4 horas ou de um dia para o outro ajuda a hidratar fibras e gomas.");
    } else {
      steps.push(p.rows.some((r) => r.id === "gema" && r.g >= 10)
        ? "Aqueça leite/creme com os secos mexendo. Tempere as gemas com um pouco da calda quente, volte tudo à panela e aqueça até cerca de 80–82 °C, sem ferver. Junte o sabor principal conforme o produto (pasta, cacau, café ou doce) e misture bem."
        : "Aqueça leite/creme com os secos mexendo até dissolver e chegar a cerca de 80 °C, sem ferver. Junte o sabor principal e misture bem; baunilha, café e outros aromas delicados podem entrar no fim do aquecimento.");
      steps.push("Esfrie rápido, leve à geladeira até a calda ficar entre 2 e 5 °C e, se der, mature por 4 a 12 horas.");
    }
    steps.push("Pré-resfrie o tambor da EOS3, coloque a calda fria e bata por cerca de 50 minutos, até ficar cremoso e desgrudar das laterais. Inclusões (nozes, biscoito, gotas, marshmallow) entram só nos últimos minutos e não estão na massa calculada.");
    steps.push("Passe para um pote com tampa e endureça no freezer por 2 a 4 horas. Para servir, deixe 5 a 10 minutos fora do freezer se estiver muito firme.");
    return steps;
  };
  const readyRecipeText = (p: Proposal) => {
    const items = practicalRows(p);
    const total = items.reduce((sum, item) => sum + item.g, 0);
    return [
      "Sorvete de " + p.flavorName + " — receita pronta (EOS3)",
      "Rendimento: " + fmt(total, 0) + " g de calda",
      "",
      "Ingredientes",
      ...items.map((item) => "- " + item.name + ": " + fmt(item.g, item.g < 10 ? 2 : item.g % 1 ? 1 : 0) + " g"),
      "",
      "Parâmetros estimados: gordura " + fmt(p.after.fat) + "% | sólidos " + fmt(p.after.sol) + "% | SNGL " + fmt(p.after.msnf) + "% | açúcares " + fmt(p.after.sug) + "% | PAC " + fmt(p.after.pac, 0) + " | POD " + fmt(p.after.pod, 0),
      ...(p.warnings.length ? ["", "Aviso: " + p.warnings.join(" ")] : []),
      "",
      "Modo de preparo",
      ...preparationSteps(p).map((step, i) => (i + 1) + ". " + step),
    ].join("\n");
  };
  const copyReadyRecipe = (p: Proposal) => {
    if (navigator.clipboard) navigator.clipboard.writeText(readyRecipeText(p));
    setCopiedRecipe(true);
  };

  return (
    <div className={styles.wrap}>
      <p className={styles.lead}>Escala única adotada: <strong>sacarose PAC = 100 e POD = 100</strong>. PAC é o poder anticongelante e POD, o poder adoçante.
        PAC/POD da receita = Σ(peso em g × coeficiente ÷ 100) ÷ peso total em kg. Os coeficientes são <strong>editáveis</strong> e cada um declara a fonte:
        estudos próprios, literatura/tabelas públicas ou estimativa dependente de rótulo. Coeficientes por 100 g <strong>como pesado</strong>, já descontada a água do produto quando conhecida.</p>

      <section className={styles.card}><h2>1. Estilo e fórmula</h2>
        <div className={styles.row}>
          <label>Estilo <select value={styleKey} onChange={(e) => setStyleKey(e.target.value)}>
            {Object.entries(STYLES).map(([k, v]) => <option key={k} value={k}>{label(v.n)}</option>)}
          </select></label>
          <label><input type="checkbox" checked={zero} onChange={(e) => { setZero(e.target.checked); if (e.target.checked) setStyleKey("zero"); }} /> Modo sem açúcar</label>
          <span className={styles.small}>{label(st.note)}</span>
        </div>
        <div className={styles.row} style={{ marginTop: 10 }}><span>Fórmulas de referência:</span>
          {Object.keys(PRESETS).map((k) => <button key={k} onClick={() => setRecipe(mk(PRESETS[k]))}>{label(k)}</button>)}
        </div>
        {warns.length > 0 && <p className={styles.warnText}>{warns.join(" ")}</p>}
        <div className={styles.tableWrap}><table><thead><tr><th>Ingrediente</th><th>Peso (g)</th><th>%</th><th>Contrib. PAC</th><th>Contrib. POD</th><th></th></tr></thead>
          <tbody>{recipe.map((r) => { const d = byId(r.id); return (
            <tr key={r.uid}><td>{d.n}{d.sugar ? " ⚠" : ""}</td>
              <td><input type="number" step="0.01" min="0" defaultValue={r.g}
                onChange={(e) => setRecipe(recipe.map((x) => x.uid === r.uid ? { ...x, g: parseFloat(e.target.value) || 0 } : x))} /></td>
              <td>{fmt(c.total ? r.g / c.total * 100 : 0)}%</td>
              <td>{fmt(r.g * d.pac / 100 / (c.total / 1000 || 1), 0)}</td>
              <td>{fmt(r.g * d.pod / 100 / (c.total / 1000 || 1), 0)}</td>
              <td><button aria-label={"Remover " + d.n} onClick={() => setRecipe(recipe.filter((x) => x.uid !== r.uid))}>×</button></td></tr>); })}
          </tbody></table></div>
        <div className={styles.row} style={{ marginTop: 10 }}>
          <select value={addId} onChange={(e) => setAddId(e.target.value)}>{db.map((d) => <option key={d.id} value={d.id}>{d.n}</option>)}</select>
          <button onClick={() => setRecipe([...recipe, { uid: uidRef.current++, id: addId, g: 0 }])}>Adicionar ingrediente</button>
          <button onClick={() => { const t = c.total; if (t) setRecipe(recipe.map((r) => ({ ...r, uid: uidRef.current++, g: Math.round(r.g * 1200 / t * 100) / 100 }))); }}>Escalar para 1200 g (EOS3)</button>
          <button onClick={copy}>{copied ? "Copiado" : "Copiar fórmula"}</button>
        </div>
      </section>


      <section className={styles.card}><h2>2. Escolha o sabor e o que você tem</h2>
        <p>Escolha um sabor, ajuste quanto dele quer usar e marque o que tem em casa. Ao gerar, a calculadora entrega a
          <strong> receita pronta para pesar e fazer na EOS3</strong>, usando só o sabor escolhido + ingredientes marcados e aproximando
          gordura, sólidos, SNGL, açúcares, PAC e POD das faixas do estilo.</p>
        <p className={styles.small}><strong>EOS3 é o padrão:</strong> mix de 1000–1200 g por batelada (alvo inicial 1200 g, editável); não passe de ~1250 g de mix.
          Calda fria a 2–5 °C, pré-resfriar o tambor, ~50 min por batelada. Capacidade útil de 2,5 L é volume com overrun, não peso de mix.
          Sabores vindos dos cards de sorvete; o número é a quantidade de variantes da família nos cards.</p>
        {FLAVOR_CATS.map((cat) => <div key={cat}><h3>{cat}</h3>
          <div className={styles.row} aria-label={"Sabores — " + cat}>
            {FLAVORS.filter((f) => f.cat === cat).map((f) => <button key={f.id} aria-pressed={flavorKey === f.id}
              style={flavorKey === f.id ? { borderColor: "var(--blue)", color: "#fff" } : undefined}
              onClick={() => { setFlavorKey(f.id); setFlavorId(f.ingredient); setFlavorG(f.grams); setProposal(null); }}>{f.n}{f.variants ? " (" + f.variants + ")" : ""}</button>)}
          </div></div>)}
        <p className={styles.small}>{FLAVORS.find((f) => f.id === flavorKey)?.note} Ingrediente principal: {byId(flavorId).n}. Coeficientes genéricos/editáveis na tabela abaixo; confirme o rótulo do seu produto.</p>
        <div className={styles.row}>
          <label>Quantidade do sabor (g) <input type="number" min="0" step="5" value={flavorG}
            onChange={(e) => { setFlavorG(parseFloat(e.target.value) || 0); setProposal(null); }} /></label>
          <label>Peso total alvo (g) <input type="number" min="100" step="50" value={targetG}
            onChange={(e) => { setTargetG(parseFloat(e.target.value) || 0); setProposal(null); }} /></label>
        </div>
        {targetG > 1250 && <p className={styles.warnText}>Atenção EOS3: {fmt(targetG, 0)} g de mix passa de ~1250 g. Dá para calcular, mas divida em bateladas de 1000–1200 g.</p>}
        <h3>O que eu tenho</h3>
        <p className={styles.small}>Desmarque o que não tem. O ajuste automático não inclui ingrediente desmarcado; se faltar algo essencial, ele avisa qual faixa não fechou.</p>
        <div className={styles.row}>
          {PANTRY_IDS.map((id) => <label key={id} className={styles.small}>
            <input type="checkbox" checked={!!pantry[id]} disabled={id === flavorId}
              onChange={(e) => { setPantry({ ...pantry, [id]: e.target.checked }); setProposal(null); }} /> {byId(id).n}
          </label>)}
        </div>
        <div className={styles.row} style={{ marginTop: 12 }}>
          <button onClick={() => { setPantry(Object.fromEntries(PANTRY_IDS.map((id) => [id, true]))); setProposal(null); }}>Marcar tudo</button>
          <button onClick={() => { setPantry(Object.fromEntries(PANTRY_IDS.map((id) => [id, false]))); setProposal(null); }}>Desmarcar tudo</button>
          <button onClick={calculateProposal} style={{ borderColor: "var(--blue)", fontWeight: 600 }}>Gerar receita pronta</button>
        </div>
        {proposalError && <p className={styles.warnText}>{proposalError}</p>}
        {proposal && <>
          <div style={{ border: "1px solid var(--blue)", background: "rgba(22,34,46,.65)", padding: 18, marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>Receita pronta — sorvete de {proposal.flavorName}</h3>
            <p><strong>Rendimento:</strong> {fmt(practicalRows(proposal).reduce((sum, item) => sum + item.g, 0), 0)} g de calda para a EOS3.</p>
            <h4>Ingredientes</h4>
            <ul>
              {practicalRows(proposal).map((item) => <li key={item.id}>{item.name}: <strong>{fmt(item.g, item.g < 10 ? 2 : item.g % 1 ? 1 : 0)} g</strong></li>)}
            </ul>
            <p className={styles.small}>Parâmetros estimados: gordura {fmt(proposal.after.fat)}% · sólidos {fmt(proposal.after.sol)}% ·
              SNGL {fmt(proposal.after.msnf)}% · açúcares {fmt(proposal.after.sug)}% · PAC {fmt(proposal.after.pac, 0)} · POD {fmt(proposal.after.pod, 0)}.</p>
            {proposal.warnings.length > 0
              ? <p className={styles.warnText}>Aviso: nem tudo fechou com o que você marcou. {proposal.warnings.join(" ")}</p>
              : <p className={styles.ok}>Balanceamento fechado nas faixas do estilo escolhido.</p>}
            {proposal.flavorNote && <p className={styles.small}>{proposal.flavorNote}</p>}
            <h4>Modo de preparo</h4>
            <ol>{preparationSteps(proposal).map((step, i) => <li key={i}>{step}</li>)}</ol>
            <div className={styles.row}>
              <button onClick={() => copyReadyRecipe(proposal)}>{copiedRecipe ? "Receita copiada" : "Copiar receita"}</button>
              <button onClick={() => window.print()}>Imprimir / salvar</button>
            </div>
          </div>
          <details>
            <summary>Detalhe técnico: antes/depois do balanceamento</summary>
          <p className={styles.small}>A receita pronta acima já pode ser usada. Aplicar o ajuste só copia essas quantidades para a fórmula manual da seção 1.</p>
          <div className={styles.tableWrap}><table><thead><tr><th>Ingrediente</th><th>Antes (g)</th><th>Proposta (g)</th><th>Diferença (g)</th></tr></thead>
            <tbody>{[...new Set([...recipe.map((r) => r.id), ...proposal.rows.map((r) => r.id)])].map((id) => {
              const before = recipe.filter((r) => r.id === id).reduce((sum, r) => sum + r.g, 0);
              const after = proposal.rows.filter((r) => r.id === id).reduce((sum, r) => sum + r.g, 0);
              return <tr key={id}><td>{byId(id).n}{id === flavorId ? " (fixo)" : ""}</td><td>{fmt(before, 1)}</td><td>{fmt(after, 1)}</td><td>{after >= before ? "+" : ""}{fmt(after - before, 1)}</td></tr>;
            })}</tbody></table></div>
          <div className={styles.tableWrap}><table><thead><tr><th>Parâmetro</th><th>Antes</th><th>Proposta</th><th>Faixa do estilo</th><th>Situação</th></tr></thead>
            <tbody>{([["Gordura", "fat", "%"], ["Sólidos", "sol", "%"], ["SNGL", "msnf", "%"], ["Açúcares", "sug", "%"], ["PAC", "pac", ""], ["POD", "pod", ""]] as const).map(([name, k, unit]) => {
              const [a, b] = st[k];
              const tol = k === "pac" || k === "pod" ? 0.5 : 0.05;
              const inside = proposal.after[k] >= a - tol && proposal.after[k] <= b + tol;
              const digits = k === "pac" || k === "pod" ? 0 : 1;
              return <tr key={k}><td>{name}</td><td>{fmt(proposal.before[k], digits)}{unit}</td><td>{fmt(proposal.after[k], digits)}{unit}</td>
                <td>{fmt(a, 0)}–{fmt(b, 0)}{unit}</td><td className={inside ? styles.ok : styles.bad}>{inside ? "Dentro" : "Fora"}</td></tr>;
            })}</tbody></table></div>
          {proposal.warnings.length > 0
            ? <p className={styles.warnText}>Nem tudo fechou: {proposal.warnings.join(" ")}</p>
            : <p className={styles.ok}>Todas as faixas do estilo fecharam nesta proposta.</p>}
          <div className={styles.row}>
            <button onClick={() => { setRecipe(proposal.rows.map((r) => ({ ...r, uid: uidRef.current++ }))); setProposal(null); setCopied(false); }}>Aplicar ajuste</button>
            <button onClick={() => setProposal(null)}>Descartar receita</button>
          </div>
          </details>
        </>}
      </section>

      <section className={styles.card}><h2>3. Resultado</h2>
        <div className={styles.grid}>{metrics.map(([name, value, klass]) => (
          <div className={styles.metric} key={name}><b className={klass || ""}>{value}</b><span>{name}</span></div>))}</div>
        <p className={styles.small}>Há faixas dos estudos próprios e uma faixa de referência da literatura/escolas italianas; elas divergem em gordura, sólidos e POD, por isso ficam separadas.
          Verde = dentro da faixa do estilo; amarelo = perto; vermelho = fora. Sem açúcar não tem faixa própria nos estudos: usa a do gelato só como referência.
          A estimativa de congelamento usa a curva de sacarose de Goff/Leighton e os sais do leite — aproximação, não promessa de textura.</p>
      </section>

      <section className={styles.card}><h2>4. Troca sem açúcar — efeito de cada substituição</h2>
        <p>Quanto de cada substituto equivale, <strong>sozinho</strong>, a 100 g de açúcar (PAC 100, POD 100, sólidos 100 g).
          Nenhum substituto sozinho repõe os três: por isso a estratégia combina eritritol + stevia + fibras.</p>
        <div className={styles.tableWrap}><table><thead><tr><th>Substituto</th><th>p/ mesmo PAC</th><th>p/ mesmo POD</th><th>p/ mesmos sólidos</th><th>Leitura</th></tr></thead>
          <tbody>{subs.map(([id, note]) => { const d = byId(id); const f = (v: number) => v ? fmt(10000 / v, v > 1000 ? 2 : 0) + " g" : "—"; return (
            <tr key={id}><td>{d.n}</td><td>{f(d.pac)}</td><td>{f(d.pod)}</td><td>{fmt(10000 / d.sol, 0)} g</td><td className={styles.small}>{note}</td></tr>); })}
          </tbody></table></div>
        <div className={styles.row} style={{ marginTop: 12 }}>
          <label>Converter açúcar (g) <input type="number" min="0" step="10" value={convG} onChange={(e) => setConvG(parseFloat(e.target.value) || 0)} /></label>
          <button onClick={convert}>Sugerir combinação</button>
        </div>
        {convOut && <p>{convOut}</p>}
      </section>

      <section className={styles.card}><h2>5. Tabela de ingredientes e coeficientes</h2>
        <p className={styles.small}>Edite qualquer coeficiente: o cálculo refaz na hora. “Estudos próprios” = registros e testes do Fabio; “Literatura” = tabela pública ou cálculo por massa molar/composição;
          “Estimativa” = depende de grau, DP/DE ou rótulo e continua editável.</p>
        <div className={styles.tableWrap}><table><thead><tr><th>Ingrediente</th><th>Gordura %</th><th>Sólidos %</th><th>SNGL/MSNF %</th><th>Açúcares %</th><th>PAC</th><th>POD</th><th>Fonte</th></tr></thead>
          <tbody>{db.map((d, i) => (
            <tr key={d.id}><td>{d.n}</td>
              {(["fat", "sol", "msnf", "sug", "pac", "pod"] as const).map((k) => (
                <td key={k}><input type="number" step="any" defaultValue={d[k]}
                  onChange={(e) => setDb(db.map((x, j) => j === i ? { ...x, [k]: parseFloat(e.target.value) || 0 } : x))} /></td>))}
              <td className={styles.small}>{label(d.src)}</td></tr>))}
          </tbody></table></div>
        <details><summary>Limites conhecidos</summary>
          <p>As escalas de PAC/POD variam entre fontes (sacarose = 1, = 100, = 1000, % da receita e até PAC como temperatura).
            Esta página não compara números de escalas diferentes: recalcula tudo numa escala só. A dureza real também depende de overrun, gordura,
            estabilizante, processo e histórico térmico. Eritritol acima de cerca de 80 g/kg pode cristalizar e deixar de contribuir como PAC 280;
            lactose alta em relação à água pode dar arenosidade. Coeficientes de fibras e produtos comerciais dependem do rótulo — confira e edite.</p></details>
        <details><summary>Fontes e divergências</summary>
          <p className={styles.small}>PAC seco por massa molar: sacarose/lactose 100, dextrose/frutose 190, eritritol 280. A dextrose comercial monohidratada cai para ~173 como pesada.
            POD é sensorial e diverge: dextrose 70–75 seco, eritritol 60–70, lactose 15–20, stevia Reb A 200–300×.
            Fibras dependem de DP/Mn: inulina, polidextrose e dextrina resistente não têm coeficiente único sem a ficha do produto.
            Curva de congelamento: método de Goff (equivalência em sacarose + sais do leite), Universidade de Guelph.</p>
          <p className={styles.small}>
            <a href="https://foodscience.uoguelph.ca/sites/default/files/FreezingCurveCalculation.pdf" target="_blank" rel="noreferrer">Goff/Guelph</a>{" · "}
            <a href="https://formul.io/science/pod-pac-ice-cream-science" target="_blank" rel="noreferrer">Formul.io PAC/POD</a>{" · "}
            <a href="https://zmrzka.com/en/articles/pac-and-pod-why-ice-cream-is-soft-and-how-sweet-it-tastes" target="_blank" rel="noreferrer">Zmrzka/Goff &amp; Hartel</a>{" · "}
            <a href="https://nexurgroup.com/en/blog/bilanciamento-gelato/" target="_blank" rel="noreferrer">faixas Carpigiani/Bologna</a>{" · "}
            <a href="https://www.fda.gov/food/gras-notice-inventory/agency-response-letter-gras-notice-no-grn-000638" target="_blank" rel="noreferrer">FDA Reb A</a>{" · "}
            <a href="https://www.thinkusadairy.org/products/milk-powders/health-and-nutrition" target="_blank" rel="noreferrer">composição de leites em pó</a>
          </p></details>
      </section>
    </div>
  );
}
