
import { contatos } from '../data/contatos.js';
import {
  descreverContato,
  formatarAniversario
} from '../regras/contato.js';
import {
  buscarContatos,
  ordenarPorNome,
  agruparPorLetra
} from '../regras/lista.js';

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

const contatosOrdenados = ordenarPorNome(contatosExibidos);
const grupos = agruparPorLetra(contatosOrdenados);

for (const letra of Object.keys(grupos).sort()) {
  console.log(`\n${letra}`);

  for (const contato of grupos[letra]) {
    console.log(
      `${descreverContato(contato)}, aniversário ${formatarAniversario(contato)}`
    );
  }
}
