
import { contatos } from '../data/contatos.js';

import {
  nomesDosContatos,
  buscarPorId,
  buscarContatos,
  ordenarPorNome,
  agruparPorLetra,
  aniversariantesDoMes
} from './lista.js';

describe('nomesDosContatos', () => {
  test('deve retornar os nomes na ordem original', () => {
    expect(nomesDosContatos(contatos)[0]).toBe('Mariana Souza');
  });

  test('deve retornar 15 nomes', () => {
    expect(nomesDosContatos(contatos)).toHaveLength(15);
  });
});

describe('buscarPorId', () => {
  test('deve encontrar Álvaro pelo id 4', () => {
    expect(buscarPorId(contatos, 4).nome).toBe('Álvaro Mendes');
  });

  test('deve retornar undefined para um id inexistente', () => {
    expect(buscarPorId(contatos, 99)).toBeUndefined();
  });
});

describe('buscarContatos', () => {
  test.each([
    ['ana', [1, 5, 7]],
    ['MAR', [1, 3, 15]],
    ['9876', [1, 10, 11]],
    ['zé', []]
  ])('buscarContatos(%s)', (termo, idsEsperados) => {
    expect(buscarContatos(contatos, termo).map(contato => contato.id))
      .toEqual(idsEsperados);
  });

  test('deve retornar todos quando o termo está vazio', () => {
    expect(buscarContatos(contatos, ' ')).toHaveLength(15);
  });
});

describe('ordenarPorNome', () => {
  test('deve colocar Álvaro primeiro e Rafael Gomes por último', () => {
    const ordenados = ordenarPorNome(contatos);

    expect(ordenados[0].nome).toBe('Álvaro Mendes');
    expect(ordenados[ordenados.length - 1].nome).toBe('Rafael Gomes');
  });

  test('não deve alterar a lista original', () => {
    ordenarPorNome(contatos);

    expect(contatos[0].nome).toBe('Mariana Souza');
  });
});

describe('agruparPorLetra', () => {
  test('deve agrupar os contatos pela primeira letra do nome', () => {
    const grupos = agruparPorLetra(contatos);

    expect(grupos.M.map(contato => contato.nome)).toEqual([
      'Mariana Souza',
      'Marcos Teixeira'
    ]);
  });

  test('não deve alterar a lista original', () => {
    agruparPorLetra(contatos);

    expect(contatos[0].nome).toBe('Mariana Souza');
  });
});

describe('aniversariantesDoMes', () => {
  test('deve retornar os aniversariantes de outubro em ordem de dia', () => {
    const aniversariantes = aniversariantesDoMes(contatos, 10);

    expect(aniversariantes.map(contato => contato.nome)).toEqual([
      'Juliana Ribeiro',
      'Mariana Souza'
    ]);
  });

  test('deve retornar uma lista vazia quando não houver aniversariantes', () => {
    expect(aniversariantesDoMes(contatos, 13)).toEqual([]);
  });
});
