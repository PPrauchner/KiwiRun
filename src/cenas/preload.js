/**
 * @file Cena Boot/Preload: carrega os assets comuns (efeitos sonoros e música incluídos), aplica o
 * Silêncio gravado e segue para a Tela inicial.
 */
import { PREDADORES, imagemPredador } from '../logica/catalogo.js';
import { CEU, MONTANHAS } from '../logica/parallax.js';
import { chaveEfeito, EFEITOS } from '../logica/efeitos.js';
import { andamentosDoJogo, chaveMusica, faixaMusica } from '../logica/musica.js';
import { aplicarSilencio } from './silencio.js';

export const FONTE = 'kiwirun';
/** Os tilesets das Fases: a chave da textura é o nome do tileset no `.tmj`. */
export const TEXTURA_TILESET = 'tileset';
export const TEXTURA_TILESET_PORTO = 'porto';
export const TEXTURA_TILESET_INDUSTRIAL = 'industrial';
export const TEXTURA_TILESET_FOGUETE = 'foguete';
export const TEXTURA_KIWI = 'kiwi';
export const TEXTURA_SAMAMBAIA = 'samambaia';
export const TEXTURA_OVELHA = 'ovelha';
export const TEXTURA_ESTEIRA = 'esteira';
export const TEXTURA_GUINDASTE = 'guindaste';
/** A faixa de ícones de botão das Placas, um quadro 18×18 por botão (ordem de `BOTOES`). */
export const TEXTURA_BOTOES = 'botoes';
/** O ícone de som cortado, mostrado em toda cena enquanto o Silêncio estiver ligado. */
export const TEXTURA_SILENCIO = 'silencio';
/** O mesmo PNG do tileset, fatiado em quadros 18×18 para sprites como a bandeira do Checkpoint. */
export const TEXTURA_QUADROS_TILESET = 'tileset-quadros';
/** O fundo das Fases: a folha de fundos do Kenney, com o quadro da faixa de céu e nuvens, e as montanhas. */
export const TEXTURA_CEU = 'ceu';
export const QUADRO_FAIXA_CEU = 'faixa';
export const TEXTURA_MONTANHAS = 'montanhas';

/**
 * @param {string} especie - Espécie de Predador do catálogo.
 * @returns {string} A chave da textura da espécie.
 */
export function texturaPredador(especie) {
  return `predador-${especie}`;
}

/** Lado de um quadro de sprite, em pixels (a grade dos tiles). */
const QUADRO = 18;
const QUADROS_ANDAR = Object.freeze([1, 2]);
const QUADROS_POR_SEGUNDO_ANDAR = 8;

export class Preload extends Phaser.Scene {
  constructor() {
    super('preload');
  }

  preload() {
    this.load.bitmapFont(FONTE, 'assets/fonte/kiwirun.png', 'assets/fonte/kiwirun.xml');
    this.load.image(TEXTURA_TILESET, 'assets/tiles/tileset.png');
    this.load.image(TEXTURA_TILESET_PORTO, 'assets/tiles/porto.png');
    this.load.image(TEXTURA_TILESET_INDUSTRIAL, 'assets/tiles/industrial.png');
    this.load.image(TEXTURA_TILESET_FOGUETE, 'assets/tiles/foguete.png');
    this.load.spritesheet(TEXTURA_QUADROS_TILESET, 'assets/tiles/tileset.png', { frameWidth: QUADRO, frameHeight: QUADRO });
    this.load.spritesheet(TEXTURA_KIWI, 'assets/sprites/kiwi.png', { frameWidth: QUADRO, frameHeight: QUADRO });
    this.load.image(TEXTURA_SAMAMBAIA, 'assets/sprites/samambaia.png');
    this.load.image(TEXTURA_OVELHA, 'assets/sprites/ovelha.png');
    this.load.image(TEXTURA_ESTEIRA, 'assets/sprites/esteira.png');
    this.load.image(TEXTURA_GUINDASTE, 'assets/sprites/guindaste.png');
    this.load.spritesheet(TEXTURA_BOTOES, 'assets/sprites/botoes.png', { frameWidth: QUADRO, frameHeight: QUADRO });
    for (const especie of PREDADORES) this.load.image(texturaPredador(especie), imagemPredador(especie));
    this.load.image(TEXTURA_SILENCIO, 'assets/sprites/silencio.png');
    this.load.image(TEXTURA_CEU, CEU.imagem);
    this.load.image(TEXTURA_MONTANHAS, MONTANHAS.imagem);
    for (const [efeito, caminho] of Object.entries(EFEITOS)) this.load.audio(chaveEfeito(efeito), caminho);
    for (const andamento of andamentosDoJogo()) this.load.audio(chaveMusica(andamento), faixaMusica(andamento));
  }

  create() {
    aplicarSilencio(this);
    const { x, y, largura, altura } = CEU.faixa;
    this.textures.get(TEXTURA_CEU).add(QUADRO_FAIXA_CEU, 0, x, y, largura, altura);
    this.anims.create({
      key: 'kiwi-andar',
      frames: this.anims.generateFrameNumbers(TEXTURA_KIWI, { frames: [...QUADROS_ANDAR] }),
      frameRate: QUADROS_POR_SEGUNDO_ANDAR,
      repeat: -1,
    });
    this.scene.start('tela-inicial');
  }
}
