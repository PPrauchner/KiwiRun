/**
 * @file Os PNGs do jogo estão na grade de 18×18 que o mapa e a cena esperam: o tileset do
 * Kenney (CC0, com a licença versionada) e os sprites do Kiwi e dos Itens gerados por script.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { TILE } from '../src/logica/pulo.js';
import { COLUNAS, IMAGEM, LICENCA, QUANTIDADE, TILESET_FOGUETE, TILESET_INDUSTRIAL, TILESET_PORTO } from '../scripts/tileset.js';
import { desenhoMontanhas, IMAGEM_BOTOES, IMAGEM_ESTEIRA, IMAGEM_GUINDASTE, IMAGEM_OVELHA, IMAGEM_SAMAMBAIA, IMAGEM_SILENCIO, QUADROS_KIWI } from '../scripts/gerar-sprites.js';
import { CEU, MONTANHAS } from '../src/logica/parallax.js';
import { BOTOES, BOTOES_DA_ACAO } from '../src/logica/placa.js';
import { MUNDOS, PREDADORES, imagemItem, imagemPredador } from '../src/logica/catalogo.js';

/**
 * Lê largura e altura do cabeçalho de um PNG.
 *
 * @param {string} caminho - Caminho a partir da raiz do repositório.
 * @returns {Promise<{ largura: number, altura: number }>} As dimensões.
 */
async function dimensoes(caminho) {
  const png = await readFile(new URL(`../${caminho}`, import.meta.url));
  return { largura: png.readUInt32BE(16), altura: png.readUInt32BE(20) };
}

test('o tileset tem todas as colunas e linhas de tiles 18×18 que o mapa declara', async () => {
  const { largura, altura } = await dimensoes(IMAGEM);

  assert.equal(largura, COLUNAS * TILE);
  assert.equal(altura, Math.ceil(QUANTIDADE / COLUNAS) * TILE);
});

test('o tileset Kenney vem com a licença CC0 versionada', async () => {
  const licenca = await readFile(new URL(`../${LICENCA}`, import.meta.url), 'utf8');

  assert.match(licenca, /Kenney/);
  assert.match(licenca, /CC0/);
});

test('o sprite do Kiwi é uma faixa de quadros 18×18', async () => {
  const { largura, altura } = await dimensoes('assets/sprites/kiwi.png');

  assert.equal(altura, TILE);
  assert.equal(largura, QUADROS_KIWI.length * TILE);
});

test('todo Item que o catálogo declara tem seu sprite 18×18 gerado', async () => {
  const itens = MUNDOS.flatMap((mundo) => mundo.fases).flatMap((fase) => fase.itens);

  for (const item of itens) {
    const { largura, altura } = await dimensoes(imagemItem(item));
    assert.deepEqual([largura, altura], [TILE, TILE], item);
  }
});

test('a Samambaia-prateada tem seu sprite 18×18 gerado', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_SAMAMBAIA);

  assert.deepEqual([largura, altura], [TILE, TILE]);
});

test('toda espécie de Predador do catálogo tem seu sprite 18×18 gerado', async () => {
  for (const especie of PREDADORES) {
    const { largura, altura } = await dimensoes(imagemPredador(especie));
    assert.deepEqual([largura, altura], [TILE, TILE], especie);
  }
});

test('a Ovelha tem seu sprite 18×18 gerado', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_OVELHA);

  assert.deepEqual([largura, altura], [TILE, TILE]);
});

test('os ícones de botão das Placas são uma faixa de quadros 18×18, um por botão', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_BOTOES);

  assert.deepEqual([largura, altura], [BOTOES.length * TILE, TILE]);
  for (const botoes of Object.values(BOTOES_DA_ACAO)) {
    for (const botao of botoes) assert.ok(BOTOES.includes(botao), botao);
  }
});

test('o ícone do Silêncio (som cortado) tem seu sprite 18×18 gerado', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_SILENCIO);

  assert.deepEqual([largura, altura], [TILE, TILE]);
});

test('os Itens do Porto, kiwifruta e caixa de exportação, têm sprite 18×18 gerado', async () => {
  for (const item of ['kiwifruta', 'caixa']) {
    const { largura, altura } = await dimensoes(imagemItem(item));
    assert.deepEqual([largura, altura], [TILE, TILE], item);
  }
});

test('o tileset do Porto, gerado por script, tem as colunas e linhas de tiles 18×18 que o mapa declara', async () => {
  const { largura, altura } = await dimensoes(TILESET_PORTO.imagem);

  assert.equal(largura, TILESET_PORTO.colunas * TILE);
  assert.equal(altura, Math.ceil(TILESET_PORTO.quantidade / TILESET_PORTO.colunas) * TILE);
});

test('a esteira tem seu sprite 18×18 gerado', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_ESTEIRA);

  assert.deepEqual([largura, altura], [TILE, TILE]);
});

test('a viga do guindaste tem seu sprite 18×18 gerado', async () => {
  const { largura, altura } = await dimensoes(IMAGEM_GUINDASTE);

  assert.deepEqual([largura, altura], [TILE, TILE]);
});

test('o tileset Industrial do Kenney tem as colunas e linhas de tiles 18×18 que o mapa declara e vem com a licença CC0', async () => {
  const { largura, altura } = await dimensoes(TILESET_INDUSTRIAL.imagem);
  const licenca = await readFile(new URL(`../${TILESET_INDUSTRIAL.licenca}`, import.meta.url), 'utf8');

  assert.equal(largura, TILESET_INDUSTRIAL.colunas * TILE);
  assert.equal(altura, Math.ceil(TILESET_INDUSTRIAL.quantidade / TILESET_INDUSTRIAL.colunas) * TILE);
  assert.match(licenca, /Industrial Expansion/);
  assert.match(licenca, /CC0/);
});

test('o tileset do foguete, gerado por script, tem as colunas e linhas de tiles 18×18 que o mapa declara', async () => {
  const { largura, altura } = await dimensoes(TILESET_FOGUETE.imagem);

  assert.equal(largura, TILESET_FOGUETE.colunas * TILE);
  assert.equal(altura, Math.ceil(TILESET_FOGUETE.quantidade / TILESET_FOGUETE.colunas) * TILE);
});

test('o céu e as nuvens vêm da folha de fundos do Kenney Pixel Platformer, em tiles 24×24', async () => {
  const { largura, altura } = await dimensoes(CEU.imagem);

  assert.equal(largura, CEU.colunas * CEU.tile);
  assert.equal(altura, Math.ceil(CEU.quantidade / CEU.colunas) * CEU.tile);
  assert.ok(CEU.faixa.largura % CEU.tile === 0 && CEU.faixa.altura % CEU.tile === 0);
});

test('a silhueta das montanhas é gerada no tamanho declarado', async () => {
  const { largura, altura } = await dimensoes(MONTANHAS.imagem);

  assert.deepEqual([largura, altura], [MONTANHAS.largura, MONTANHAS.altura]);
});

test('a silhueta das montanhas repete na horizontal sem emenda', () => {
  const topo = (x) => {
    for (let y = 0; y < MONTANHAS.altura; y += 1) if (desenhoMontanhas(x, y) !== null) return y;
    return MONTANHAS.altura;
  };

  assert.ok(Math.abs(topo(MONTANHAS.largura - 1) - topo(0)) <= 1);
  assert.equal(desenhoMontanhas(0, MONTANHAS.altura - 1) !== null, true);
});

test('as peças de foguete, motor e aleta, têm sprite 18×18 gerado', async () => {
  for (const item of ['motor', 'aleta']) {
    const { largura, altura } = await dimensoes(imagemItem(item));
    assert.deepEqual([largura, altura], [TILE, TILE], item);
  }
});
