/**
 * @file Parallax do fundo: cada camada anda com a câmera, mais devagar que o cenário, no eixo da Fase.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAMADAS_FUNDO, deslocamentoDaCamada } from '../src/logica/parallax.js';

const ROLAGEM_Y_MAXIMA = 800;

test('na horizontal, cada camada rola mais devagar que o cenário, e a mais distante, mais devagar ainda', () => {
  const rolagem = { rolagemX: 1000, rolagemY: 0, rolagemYMaxima: 0 };
  const [ceu, montanhas] = CAMADAS_FUNDO.map((camada) => deslocamentoDaCamada(camada, 'horizontal', rolagem).x);

  assert.ok(ceu > 0 && ceu < montanhas);
  assert.ok(montanhas < rolagem.rolagemX);
});

test('na vertical, cada camada desce na tela com fator pequeno à medida que a câmera sobe, sem rolar de lado', () => {
  for (const camada of CAMADAS_FUNDO) {
    const noPe = deslocamentoDaCamada(camada, 'vertical', { rolagemX: 8, rolagemY: ROLAGEM_Y_MAXIMA, rolagemYMaxima: ROLAGEM_Y_MAXIMA });
    const noAlto = deslocamentoDaCamada(camada, 'vertical', { rolagemX: 8, rolagemY: 0, rolagemYMaxima: ROLAGEM_Y_MAXIMA });

    assert.deepEqual(noPe, { x: 0, y: 0 }, camada.id);
    assert.equal(noAlto.x, 0, camada.id);
    assert.ok(noAlto.y > 0 && noAlto.y <= ROLAGEM_Y_MAXIMA * 0.2, `${camada.id}: ${noAlto.y}`);
  }
});

test('na horizontal, a câmera subindo ou descendo não move o fundo na tela', () => {
  for (const camada of CAMADAS_FUNDO) {
    assert.equal(deslocamentoDaCamada(camada, 'horizontal', { rolagemX: 0, rolagemY: 0, rolagemYMaxima: ROLAGEM_Y_MAXIMA }).y, 0);
  }
});

test('o deslocamento é sempre em pixels inteiros, para o fundo não borrar', () => {
  for (const camada of CAMADAS_FUNDO) {
    for (const eixo of ['horizontal', 'vertical']) {
      const { x, y } = deslocamentoDaCamada(camada, eixo, { rolagemX: 123.4, rolagemY: 456.7, rolagemYMaxima: ROLAGEM_Y_MAXIMA });
      assert.ok(Number.isInteger(x) && Number.isInteger(y), `${camada.id} ${eixo}: ${x}, ${y}`);
    }
  }
});
