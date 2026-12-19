/**
 * @file Catálogo de Mundos: Economia/Tecnologia com Pecuária, Porto e Foguete jogáveis e o resto "em breve".
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMPORTAMENTO_PREDADOR, MUNDOS, PREDADORES, buscarFase, chaveNomeItem, chaveNomePredador, proximaFase } from '../src/logica/catalogo.js';
import { DICIONARIOS } from '../src/logica/textos.js';

const ASSUNTOS = ['geografia', 'culinaria', 'curiosidades', 'historia', 'economia-tecnologia', 'fauna-flora'];

test('existe um Mundo por Assunto', () => {
  assert.deepEqual(MUNDOS.map((mundo) => mundo.id).sort(), [...ASSUNTOS].sort());
});

test('Economia/Tecnologia é o único Mundo jogável; os outros estão em breve', () => {
  const jogaveis = MUNDOS.filter((mundo) => !mundo.emBreve).map((mundo) => mundo.id);

  assert.deepEqual(jogaveis, ['economia-tecnologia']);
});

test('em Economia/Tecnologia, Pecuária, Porto e Foguete são jogáveis', () => {
  const mundo = MUNDOS.find((candidato) => candidato.id === 'economia-tecnologia');
  const estados = Object.fromEntries(mundo.fases.map((fase) => [fase.id, fase.emBreve]));

  assert.deepEqual(estados, { pecuaria: false, porto: false, foguete: false });
});

test('cada Fase jogável declara mapa, Itens do tema, chaves de Fato e tempo de referência', () => {
  for (const id of ['pecuaria', 'porto', 'foguete']) {
    const fase = buscarFase(id);

    assert.equal(fase.mapa, `assets/mapas/${id}.tmj`);
    assert.ok(fase.itens.length > 0);
    assert.ok(Array.isArray(fase.chavesFato));
    assert.ok(fase.tempoReferencia > 0);
  }
});

test('os Itens do Porto são a Kiwifruta e a caixa de exportação', () => {
  assert.deepEqual(buscarFase('porto').itens, ['kiwifruta', 'caixa']);
});

test('os Itens do Foguete são peças de foguete: o motor e a aleta', () => {
  assert.deepEqual(buscarFase('foguete').itens, ['motor', 'aleta']);
});

test('só o Foguete é uma Fase de subida', () => {
  const deSubida = MUNDOS.flatMap((mundo) => mundo.fases).filter((fase) => fase.subida).map((fase) => fase.id);

  assert.deepEqual(deSubida, ['foguete']);
});

test('cada Fase jogável declara o eixo do parallax: o Foguete, de subida, na vertical; as outras, na horizontal', () => {
  const eixos = Object.fromEntries(MUNDOS.flatMap((mundo) => mundo.fases).map((fase) => [fase.id, fase.parallax]));

  assert.deepEqual(eixos, { pecuaria: 'horizontal', porto: 'horizontal', foguete: 'vertical' });
});

test('Fase desconhecida é recusada', () => {
  assert.throws(() => buscarFase('lua'));
});

test('todo nome de Mundo e de Fase existe nos textos dos dois idiomas', () => {
  const chaves = MUNDOS.flatMap((mundo) => [mundo.chaveNome, ...mundo.fases.map((fase) => fase.chaveNome)]);

  for (const [idioma, dicionario] of Object.entries(DICIONARIOS)) {
    for (const chave of chaves) assert.ok(Object.hasOwn(dicionario, chave), `${idioma} sem ${chave}`);
  }
});

test('toda espécie de Predador do catálogo tem nome nos textos dos dois idiomas', () => {
  for (const [idioma, dicionario] of Object.entries(DICIONARIOS)) {
    for (const especie of PREDADORES) {
      assert.ok(Object.hasOwn(dicionario, chaveNomePredador(especie)), `${idioma} sem o nome de ${especie}`);
    }
  }
});

test('o rato patrulha mais rápido e o gambá-australiano mais devagar que as outras espécies', () => {
  const velocidade = (especie) => COMPORTAMENTO_PREDADOR[especie].velocidade;
  for (const especie of PREDADORES.filter((outra) => outra !== 'rato')) assert.ok(velocidade('rato') > velocidade(especie), especie);
  for (const especie of PREDADORES.filter((outra) => outra !== 'gamba')) assert.ok(velocidade('gamba') < velocidade(especie), especie);
});

test('só o rato tem patrulha curta, só o arminho dá o pulinho e só o gambá-australiano fica em plataformas altas', () => {
  const comQuem = (campo) => PREDADORES.filter((especie) => COMPORTAMENTO_PREDADOR[especie][campo] !== undefined);
  assert.deepEqual(comQuem('patrulhaMaxima'), ['rato']);
  assert.deepEqual(comQuem('pulinho'), ['arminho']);
  assert.deepEqual(comQuem('plataformaAlta'), ['gamba']);
});

test('a próxima Fase é a seguinte do mesmo Mundo, se jogável', () => {
  const fase = (id, emBreve) => ({ id, chaveNome: `fase.${id}`, emBreve, mapa: null, itens: [], chavesFato: [], tempoReferencia: null });
  const mundos = [
    { id: 'm1', chaveNome: 'mundo.m1', emBreve: false, fases: [fase('a', false), fase('b', false), fase('c', true)] },
    { id: 'm2', chaveNome: 'mundo.m2', emBreve: false, fases: [fase('d', false)] },
  ];

  assert.equal(proximaFase('a', mundos)?.id, 'b');
  assert.equal(proximaFase('b', mundos), null, 'a seguinte está em breve');
  assert.equal(proximaFase('d', mundos), null, 'última Fase do Mundo');
});

test('a "Próxima Fase" da Pecuária é o Porto, a do Porto é o Foguete, e o Foguete é a última', () => {
  assert.equal(proximaFase('pecuaria')?.id, 'porto');
  assert.equal(proximaFase('porto')?.id, 'foguete');
  assert.equal(proximaFase('foguete'), null);
});

test('todo Item das Fases do catálogo tem nome nos textos dos dois idiomas', () => {
  const itens = new Set(MUNDOS.flatMap((mundo) => mundo.fases.flatMap((fase) => fase.itens)));

  for (const [idioma, dicionario] of Object.entries(DICIONARIOS)) {
    for (const item of itens) assert.ok(Object.hasOwn(dicionario, chaveNomeItem(item)), `${idioma} sem o nome de ${item}`);
  }
});
