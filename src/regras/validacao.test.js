
import validarContato from './validacao.js';

const dadosValidos = {
  nome: 'Mariana Souza',
  telefone: '11987654321',
  email: 'mariana@email.com',
  grupo: 'amigos',
  aniversario: { dia: 15, mes: 6 }
};

describe('validarContato', () => {
  test('deve retornar erro quando o nome estiver vazio', () => {
    expect(validarContato({ ...dadosValidos, nome: '' }))
      .toContain('O nome é obrigatório.');
  });

  test('deve retornar erro quando o nome tiver apenas espaços', () => {
    expect(validarContato({ ...dadosValidos, nome: '   ' }))
      .toContain('O nome é obrigatório.');
  });

  test('deve retornar erro quando o telefone estiver vazio', () => {
    expect(validarContato({ ...dadosValidos, telefone: '' }))
      .toContain('O telefone é obrigatório.');
  });

  test('deve retornar erro quando o e-mail for inválido', () => {
    expect(validarContato({ ...dadosValidos, email: 'email-invalido' }))
      .toContain('O e-mail é inválido.');
  });

  test('deve retornar erro quando o grupo for inválido', () => {
    expect(validarContato({ ...dadosValidos, grupo: 'outros' }))
      .toContain('Escolha um grupo válido.');
  });

  test('deve retornar erro quando o dia do aniversário for inválido', () => {
    expect(validarContato({
      ...dadosValidos,
      aniversario: { dia: 32, mes: 1 }
    })).toContain('O aniversário é inválido.');
  });

  test('deve retornar erro quando o mês do aniversário for inválido', () => {
    expect(validarContato({
      ...dadosValidos,
      aniversario: { dia: 10, mes: 13 }
    })).toContain('O aniversário é inválido.');
  });

  test('deve aceitar e-mail e aniversário opcionais vazios', () => {
    expect(validarContato({
      ...dadosValidos,
      email: '',
      aniversario: null
    })).toEqual([]);
  });

  test('deve aceitar todos os dados válidos', () => {
    expect(validarContato(dadosValidos)).toEqual([]);
  });
});
