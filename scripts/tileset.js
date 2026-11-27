/**
 * @file O tileset das Fases: onde cada tile fica no PNG e quais têm propriedades.
 *
 * Lido pelo gerador de Fases (ids e propriedades). A imagem é o `tilemap_packed.png` do
 * Kenney Pixel Platformer 1.2 (CC0), sem margem nem espaçamento; a licença fica ao lado.
 */

/** Ids (base 0) dos tiles no PNG. */
export const TILES = Object.freeze({
  grama: 22,
  terra: 122,
  plataforma: 146,
  cerca: 106,
  bandeira: 111,
  nuvem: 156,
  arbusto: 124,
  mastro: 131,
  /** Placa de madeira lisa, sobre um poste. */
  placa: 86,
  /** Copa de árvore de um tile só: cobre por inteiro o que estiver atrás. */
  folhagem: 16,
  /** Superfície do mar e o mar por baixo dela, no fundo dos vãos do cais. */
  mar: 34,
  marFundo: 54,
});

export const COLUNAS = 20;
export const QUANTIDADE = 180;

/** Licença do pacote Kenney, versionada ao lado da imagem. */
export const LICENCA = 'assets/tiles/LICENSE-kenney.txt';

/** Caminho do PNG a partir da raiz do repositório. */
export const IMAGEM = 'assets/tiles/tileset.png';

/** Nome do tileset no `.tmj` e chave da textura no Phaser. */
export const NOME = 'tileset';

/** Tiles atravessáveis por baixo: o Kiwi sobe por eles e pousa em cima. */
export const UMA_MAO = Object.freeze([TILES.plataforma]);

/**
 * O tileset próprio do Porto, gerado por script na grade de 18×18 (plano B ao Kenney Industrial
 * Expansion, que ainda não está no repositório): contêineres e o concreto do cais. Entra no
 * `.tmj` como segundo tileset, logo depois do Kenney.
 */
export const TILESET_PORTO = Object.freeze({
  nome: 'porto',
  imagem: 'assets/tiles/porto.png',
  colunas: 5,
  quantidade: 5,
});

/** Ids (base 0) dos tiles no PNG do Porto. */
export const TILES_PORTO = Object.freeze({
  conteinerVermelho: 0,
  conteinerAzul: 1,
  conteinerVerde: 2,
  /** Topo do cais. */
  concreto: 3,
  /** O cais por baixo do topo. */
  concretoBase: 4,
});

/**
 * O tileset Industrial Expansion 1.0 do Kenney (CC0), o `tilemap_packed.png` do pacote, sem
 * margem nem espaçamento: o andaime, as vigas, a plataforma de lançamento, os sinalizadores e a
 * linha de combustível da torre do Foguete. Entra no `.tmj` logo depois do Kenney.
 */
export const TILESET_INDUSTRIAL = Object.freeze({
  nome: 'industrial',
  imagem: 'assets/tiles/industrial.png',
  licenca: 'assets/tiles/LICENSE-kenney-industrial.txt',
  colunas: 16,
  quantidade: 112,
});

/** Ids (base 0) dos tiles no PNG Industrial. */
export const TILES_INDUSTRIAL = Object.freeze({
  /** Viga: ponta esquerda, meio e ponta direita. Mão única: o Kiwi sobe por baixo e pousa em cima. */
  vigaEsquerda: 4,
  viga: 5,
  vigaDireita: 6,
  /** Montante do andaime: o topo, o meio que se repete e a base com a sapata. */
  andaimeTopo: 36,
  andaime: 52,
  andaimeBase: 68,
  /** Faixa zebrada do topo da plataforma de lançamento, em dois tiles alternados. */
  zebra: 88,
  zebraAlternada: 89,
  /** Concreto da plataforma de lançamento, em dois tiles alternados. */
  concreto: 1,
  concretoAlternado: 2,
  sinalizadorVermelho: 64,
  sinalizadorAzul: 65,
  /** Linha de combustível na vertical: o topo, o cano que se repete e a base. */
  canoTopo: 59,
  cano: 75,
  canoBase: 107,
});

/**
 * O tileset do foguete, gerado por script na grade de 18×18: o foguete tem 2 tiles de largura,
 * com a coifa em cima, o corpo que se repete, a faixa e os motores embaixo. Entra no `.tmj` depois
 * do Industrial.
 */
export const TILESET_FOGUETE = Object.freeze({
  nome: 'foguete',
  imagem: 'assets/tiles/foguete.png',
  colunas: 2,
  quantidade: 8,
});

/** Ids (base 0) dos tiles no PNG do foguete: cada parte tem a metade esquerda e a direita. */
export const TILES_FOGUETE = Object.freeze({
  coifa: 0,
  corpo: 2,
  faixa: 4,
  motor: 6,
});
