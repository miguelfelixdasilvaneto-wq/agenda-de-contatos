
import { criarContato } from './contato.js';

export function proximoId(contatos) {
  if (contatos.length === 0) {
    return 1;
  }

  return Math.max(...contatos.map(contato => contato.id)) + 1;
}

export function adicionarContato(contatos, dados) {
  const novoContato = criarContato(proximoId(contatos), dados);

  return [...contatos, novoContato];
}

export function removerContato(contatos, id) {
  return contatos.filter(contato => contato.id !== id);
}

export function editarContato(contatos, id, mudancas) {
  return contatos.map(contato =>
    contato.id === id
      ? { ...contato, ...mudancas }
      : contato
  );
}
