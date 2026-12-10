
import { contatos } from '../data/contatos.js';

import {
  criarContato,
  descreverContato,
  formatarAniversario
} from './contato.js';

describe('criarContato', () => {
  test('deve criar a ficha completa de um contato', () => {
    const dados = {
      nome: ' Rafaela Lopes ',
      telefone: ' (11) 91234-5678 ',
      email: ' ',
      grupo: 'amigos',
      aniversario: { dia: 2, mes: 9 }
    };

    expect(criarContato(16, dados)).toEqual({
      id: 16,
      nome: 'Rafaela Lopes',
      telefone: '(11) 91234-5678',
      email: '',
      grupo: 'amigos',
      aniversario: { dia: 2, mes: 9 },
      favorito: false
    });
  });

  test('deve manter o dia do aniversário', () => {
    const contato = criarContato(16, {
      nome: 'Rafaela',
      telefone: '11912345678',
      email: '',
      grupo: 'amigos',
      aniversario: { dia: 2, mes: 9 }
    });

    expect(contato.aniversario.dia).toBe(2);
  });
});

describe('descreverContato', () => {
  test('deve descrever Mariana', () => {
    expect(descreverContato(contatos[0])).toBe(
      'Mariana Souza, (11) 98765-4321, Amigos'
    );
  });

  test('deve descrever Helena', () => {
    expect(descreverContato(contatos[2])).toBe(
      'Helena Martins, (11) 3456-7890, Família'
    );
  });
});

describe('formatarAniversario', () => {
  test('deve formatar o aniversário de Mariana', () => {
    expect(formatarAniversario(contatos[0])).toBe('30/10');
  });

  test('deve colocar zero antes do dia de Fernanda', () => {
    expect(formatarAniversario(contatos[8])).toBe('03/03');
  });

  test('deve mostrar sem data para Daniel', () => {
    expect(formatarAniversario(contatos[10])).toBe('sem data');
  });
});
