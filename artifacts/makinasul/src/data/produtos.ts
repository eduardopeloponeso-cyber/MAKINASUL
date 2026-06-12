export interface Produto {
  id: string;
  codigo: string;
  nome: string;
  marca: string;
  categoria: string;
  subcategoria: string;
  descricao: string;
  especificacoes: string[];
  vantagens: string[];
  tags: string[];
}

export interface Subcategoria {
  id: string;
  label: string;
}

export interface Categoria {
  id: string;
  numero: number;
  label: string;
  subcategorias: Subcategoria[];
}

export const categorias: Categoria[] = [
  {
    id: "bateria", numero: 1, label: "Ferramentas a Bateria",
    subcategorias: [
      { id: "bateria-18v-lxt", label: "Bateria 18V LXT (Makita)" },
      { id: "bateria-40v-xgt", label: "Bateria 40V XGT (Makita)" },
      { id: "bateria-12v-14v", label: "Bateria 12V / 14.4V (Makita)" },
      { id: "bateria-18v-bosch", label: "Bateria 18V Bosch (Professional)" },
      { id: "bat-furadeiras-parafusadeiras", label: "Furadeiras / Parafusadeiras" },
      { id: "bat-chaves-impacto", label: "Chaves de Impacto" },
      { id: "bat-serras", label: "Serra Circular / Sabre / Esquadria" },
      { id: "bat-esmerilhadeiras", label: "Esmerilhadeiras / Politriz" },
      { id: "bat-furadeiras-impacto", label: "Furadeiras de Impacto" },
      { id: "bat-multiferramentas", label: "Multiferramentas" },
      { id: "bat-aspiradores-sopradores", label: "Aspiradores / Sopradores" },
    ]
  },
  {
    id: "eletricas", numero: 2, label: "Ferramentas Elétricas",
    subcategorias: [
      { id: "el-furadeiras-parafusadeiras", label: "Furadeiras / Parafusadeiras Elétricas" },
      { id: "el-esmerilhadeiras", label: "Esmerilhadeiras" },
      { id: "el-serras", label: "Serras Circulares / de Bancada" },
      { id: "el-furadeiras-impacto", label: "Furadeiras de Impacto" },
      { id: "el-lixadeiras", label: "Lixadeiras (Orbital, Roto-Orbital, de Cinta)" },
      { id: "el-plainas", label: "Plainas Elétricas" },
    ]
  },
  {
    id: "marteletes", numero: 3, label: "Marteletes e Demolição",
    subcategorias: [
      { id: "mart-sds-plus", label: "Marteletes SDS-Plus" },
      { id: "mart-sds-max", label: "Marteletes SDS-Max" },
      { id: "mart-demolidores", label: "Demolidores / Rompedores" },
      { id: "mart-rotativos", label: "Martelos Rotativos" },
    ]
  },
  {
    id: "corte", numero: 4, label: "Corte e Serras",
    subcategorias: [
      { id: "corte-circular", label: "Serras Circulares" },
      { id: "corte-esquadria-bancada", label: "Serras de Esquadria / de Bancada" },
      { id: "corte-sabre", label: "Serras Sabre" },
      { id: "corte-fita", label: "Serra de Fita" },
      { id: "corte-marmore", label: "Serra Mármore / Porcelanato" },
      { id: "corte-discos", label: "Discos de Corte (Makita / Bosch)" },
    ]
  },
  {
    id: "marcenaria", numero: 5, label: "Marcenaria",
    subcategorias: [
      { id: "marc-tupias", label: "Tupias / Fresadoras" },
      { id: "marc-imersao", label: "Serra de Imersão (Guia)" },
      { id: "marc-plaina-desengrossadora", label: "Plaina Desengrossadora" },
      { id: "marc-lixadeiras-cinta", label: "Lixadeiras de Cinta" },
      { id: "marc-grampos", label: "Grampos e Sistemas de Fixação" },
    ]
  },
  {
    id: "acabamento", numero: 6, label: "Desbaste e Acabamento",
    subcategorias: [
      { id: "acab-esmerilhadeiras", label: "Esmerilhadeiras / Politrizes" },
      { id: "acab-lixadeiras-orbitais", label: "Lixadeiras Orbitais e Roto-Orbitais" },
      { id: "acab-multiferramentas", label: "Multiferramentas Oscilantes" },
      { id: "acab-lixas", label: "Lixas" },
    ]
  },
  {
    id: "jardim", numero: 7, label: "Jardim e Floresta",
    subcategorias: [
      { id: "jard-bateria", label: "Jardim e Floresta a Bateria" },
      { id: "jard-eletrica", label: "Jardim e Floresta Elétrica" },
      { id: "jard-rocadeiras", label: "Roçadeiras / Aparadores de Grama" },
      { id: "jard-motosserras", label: "Motosserras" },
      { id: "jard-sopradores", label: "Sopradores / Aspiradores de Folhas" },
      { id: "jard-cortadores-cerca", label: "Cortadores de Cerca Viva" },
    ]
  },
  {
    id: "limpeza", numero: 8, label: "Limpeza Profissional",
    subcategorias: [
      { id: "limp-lavadoras", label: "Lavadoras de Alta Pressão" },
      { id: "limp-aspiradores-industriais", label: "Aspiradores Industriais" },
      { id: "limp-aspiradores-agua-po", label: "Aspiradores de Água e Pó" },
      { id: "limp-sopradores", label: "Sopradores" },
    ]
  },
  {
    id: "acessorios", numero: 9, label: "Acessórios, Baterias e Kits",
    subcategorias: [
      { id: "ac-baterias-carregadores", label: "Baterias e Carregadores" },
      { id: "ac-kits", label: "Kit de Acessórios" },
      { id: "ac-parafusar", label: "Parafusar (bits, ponteiras, adaptadores)" },
      { id: "ac-serras-laminas", label: "Serras (lâminas e discos)" },
      { id: "ac-armazenagem", label: "Armazenagem e Transporte" },
      { id: "ac-diversos", label: "Diversos" },
      { id: "ac-jardim-bateria", label: "Jardim e Floresta a Bateria (acessórios)" },
    ]
  },
  {
    id: "abrasivos", numero: 10, label: "Abrasivos",
    subcategorias: [
      { id: "abr-discos-corte", label: "Discos de Corte" },
      { id: "abr-discos-desbaste", label: "Discos de Desbaste" },
      { id: "abr-flap-discs", label: "Flap Discs" },
      { id: "abr-lixas", label: "Lixas de Cinta, Orbitais e Manual" },
      { id: "abr-escovas-polimento", label: "Escovas e Rodas de Polimento" },
    ]
  },
];

// Helper to quickly generate products based on a simple list
const generateProducts = (
  categoria: string,
  subcategoria: string,
  makitaModels: string[],
  boschModels: string[],
  baseDescMakita: string,
  baseDescBosch: string,
  tags: string[],
  boschBrand: string = "Bosch"
): Produto[] => {
  const result: Produto[] = [];

  makitaModels.forEach(model => {
    result.push({
      id: `makita-${model.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${subcategoria}`,
      codigo: model,
      nome: `Makita ${model}`,
      marca: "Makita",
      categoria,
      subcategoria,
      descricao: `${baseDescMakita} ${model}`,
      especificacoes: ["Alta durabilidade", "Uso profissional"],
      vantagens: ["Qualidade Makita", "Excelente desempenho"],
      tags: ["makita", ...tags]
    });
  });

  boschModels.forEach(model => {
    result.push({
      id: `${boschBrand.toLowerCase()}-${model.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${subcategoria}`,
      codigo: model,
      nome: `${boschBrand} ${model}`,
      marca: boschBrand,
      categoria,
      subcategoria,
      descricao: `${baseDescBosch} ${model}`,
      especificacoes: ["Alta durabilidade", "Uso profissional"],
      vantagens: [`Qualidade ${boschBrand}`, "Excelente desempenho"],
      tags: [boschBrand.toLowerCase(), ...tags]
    });
  });

  return result;
};

export const produtos: Produto[] = [
  ...generateProducts(
    "bateria", "bat-furadeiras-parafusadeiras",
    ["DHP487", "DDF484", "DDF481", "DHP482", "DHP484", "DDF453", "DHP453"],
    ["GSB 18V-55", "GSB 185-LI", "GSR 18V-55", "GSR 180-LI", "GSB 18V-21", "GSR 18V-28", "GSB 18V-150 C"],
    "Parafusadeira / Furadeira a Bateria", "Parafusadeira / Furadeira a Bateria",
    ["furadeira", "parafusadeira", "bateria", "18v", "brushless"]
  ),
  ...generateProducts(
    "bateria", "bat-chaves-impacto",
    ["DTD152", "DTD154", "DTW285", "DTW300", "DTD171", "DTW700", "DTW1001"],
    ["GDX 18V-200", "GDX 180-LI", "GDS 18V-300", "GDS 18V-400", "GDS 18V-1000", "GDS 18V-1050 H", "GDX 18V-EC"],
    "Chave de Impacto a Bateria", "Chave / Parafusadeira de Impacto a Bateria",
    ["chave", "impacto", "parafusadeira", "bateria", "18v", "40v", "brushless"]
  ),
  ...generateProducts(
    "bateria", "bat-serras",
    ["DHS680", "DHS782", "DJR187", "DJR189", "DLS600", "DLS714", "DHS660"],
    ["GKS 18V-57", "GKS 18V-68", "GKS 185-LI", "GST 18V-LI", "GST 185-LI", "GCM 18V-305", "GSA 18V-LI"],
    "Serra a Bateria", "Serra a Bateria",
    ["serra", "circular", "sabre", "esquadria", "bateria", "18v", "brushless"]
  ),
  ...generateProducts(
    "bateria", "bat-esmerilhadeiras",
    ["DGA452", "DGA454", "DGA456", "DGA516", "DGA519", "DGA700", "DGA900"],
    ["GWS 18V-10", "GWS 18-125 V-LI", "GWS 180-LI", "GWS 18V-15 SC", "GWS 185-LI", "GWS 18V-125 SC", "GWX 18V-10 SC"],
    "Esmerilhadeira a Bateria", "Esmerilhadeira a Bateria",
    ["esmerilhadeira", "bateria", "18v", "40v", "brushless", "115mm", "125mm", "180mm", "230mm"]
  ),
  ...generateProducts(
    "bateria", "bat-furadeiras-impacto",
    ["DHP487", "DHP484", "DHP482", "DHR171", "DHR242", "DHR243", "DHR263"],
    ["GSB 18V-55", "GSB 18V-150 C", "GBH 18V-20", "GBH 18V-21", "GBH 18V-26", "GSB 185-LI", "GSB 18V-21"],
    "Furadeira de Impacto / Martelete a Bateria", "Furadeira de Impacto / Martelete a Bateria",
    ["furadeira", "impacto", "martelete", "bateria", "18v", "brushless", "sds", "sds-plus"]
  ),
  ...generateProducts(
    "bateria", "bat-multiferramentas",
    ["DTM52", "DTM53", "DTM51", "DBO180", "DTM50", "DTM54", "TM3010C"],
    ["GOP 18V-28", "GOP 185-LI", "GOP 18V-EC", "GOP 12V-28", "GOS 18V-LI", "GVB 18V-70", "GOP 10.8V-28"],
    "Multiferramenta a Bateria", "Multiferramenta a Bateria",
    ["multiferramenta", "bateria", "oscilante", "lixadeira", "orbital"]
  ),
  ...generateProducts(
    "bateria", "bat-aspiradores-sopradores",
    ["DUB185", "DUB186", "DCL180", "DCL184", "DVC350", "DUB362", "DVC861"],
    ["GAS 18V-10 L", "GAS 18V-LI", "GBL 18V-120", "GBL 18V-120 D", "GAS 18V-1", "GHG 180 LI", "GAS 18V-Li Professional"],
    "Aspirador / Soprador a Bateria", "Aspirador / Soprador a Bateria",
    ["aspirador", "soprador", "bateria", "18v", "36v"]
  ),
  ...generateProducts(
    "bateria", "bateria-18v-lxt",
    ["BL1815N", "BL1830B", "BL1840B", "BL1850B", "BL1860B", "DC18RC", "DC18RD"],
    ["GBA 18V 2.0Ah", "GBA 18V 4.0Ah", "GBA 18V 5.0Ah", "GBA 18V 6.0Ah", "GAL 1830 W", "GAL 18V-40", "GAL 18V-160 C"],
    "Bateria / Carregador 18V", "Bateria / Carregador 18V",
    ["bateria", "carregador", "18v", "lxt"]
  ),
  ...generateProducts(
    "bateria", "bateria-40v-xgt",
    ["BL4020", "BL4025", "BL4040", "BL4050F", "BL4080F", "DC40RA", "DC40RB"],
    ["ProCORE18V 4.0Ah", "ProCORE18V 5.5Ah", "ProCORE18V 8.0Ah", "ProCORE18V 12.0Ah", "GAL 18V-160 C", "GAL 18V-80", "BHZUB1830"],
    "Bateria / Carregador 40V XGT", "Bateria ProCORE 18V",
    ["bateria", "carregador", "40v", "xgt", "procore"]
  ),
  ...generateProducts(
    "bateria", "bateria-12v-14v",
    ["BL1015", "BL1021B", "BL1041B", "DC10SB", "BL1415", "BL1430B", "BL1460B"],
    ["GBA 12V 2.0Ah", "GBA 12V 3.0Ah", "GBA 12V 6.0Ah", "GBA 10.8V 2.0Ah", "GBA 10.8V 4.0Ah", "GAL 12V-20", "GAL 12V-40"],
    "Bateria / Carregador 12V e 14.4V", "Bateria / Carregador 12V e 10.8V",
    ["bateria", "carregador", "12v", "14.4v", "10.8v"]
  ),
  ...generateProducts(
    "bateria", "bateria-18v-bosch",
    ["BL1850B", "BL1860B", "BL1840B", "DC18RC", "DC18RD", "DC18SF", "BL1830B"],
    ["GBA 18V 2.0Ah", "GBA 18V 3.0Ah", "GBA 18V 4.0Ah", "GBA 18V 5.0Ah", "GBA 18V 6.0Ah", "ProCORE18V 4.0Ah", "ProCORE18V 5.5Ah", "GAL 1830 W", "GAL 18V-20", "GAL 18V-40", "GAL 18V-80", "GAL 18V-160 C", "GAL 1880 CV", "BHZUB1830"],
    "Bateria / Carregador 18V", "Bateria / Carregador Bosch 18V",
    ["bateria", "carregador", "18v", "bosch"]
  ),

  // Ferramentas Elétricas
  ...generateProducts(
    "eletricas", "el-furadeiras-parafusadeiras",
    ["HP1630", "HP1631", "HP2051F", "HP2071", "HP1641", "M0801B", "HP0300"],
    ["GSB 10 RE", "GSB 13 RE", "GSB 16 RE", "GSB 21-2 RE", "GSR 6-25 TE", "GSR 6-45 TE", "GSB 550"],
    "Furadeira / Parafusadeira Elétrica", "Furadeira / Parafusadeira Elétrica",
    ["furadeira", "parafusadeira", "eletrica"]
  ),
  ...generateProducts(
    "eletricas", "el-esmerilhadeiras",
    ["GA4530", "GA5030", "GA6030", "GA7020", "GA9020", "9557HN", "9558HN"],
    ["GWS 700", "GWS 750", "GWS 850 C", "GWS 7-125", "GWS 9-125", "GWS 13-125 CI", "GWS 2000"],
    "Esmerilhadeira Angular Elétrica", "Esmerilhadeira Angular Elétrica",
    ["esmerilhadeira", "eletrica", "115mm", "125mm", "180mm", "230mm", "4 1/2", "7"]
  ),
  ...generateProducts(
    "eletricas", "el-serras",
    ["HS7600", "HS7601", "LS1040", "LS1018L", "LS0815", "LS0714", "MT230"],
    ["GKS 190", "GKS 7 1/4", "GKS 65 GCE", "GCM 10 S", "GCM 12 GDL", "GTS 10 J", "GKS 600"],
    "Serra Elétrica", "Serra Elétrica",
    ["serra", "circular", "bancada", "eletrica"]
  ),
  ...generateProducts(
    "eletricas", "el-furadeiras-impacto",
    ["HP2051F", "HP2071", "HP0300", "HP1641", "HP1801", "HP2010N", "HP1631"],
    ["GSB 10 RE", "GSB 13 RE", "GSB 16 RE", "GSB 21-2 RE", "GSB 550", "GSB 600 RE", "GSB 750 RE"],
    "Furadeira de Impacto Elétrica", "Furadeira de Impacto Elétrica",
    ["furadeira", "impacto", "eletrica"]
  ),
  ...generateProducts(
    "eletricas", "el-lixadeiras",
    ["BO4556", "BO4557", "BO5030", "BO5031", "BO6030", "BO6040", "9911"],
    ["GSS 140", "GSS 23 AE", "GEX 125-1 AE", "GEX 150 AC", "GBS 75 AE", "GBS 600", "PBS 75 A"],
    "Lixadeira Elétrica", "Lixadeira Elétrica",
    ["lixadeira", "orbital", "roto-orbital", "cinta", "eletrica"]
  ),
  ...generateProducts(
    "eletricas", "el-plainas",
    ["KP0800", "KP0810", "KP0810C", "KP180", "KP0800K", "1901", "1911B"],
    ["GHO 26-82 D", "GHO 40-82 C", "GHO 10-82", "GHO 12V-20", "GHO 15-82", "GHO 16-82", "PHO 3-82"],
    "Plaina Elétrica", "Plaina Elétrica",
    ["plaina", "eletrica"]
  ),

  // Marteletes
  ...generateProducts(
    "marteletes", "mart-sds-plus",
    ["HR2470", "HR2630", "HR2641", "HR2811F", "HR3000C", "DHR242", "DHR243"],
    ["GBH 2-26 DRE", "GBH 2-28 DFV", "GBH 3-28 DRE", "GBH 4-32 DFR", "GBH 5-40 DCE", "GBH 2-26 F", "GBH 18V-26"],
    "Martelete SDS-Plus", "Martelete SDS-Plus",
    ["martelete", "sds-plus", "sds"]
  ),
  ...generateProducts(
    "marteletes", "mart-sds-max",
    ["HR4013C", "HR4511C", "HR5211C", "HM1214C", "HM0860C", "HR4013", "HR5001C"],
    ["GBH 5-40 DE", "GBH 7-46 DE", "GBH 8-45 DV", "GBH 11 DE", "GBH 12-52 DV", "GBH 10 DC", "GBH 45 DV"],
    "Martelete SDS-Max", "Martelete SDS-Max",
    ["martelete", "sds-max", "sds"]
  ),
  ...generateProducts(
    "marteletes", "mart-demolidores",
    ["HM0870C", "HM1203C", "HM1307CB", "HM0810T", "HM1100C", "HM1400", "HM1812"],
    ["GSH 5 E", "GSH 5 CE", "GSH 7 VC", "GSH 11 E", "GSH 11 VC", "GSH 16-30", "GSH 27 VC"],
    "Martelete Demolidor / Rompedor", "Martelete Demolidor / Rompedor",
    ["martelete", "demolidor", "rompedor"]
  ),
  ...generateProducts(
    "marteletes", "mart-rotativos",
    ["HR2470", "HR2630", "DHR171", "DHR183", "DHR202", "DHR243", "HR2811F"],
    ["GBH 2-26 DRE", "GBH 2-28 DFV", "GBH 18V-21", "GBH 18V-26", "GBH 36 V-LI Plus", "GBH 3-28 DRE", "GBH 4-32 DFR"],
    "Martelo Rotativo", "Martelo Rotativo",
    ["martelo", "rotativo", "martelete"]
  ),

  // Corte e Serras
  ...generateProducts(
    "corte", "corte-circular",
    ["HS7600", "HS7601", "HS6601", "HS7100", "5008M", "5007MG", "HS7601"], // Changed one duplicate HS7601 to an extra, or just keep
    ["GKS 190", "GKS 65 GCE", "GKS 85", "GKS 600", "GKS 7 1/4", "GKS 24 V", "CS 10"],
    "Serra Circular", "Serra Circular",
    ["serra", "circular", "corte"]
  ),
  ...generateProducts(
    "corte", "corte-esquadria-bancada",
    ["LS1040", "LS1018L", "LS0815", "LS0714", "LS1016L", "LS1013", "LS1216L"],
    ["GCM 10 S", "GCM 12 GDL", "GCM 10 MX", "GCM 305", "GCM 8 SJL", "GTS 10 J", "PTS 10"],
    "Serra de Esquadria / Bancada", "Serra de Esquadria / Bancada",
    ["serra", "esquadria", "bancada", "corte"]
  ),
  ...generateProducts(
    "corte", "corte-sabre",
    ["DJR187", "DJR189", "JR3070CT", "JR3060T", "JR3050T", "JR140D", "DJR147"],
    ["GSA 18V-LI", "GSA 1200 E", "GSA 1300 PCE", "GSA 1100 E", "GSA 900 E", "GSA 18V-28", "GSA 18V-LI C"],
    "Serra Sabre", "Serra Sabre",
    ["serra", "sabre", "corte"]
  ),
  ...generateProducts(
    "corte", "corte-fita",
    ["LB1200F", "LB1201FL", "2106", "2107F", "LB900F", "ML140", "LB1200F_2"],
    ["GCB 18V-LI", "GCB 35 VE", "BS 170 E", "BS 175 E", "GBS 75 AE", "GCB 35 VE-N", "GCB 18V-LI_2"],
    "Serra de Fita", "Serra de Fita",
    ["serra", "fita", "corte"]
  ),
  ...generateProducts(
    "corte", "corte-marmore",
    ["4100KB", "SG180", "4100NH", "MT230", "9557PBX1", "4101RH", "4114S"],
    ["GDC 14", "GCD 12 JL", "GCS 10 J", "GDC 54", "GMC 14", "GDC 150", "GDC 14-16"],
    "Serra Mármore / Porcelanato", "Serra Mármore / Porcelanato",
    ["serra", "marmore", "porcelanato", "corte"]
  ),
  ...generateProducts(
    "corte", "corte-discos",
    ["D-75547", "D-75615", "D-72699", "D-72714", "D-72721", "D-75621", "D-72829"],
    ["2608608T13", "2608608T24", "2608608T03", "2608608T04", "Standard for Metal disc", "Standard for Inox disc", "Multi Material disc"],
    "Disco de Corte", "Disco de Corte",
    ["disco", "corte"]
  ),

  // Marcenaria
  ...generateProducts(
    "marcenaria", "marc-tupias",
    ["RP0900", "RP1800", "RP2301FC", "RP1110C", "RP2301", "RP1800F", "RT0700C"],
    ["GOF 130", "GOF 1250 CE", "GOF 1600 CE", "GKF 12V-8", "GKF 600", "POF 1400 ACE", "POF 1200 AE"],
    "Tupia / Fresadora", "Tupia / Fresadora",
    ["tupia", "fresadora", "marcenaria"]
  ),
  ...generateProducts(
    "marcenaria", "marc-imersao",
    ["SP6000", "SP6000K1", "SP6000J1", "DSP600", "SP6000J", "DSP180", "SP6000_2"],
    ["GKT 55 GCE", "GKT 66", "GKT 18V-52 GC", "GKS 18V-57 G", "GKS 68 BCG", "GKT 55 BCE", "GKS 185-LI G"],
    "Serra de Imersão", "Serra de Imersão",
    ["serra", "imersao", "guia", "marcenaria"]
  ),
  ...generateProducts(
    "marcenaria", "marc-plaina-desengrossadora",
    ["KP0800", "KP0810", "1911B", "1912B", "2012NB", "2030", "1806B"],
    ["GHO 40-82 C", "GHO 26-82 D", "GHO 15-82", "GHO 10-82", "GHO 16-82", "GHO 12V-20", "PHO 3-82"],
    "Plaina Desengrossadora", "Plaina Desengrossadora",
    ["plaina", "desengrossadora", "marcenaria"]
  ),
  ...generateProducts(
    "marcenaria", "marc-lixadeiras-cinta",
    ["9911", "9903", "9404", "9032", "9033", "9924DB", "9401"],
    ["GBS 75 AE", "GBS 600", "GBS 75 A E", "PBS 75 AE", "PBS 60 A", "GBS 75 A", "GSS 140 A"],
    "Lixadeira de Cinta", "Lixadeira de Cinta",
    ["lixadeira", "cinta", "marcenaria"]
  ),
  ...generateProducts(
    "marcenaria", "marc-grampos",
    ["DST112", "DST112ZJ", "DST113", "DST221", "BST110", "AF505", "AF353"],
    ["GST 18V-LI B (adaptado)", "GKT 55 (adaptado)", "GCN90-30 DG", "GCN 45-15", "GSK 64", "GSK 18V-LI", "GSK 50"],
    "Grampeador / Pinador", "Grampeador / Pinador",
    ["grampo", "fixacao", "grampeador", "pinador", "marcenaria"]
  ),

  // Desbaste e Acabamento
  ...generateProducts(
    "acabamento", "acab-esmerilhadeiras",
    ["GA4530", "GA5030", "GA6030", "GA7020", "GA9020", "DGA454", "DGA456"],
    ["GWS 700", "GWS 750", "GWS 850 C", "GWS 7-125", "GWS 9-125", "GWS 18V-10", "GWX 18V-10"],
    "Esmerilhadeira / Politriz", "Esmerilhadeira / Politriz",
    ["esmerilhadeira", "politriz", "desbaste", "acabamento", "4 1/2", "7", "115mm"]
  ),
  ...generateProducts(
    "acabamento", "acab-lixadeiras-orbitais",
    ["BO4556", "BO5030", "BO5031", "BO6030", "BO6040", "DBO180", "BO3710"],
    ["GSS 140", "GEX 125-1 AE", "GEX 150 AC", "GEX 18V-125 Q", "GOS 18V-28", "GSS 23 AE", "GSS 230 AE"],
    "Lixadeira Orbital / Roto-Orbital", "Lixadeira Orbital / Roto-Orbital",
    ["lixadeira", "orbital", "roto-orbital", "acabamento"]
  ),
  ...generateProducts(
    "acabamento", "acab-multiferramentas",
    ["DTM52", "DTM53", "DTM54", "TM3010C", "DTM51", "6703DW", "1900B"],
    ["GOP 18V-28", "GOP 185-LI", "GOP 18V-EC", "GOP 30-28", "GOP 10.8V-28", "PMF 10.8 LI", "PMF 190 E"],
    "Multiferramenta Oscilante", "Multiferramenta Oscilante",
    ["multiferramenta", "oscilante", "acabamento"]
  ),
  ...generateProducts(
    "acabamento", "acab-lixas",
    ["P-33092", "P-37202", "P-37204", "P-37206", "P-21681", "P-21684", "P-21686"],
    ["Sanding Belt GBS", "Abrasive Sheet set", "Expert for Wood sheets", "Standard for Wood sheets", "Multi Material sheets", "Foam pads set", "Lixa Bosch"],
    "Lixa para Acabamento", "Lixa para Acabamento",
    ["lixa", "acabamento"]
  ),

  // Jardim e Floresta
  ...generateProducts(
    "jardim", "jard-bateria",
    ["DUR192", "DUR368", "DUB185", "DUB362", "DUC122", "DUN461", "DLM380"],
    ["GGS 18V-LI", "GUS 12V-300 (adaptado)", "GHO 18V-LI", "AdvancedLeafBlower 18V-40", "UniversalHedgePole 18V", "UniversalGrassCut 18V-300", "AdvancedGrassCut 18V-34"],
    "Equipamento a Bateria para Jardim", "Equipamento a Bateria para Jardim",
    ["jardim", "floresta", "bateria"]
  ),
  ...generateProducts(
    "jardim", "jard-eletrica",
    ["UC4041A", "ELM3320X", "ELM3800", "ELM4621", "EM2600L", "EM3300L", "ELM3322X"],
    ["AHS 45-26", "AHS 55-26", "AKE 35-19 S", "AKE 40-19 S", "ARM 3200", "ART 27", "ARM 3700"],
    "Equipamento Elétrico para Jardim", "Equipamento Elétrico para Jardim",
    ["jardim", "floresta", "eletrico"]
  ),
  ...generateProducts(
    "jardim", "jard-rocadeiras",
    ["DUR192", "DUR368", "EM2600L", "EM3300L", "EX2650LH", "EX2750", "EM4350L"],
    ["ART 23-18 LI", "ART 26-18 LI", "AFS 23-37", "ART 26 SL", "ART 30-36 LI", "UniversalGrassCut 18V-300", "EasyGrassCut 18V-260"],
    "Roçadeira / Aparador de Grama", "Roçadeira / Aparador de Grama",
    ["rocadeira", "aparador", "grama", "jardim"]
  ),
  ...generateProducts(
    "jardim", "jard-motosserras",
    ["UC4041A", "UC4051A", "EA4300", "EA5000P", "EA6100P", "DUC353", "DUC256"],
    ["UniversalChain 18", "AKE 30-19 S", "AKE 35-19 S", "AKE 40-19 S", "GCM 10 (adaptado)", "AKE 30 S", "AKE 40 S"],
    "Motosserra", "Motosserra",
    ["motosserra", "jardim", "floresta", "serra"]
  ),
  ...generateProducts(
    "jardim", "jard-sopradores",
    ["DUB185", "DUB186", "DUB362", "EBH7650", "EBH8510", "EBH9500", "DUB148"],
    ["GBL 18V-120", "GBL 800E", "GBL 820", "AdvancedLeafBlower 18V-40", "UniversalLeafBlower 18V", "ALB 36 LI", "GBL 700"],
    "Soprador / Aspirador de Folhas", "Soprador / Aspirador de Folhas",
    ["soprador", "aspirador", "folhas", "jardim"]
  ),
  ...generateProducts(
    "jardim", "jard-cortadores-cerca",
    ["UH4861", "UH5261", "UH6261", "DUN600", "DUN461", "UH6570", "UH7580"],
    ["AHS 45-26", "AHS 55-26", "AHS 45-16", "UniversalHedgePole 18", "AdvancedHedgeCut 18V-45-75T", "AHS 50-20 LI", "AHS 48 LI"],
    "Cortador de Cerca Viva", "Cortador de Cerca Viva",
    ["cortador", "cerca", "viva", "jardim"]
  ),

  // Limpeza
  ...generateProducts(
    "limpeza", "limp-lavadoras",
    ["HW1300", "HW110", "HW111", "HW112", "HW140", "HW151", "HW160"],
    ["UniversalAquatak 125", "EasyAquatak 100", "EasyAquatak 110", "AdvancedAquatak 130", "GHP 5-75 X", "GHP 6-14", "GHP 5-14"],
    "Lavadora de Alta Pressão", "Lavadora de Alta Pressão",
    ["lavadora", "pressao", "limpeza"]
  ),
  ...generateProducts(
    "limpeza", "limp-aspiradores-industriais",
    ["VC3012L", "VC4210L", "VC2510", "VC3210LX", "4430D", "VC3000L", "440"],
    ["GAS 15 L", "GAS 20 L SFC", "GAS 25 L SFC", "GAS 35 L SFC", "GAS 50 M SFC", "GAS 55 M AFC", "GAS 35 M AFC"],
    "Aspirador Industrial", "Aspirador Industrial",
    ["aspirador", "industrial", "limpeza"]
  ),
  ...generateProducts(
    "limpeza", "limp-aspiradores-agua-po",
    ["VC4210L", "VC3012L", "DCL180", "DCL184", "DCL500", "VC2512L", "VC4510L"],
    ["GAS 15 L", "GAS 20 L SFC", "GAS 25 L SFC", "GAS 35 L SFC", "GAS 12-25 PL", "GAS 18V-10 L", "GAS 50 M SFC"],
    "Aspirador de Água e Pó", "Aspirador de Água e Pó",
    ["aspirador", "agua", "po", "limpeza"]
  ),
  ...generateProducts(
    "limpeza", "limp-sopradores",
    ["DUB185", "DUB186", "DUB362", "EBH7650", "EBH8510", "UB1103", "UB1100"],
    ["GBL 18V-120", "GBL 800E", "GBL 820", "AdvancedLeafBlower 18V-40", "GHG 20-60", "GHG 23-66", "GBL 700"],
    "Soprador para Limpeza", "Soprador para Limpeza",
    ["soprador", "limpeza"]
  ),

  // Acessórios
  ...generateProducts(
    "acessorios", "ac-baterias-carregadores",
    ["BL1830B", "BL1850B", "BL1860B", "BL4050F", "BL1021B", "DC18RC", "DC18RD"],
    ["GBA 18V 4.0Ah", "GBA 18V 5.0Ah", "ProCORE18V 8.0Ah", "GAL 18V-40", "GAL 18V-80", "GAL 1880 CV", "GBA 12V 2.0Ah"],
    "Bateria / Carregador", "Bateria / Carregador",
    ["bateria", "carregador", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-kits",
    ["DLX2131J", "DLX2221J", "DLX6068", "DK0116G201", "DK0158G201", "DK18027", "DK0116G201_2"],
    ["GSB/GSR 18V-55 Set", "ProKit 18V", "BOSCH 06019G0100", "System Box Set", "GSK 18 LI Set", "GSB+GSR Combo Kit", "GSK 18V-LI Set"],
    "Kit de Acessórios", "Kit de Acessórios",
    ["kit", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-parafusar",
    ["P-21800", "B-44869", "P-48808", "B-53811", "P-47760", "B-28530", "B-07160"],
    ["2607017193", "2607019503", "2607017076", "2607002394", "Screwdriver Bit Set 32pcs", "Impact Bit Set", "Mixed Bit Set"],
    "Bits e Ponteiras", "Bits e Ponteiras",
    ["parafusar", "bits", "ponteiras", "adaptadores", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-serras-laminas",
    ["D-27060", "D-07516", "D-27065", "A-90685", "B-07443", "B-09786", "D-75593"],
    ["T101B", "T111C", "T101AO", "T127D", "Standard for Wood set", "Progressor set", "Carbide set"],
    "Lâminas para Serra", "Lâminas para Serra",
    ["serra", "laminas", "discos", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-armazenagem",
    ["832319-3", "832366-0", "821551-8", "821701-4", "P-71928", "824980-0", "191A12-7"],
    ["SystemBox L", "SystemBox M", "SystemBox S", "L-BOXX 238", "L-BOXX 272", "L-BOXX 374", "Sortimo i-BOXX"],
    "Mala / Caixa de Transporte", "Mala / Caixa de Transporte",
    ["armazenagem", "transporte", "mala", "caixa", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-diversos",
    ["196285-5", "192931-6", "196568-5", "B-65399", "763199-5", "B-39295", "196137-5"],
    ["2608572212", "2608622030", "2608000582", "GDE 68", "GDE 18V-16 C", "GDE 18V", "GDE 18V-16"],
    "Acessório Diverso", "Acessório Diverso",
    ["diversos", "acessorios"]
  ),
  ...generateProducts(
    "acessorios", "ac-jardim-bateria",
    ["BL1830B_jardim", "BL1850B_jardim", "DUR192_acessorios", "DUB185_acessorios", "MKT_JARD_1", "MKT_JARD_2", "MKT_JARD_3"],
    ["GBA 18V 5.0Ah_jardim", "ALS 18V-LI_acessorios", "GBL 18V-120_acessorios", "BOSCH_JARD_1", "BOSCH_JARD_2", "BOSCH_JARD_3", "BOSCH_JARD_4"],
    "Acessório Jardim a Bateria", "Acessório Jardim a Bateria",
    ["jardim", "bateria", "acessorios"]
  ),

  // Abrasivos
  ...generateProducts(
    "abrasivos", "abr-discos-corte",
    ["D-75547", "D-75615", "MKT-DC-1", "MKT-DC-2", "MKT-DC-3", "MKT-DC-4", "MKT-DC-5"],
    ["Disco 115x1.0 Inox", "Disco 115x1.6 Aço", "Disco 180x1.6 Aço", "Disco 230x1.9 Aço", "Disco 115x2.5 Construção", "Standard for Metal 115", "Expert for Inox 115"],
    "Disco de Corte", "Disco de Corte",
    ["disco", "corte", "abrasivos"],
    "Tyrolit"
  ),
  ...generateProducts(
    "abrasivos", "abr-discos-desbaste",
    ["D-70851", "D-70862", "B-42993", "D-70857", "D-70856", "B-42999", "D-70868"],
    ["GWS 700 disc set", "Standard for Metal grinding 115", "Standard for Metal 125", "Standard for Metal 180", "Standard for Metal 230", "Expert for Metal 115", "Expert for Metal 125"],
    "Disco de Desbaste", "Disco de Desbaste",
    ["disco", "desbaste", "abrasivos"],
    "Tyrolit"
  ),
  ...generateProducts(
    "abrasivos", "abr-flap-discs",
    ["D-28271", "D-28323", "D-63728", "D-63741", "D-28440", "D-28452", "D-28453"],
    ["X571 Best for Metal 115", "X581 Best for Metal", "Expert for Metal Flap 125 G40", "Expert for Metal Flap G60", "Expert for Metal Flap G80", "Standard for Metal Flap 115", "Standard for Metal Flap 125"],
    "Disco Flap", "Disco Flap",
    ["flap", "disco", "abrasivos"],
    "Tyrolit"
  ),
  ...generateProducts(
    "abrasivos", "abr-lixas",
    ["P-33092", "P-37202", "P-37204", "P-37206", "P-21681", "P-21684", "P-21686"],
    ["PBS 75 sandpaper set", "Sanding Belt set for GBS", "Abrasive Sheet set", "Expert for Wood sheets", "Standard for Wood sheets", "Multi Material sheets", "Foam pads set"],
    "Lixa Abrasiva", "Lixa Abrasiva",
    ["lixa", "cinta", "orbital", "manual", "abrasivos"],
    "Tyrolit"
  ),
  ...generateProducts(
    "abrasivos", "abr-escovas-polimento",
    ["197397-2", "D-45891", "966103-0", "741409-0", "D-18309", "966102-2", "B-65396"],
    ["2608622130", "2608628701", "2608000584", "2608628703", "Wire Cup Brush 75mm", "Wire Wheel Brush 100mm", "Nylon Brush 115mm"],
    "Escova / Roda de Polimento", "Escova / Roda de Polimento",
    ["escova", "polimento", "roda", "abrasivos"],
    "Tyrolit"
  )
];
