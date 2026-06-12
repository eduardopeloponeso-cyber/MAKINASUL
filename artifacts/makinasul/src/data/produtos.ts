export interface Produto {
  id: string;
  codigo: string;
  nome: string;
  marca: string;
  categoria: string;
  descricao: string;
  especificacoes: string[];
  vantagens: string[];
}

export const produtos: Produto[] = [
  // FERRAMENTAS A BATERIA
  { id: "makita-dhp487", codigo: "DHP487", nome: "Makita DHP487", marca: "Makita", categoria: "bateria", descricao: "Parafusadeira / Furadeira de Impacto 18V Brushless", especificacoes: ["Tensão: 18V LXT", "Motor: Brushless", "Torque Máximo: 40 Nm", "Velocidade: 0-500 / 0-1700 rpm", "Peso: Aprox. 1,4 kg"], vantagens: ["Motor Brushless para maior durabilidade", "Design compacto", "2 velocidades + 20 regulagens de torque", "LED de iluminação"] },
  { id: "makita-ddf484", codigo: "DDF484", nome: "Makita DDF484", marca: "Makita", categoria: "bateria", descricao: "Parafusadeira/Furadeira 18V Brushless", especificacoes: [], vantagens: [] },
  { id: "makita-dtd152", codigo: "DTD152", nome: "Makita DTD152", marca: "Makita", categoria: "bateria", descricao: "Parafusadeira de Impacto 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dga452", codigo: "DGA452", nome: "Makita DGA452", marca: "Makita", categoria: "bateria", descricao: "Esmerilhadeira Angular 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dhs680", codigo: "DHS680", nome: "Makita DHS680", marca: "Makita", categoria: "bateria", descricao: "Serra Circular 18V", especificacoes: [], vantagens: [] },
  { id: "makita-djr187", codigo: "DJR187", nome: "Makita DJR187", marca: "Makita", categoria: "bateria", descricao: "Serra Sabre 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dtm52", codigo: "DTM52", nome: "Makita DTM52", marca: "Makita", categoria: "bateria", descricao: "Multiferramenta Oscilatória 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dur192", codigo: "DUR192", nome: "Makita DUR192", marca: "Makita", categoria: "bateria", descricao: "Roçadeira a Bateria 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dub185", codigo: "DUB185", nome: "Makita DUB185", marca: "Makita", categoria: "bateria", descricao: "Soprador 18V", especificacoes: [], vantagens: [] },
  { id: "makita-cl108", codigo: "CL108", nome: "Makita CL108", marca: "Makita", categoria: "bateria", descricao: "Aspirador de Pó 18V", especificacoes: [], vantagens: [] },
  { id: "bosch-gsb-185-li", codigo: "GSB 185-LI", nome: "Bosch GSB 185-LI", marca: "Bosch", categoria: "bateria", descricao: "Furadeira de Impacto 18V", especificacoes: [], vantagens: [] },
  { id: "bosch-gsr-180-li", codigo: "GSR 180-LI", nome: "Bosch GSR 180-LI", marca: "Bosch", categoria: "bateria", descricao: "Parafusadeira 18V", especificacoes: [], vantagens: [] },
  { id: "bosch-gdx-180-li", codigo: "GDX 180-LI", nome: "Bosch GDX 180-LI", marca: "Bosch", categoria: "bateria", descricao: "Parafusadeira de Impacto 18V", especificacoes: [], vantagens: [] },
  { id: "bosch-gws-180-li", codigo: "GWS 180-LI", nome: "Bosch GWS 180-LI", marca: "Bosch", categoria: "bateria", descricao: "Esmerilhadeira 18V", especificacoes: [], vantagens: [] },
  { id: "skil-3008", codigo: "3008", nome: "Skil 3008", marca: "Skil", categoria: "bateria", descricao: "Parafusadeira 12V", especificacoes: [], vantagens: [] },
  { id: "skil-3011", codigo: "3011", nome: "Skil 3011", marca: "Skil", categoria: "bateria", descricao: "Parafusadeira 12V", especificacoes: [], vantagens: [] },
  { id: "skil-3020", codigo: "3020", nome: "Skil 3020", marca: "Skil", categoria: "bateria", descricao: "Furadeira de Impacto", especificacoes: [], vantagens: [] },
  { id: "skil-3540", codigo: "3540", nome: "Skil 3540", marca: "Skil", categoria: "bateria", descricao: "Esmerilhadeira", especificacoes: [], vantagens: [] },
  { id: "skil-3550", codigo: "3550", nome: "Skil 3550", marca: "Skil", categoria: "bateria", descricao: "Serra Circular", especificacoes: [], vantagens: [] },
  { id: "skil-3570", codigo: "3570", nome: "Skil 3570", marca: "Skil", categoria: "bateria", descricao: "Serra Sabre", especificacoes: [], vantagens: [] },
  // FERRAMENTAS ELÉTRICAS
  { id: "makita-hp1630", codigo: "HP1630", nome: "Makita HP1630", marca: "Makita", categoria: "eletricas", descricao: "Furadeira de Impacto 710W", especificacoes: [], vantagens: [] },
  { id: "makita-m0801b", codigo: "M0801B", nome: "Makita M0801B", marca: "Makita", categoria: "eletricas", descricao: "Furadeira de Impacto", especificacoes: [], vantagens: [] },
  { id: "bosch-gsb-13-re", codigo: "GSB 13 RE", nome: "Bosch GSB 13 RE", marca: "Bosch", categoria: "eletricas", descricao: "Furadeira de Impacto 600W", especificacoes: [], vantagens: [] },
  // MARTELETES E DEMOLIÇÃO
  { id: "makita-hr2470", codigo: "HR2470", nome: "Makita HR2470", marca: "Makita", categoria: "marteletes", descricao: "Martelete Rotativo SDS-Plus 780W", especificacoes: [], vantagens: [] },
  { id: "makita-hr2630", codigo: "HR2630", nome: "Makita HR2630", marca: "Makita", categoria: "marteletes", descricao: "Martelete Rotativo SDS-Plus", especificacoes: [], vantagens: [] },
  { id: "makita-hr4013c", codigo: "HR4013C", nome: "Makita HR4013C", marca: "Makita", categoria: "marteletes", descricao: "Martelete Rotativo SDS-Max", especificacoes: [], vantagens: [] },
  { id: "makita-hm0870c", codigo: "HM0870C", nome: "Makita HM0870C", marca: "Makita", categoria: "marteletes", descricao: "Martelete Demolidor", especificacoes: [], vantagens: [] },
  { id: "makita-hm1203c", codigo: "HM1203C", nome: "Makita HM1203C", marca: "Makita", categoria: "marteletes", descricao: "Martelete Demolidor", especificacoes: [], vantagens: [] },
  { id: "makita-hm1214c", codigo: "HM1214C", nome: "Makita HM1214C", marca: "Makita", categoria: "marteletes", descricao: "Martelete Demolidor", especificacoes: [], vantagens: [] },
  { id: "makita-hm1307cb", codigo: "HM1307CB", nome: "Makita HM1307CB", marca: "Makita", categoria: "marteletes", descricao: "Martelete Demolidor", especificacoes: [], vantagens: [] },
  // CORTE E SERRAS
  { id: "makita-ls1040", codigo: "LS1040", nome: "Makita LS1040", marca: "Makita", categoria: "corte", descricao: "Serra de Esquadria 255mm", especificacoes: [], vantagens: [] },
  { id: "makita-ls1018l", codigo: "LS1018L", nome: "Makita LS1018L", marca: "Makita", categoria: "corte", descricao: "Serra de Esquadria com Laser", especificacoes: [], vantagens: [] },
  { id: "makita-hs7600", codigo: "HS7600", nome: "Makita HS7600", marca: "Makita", categoria: "corte", descricao: "Serra Circular 190mm", especificacoes: [], vantagens: [] },
  { id: "makita-jv0600k", codigo: "JV0600K", nome: "Makita JV0600K", marca: "Makita", categoria: "corte", descricao: "Serra Tico-Tico", especificacoes: [], vantagens: [] },
  // MARCENARIA
  { id: "makita-rp0900", codigo: "RP0900", nome: "Makita RP0900", marca: "Makita", categoria: "marcenaria", descricao: "Roteador 900W", especificacoes: [], vantagens: [] },
  { id: "makita-kp0800", codigo: "KP0800", nome: "Makita KP0800", marca: "Makita", categoria: "marcenaria", descricao: "Plaina Elétrica", especificacoes: [], vantagens: [] },
  // DESBASTE E ACABAMENTO
  { id: "makita-ga4530", codigo: "GA4530", nome: "Makita GA4530", marca: "Makita", categoria: "acabamento", descricao: "Esmerilhadeira Angular 115mm", especificacoes: [], vantagens: [] },
  { id: "makita-ga7020", codigo: "GA7020", nome: "Makita GA7020", marca: "Makita", categoria: "acabamento", descricao: "Esmerilhadeira Angular 180mm", especificacoes: [], vantagens: [] },
  { id: "makita-9557hn", codigo: "9557HN", nome: "Makita 9557HN", marca: "Makita", categoria: "acabamento", descricao: "Esmerilhadeira Angular 125mm", especificacoes: [], vantagens: [] },
  // JARDIM E FLORESTA
  { id: "makita-dur368", codigo: "DUR368", nome: "Makita DUR368", marca: "Makita", categoria: "jardim", descricao: "Roçadeira 18V", especificacoes: [], vantagens: [] },
  { id: "makita-dub362", codigo: "DUB362", nome: "Makita DUB362", marca: "Makita", categoria: "jardim", descricao: "Soprador Aspirador 18V", especificacoes: [], vantagens: [] },
  { id: "makita-uc4041a", codigo: "UC4041A", nome: "Makita UC4041A", marca: "Makita", categoria: "jardim", descricao: "Serra de Corrente", especificacoes: [], vantagens: [] },
  // LIMPEZA
  { id: "makita-dcl180", codigo: "DCL180", nome: "Makita DCL180", marca: "Makita", categoria: "limpeza", descricao: "Aspirador de Pó 18V", especificacoes: [], vantagens: [] },
  { id: "makita-vc4210l", codigo: "VC4210L", nome: "Makita VC4210L", marca: "Makita", categoria: "limpeza", descricao: "Aspirador de Água e Pó", especificacoes: [], vantagens: [] },
  // ACESSÓRIOS
  { id: "bl1830b", codigo: "BL1830B", nome: "Bateria Makita BL1830B", marca: "Makita", categoria: "acessorios", descricao: "Bateria 18V 3.0Ah", especificacoes: [], vantagens: [] },
  { id: "bl1850b", codigo: "BL1850B", nome: "Bateria Makita BL1850B", marca: "Makita", categoria: "acessorios", descricao: "Bateria 18V 5.0Ah", especificacoes: [], vantagens: [] },
  { id: "dc18rc", codigo: "DC18RC", nome: "Carregador Makita DC18RC", marca: "Makita", categoria: "acessorios", descricao: "Carregador Rápido 18V", especificacoes: [], vantagens: [] },
  // OUTDOOR
  { id: "dmr115", codigo: "DMR115", nome: "Makita Rádio DMR115", marca: "Makita", categoria: "outdoor", descricao: "Rádio de Canteiro", especificacoes: [], vantagens: [] },
  // ABRASIVOS
  { id: "tyrolit-disco-corte-4p", codigo: "TYR-DC-4P", nome: "Tyrolit Disco de Corte 4.1/2\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco de Corte para Inox e Aço 115mm x 1,0mm", especificacoes: ["Diâmetro: 115mm", "Espessura: 1,0mm", "Furo: 22,23mm", "Aplicação: Inox e Aço"], vantagens: ["Alta durabilidade", "Corte preciso e veloz", "Para uso em esmerilhadeiras angulares"] },
  { id: "tyrolit-disco-corte-7", codigo: "TYR-DC-7", nome: "Tyrolit Disco de Corte 7\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco de Corte para Aço Carbono 180mm x 1,6mm", especificacoes: ["Diâmetro: 180mm", "Espessura: 1,6mm", "Furo: 22,23mm"], vantagens: ["Resistência elevada", "Acabamento sem rebarbas", "Alta produtividade"] },
  { id: "tyrolit-disco-desbaste-4p", codigo: "TYR-DD-4P", nome: "Tyrolit Disco de Desbaste 4.1/2\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco de Desbaste para Aço 115mm x 6,0mm", especificacoes: ["Diâmetro: 115mm", "Espessura: 6,0mm", "Furo: 22,23mm"], vantagens: ["Alta taxa de remoção de material", "Vida útil prolongada"] },
  { id: "tyrolit-disco-desbaste-7", codigo: "TYR-DD-7", nome: "Tyrolit Disco de Desbaste 7\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco de Desbaste para Aço 180mm x 6,0mm", especificacoes: ["Diâmetro: 180mm", "Espessura: 6,0mm", "Furo: 22,23mm"], vantagens: ["Alta taxa de remoção de material", "Agressividade controlada"] },
  { id: "tyrolit-flap-disc-4p", codigo: "TYR-FD-4P", nome: "Tyrolit Flap Disc 4.1/2\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco Flap para Acabamento e Desbaste 115mm Grão 60", especificacoes: ["Diâmetro: 115mm", "Grão: 60", "Furo: 22,23mm"], vantagens: ["Acabamento superficial de alta qualidade", "Combina desbaste e acabamento"] },
  { id: "tyrolit-flap-disc-7", codigo: "TYR-FD-7", nome: "Tyrolit Flap Disc 7\"", marca: "Tyrolit", categoria: "abrasivos", descricao: "Disco Flap para Acabamento e Desbaste 180mm Grão 60", especificacoes: ["Diâmetro: 180mm", "Grão: 60", "Furo: 22,23mm"], vantagens: ["Longa vida útil", "Excelente acabamento em metal e aço inox"] },
  { id: "tyrolit-rebolo-bench", codigo: "TYR-RB-200", nome: "Tyrolit Rebolo para Moto Esmeril", marca: "Tyrolit", categoria: "abrasivos", descricao: "Rebolo para Moto Esmeril de Bancada 200mm x 25mm", especificacoes: ["Diâmetro: 200mm", "Largura: 25mm", "Furo: 32mm", "Grão: A46"], vantagens: ["Ideal para afiação de ferramentas", "Grão uniforme para acabamento preciso"] },
  // CALÇADOS
  { id: "bracol-bico-pvc", codigo: "BRACOL-PVC", nome: "Bracol Bico PVC", marca: "Bracol", categoria: "calcados", descricao: "Calçado de Segurança Bico PVC", especificacoes: [], vantagens: [] },
  { id: "bracol-nobuck-ca", codigo: "BRACOL-NOBUCK", nome: "Bracol Nobuck CA", marca: "Bracol", categoria: "calcados", descricao: "Calçado de Segurança Nobuck", especificacoes: [], vantagens: [] },
];

export const categoriasLabel: Record<string, string> = {
  bateria: "Ferramentas a Bateria",
  eletricas: "Ferramentas Elétricas",
  marteletes: "Marteletes e Demolição",
  corte: "Corte e Serras",
  marcenaria: "Marcenaria",
  acabamento: "Desbaste e Acabamento",
  jardim: "Jardim e Floresta",
  limpeza: "Limpeza Profissional",
  acessorios: "Acessórios, Baterias e Carregadores",
  outdoor: "Linha Outdoor",
  abrasivos: "Abrasivos",
  calcados: "Calçados de Segurança",
};
