
import { contatos } from '../data/contatos.js';

import {
  proximoId,
  adicionarContato,
  removerContato,
  editarContato
} from './edicao.js';

describe('proximoId', () => {
  test('deve retornar o próximo ID da agenda', () => {
    expect(proximoId(contatos)).toBe(16);
  });

  test('deve retornar 1 quando a lista estiver vazia', () => {
    expect(proximoId([])).toBe(1);
  });
});

describe('adicionarContato', () => {
  test('deve adicionar um novo contato no final da lista', () => {
    const dados = {
      nome: ' Pedro Silva ',
      telefone: ' 11999998888 ',
      email: ' pedro@email.com ',
      grupo: 'amigos',
      aniversario: { dia: 10, mes: 5 }
    };

    const novaLista = adicionarContato(contatos, dados);

    expect(novaLista).toHaveLength(16);
    expect(novaLista[15].id).toBe(16);
    expect(novaLista[15].nome).toBe('Pedro Silva');
  });

  test('não deve alterar a lista original', () => {
    adicionarContato(contatos, {
      nome: 'Pedro',
      telefone: '11999998888',
      email: '',
      grupo: 'amigos',
      aniversario: null
    });

    expect(contatos).toHaveLength(15);
  });
});

describe('removerContato', () => {
  test('deve remover o contato pelo ID', () => {
    const novaLista = removerContato(contatos, 1);

    expect(novaLista).toHaveLength(14);
    expect(novaLista.some(contato => contato.id === 1)).toBe(false);
  });

  test('não deve alterar a lista original', () => {
    removerContato(contatos, 1);

    expect(contatos).toHaveLength(15);
  });
});

describe('editarContato', () => {
  test('deve editar os dados do contato informado', () => {
    const novaLista = editarContato(contatos, 1, {
      telefone: '11911112222'
    });

    expect(novaLista[0].telefone).toBe('11911112222');
    expect(novaLista[0].nome).toBe('Mariana Souza');
  });

  test('não deve alterar a lista original', () => {
    editarContato(contatos, 1, {
      nome: 'Mariana Silva'
    });

    expect(contatos[0].nome).toBe('Mariana Souza');
  });
});
