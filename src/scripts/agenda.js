
import { contatos } from '../data/contatos.js';
import {
  descreverContato,
  formatarAniversario
} from '../regras/contato.js';
import { buscarContatos } from '../regras/lista.js';

const termoBusca = process.argv.slice(2).join(' ').trim();

const contatosExibidos = termoBusca
  ? buscarContatos(contatos, termoBusca)
  : contatos;

if (termoBusca) {
  console.log(`Busca: ${termoBusca}`);
  console.log(`${contatosExibidos.length} contato(s) encontrado(s)`);
} else {
  console.log(`Agenda: ${contatos.length} contatos`);
}

for (const contato of contatosExibidos) {
  console.log(
    `${descreverContato(contato)}, aniversário ${formatarAniversario(contato)}`
  );
}
