const { 
    adicionarTarefa, 
    concluirTarefa, 
    listarTarefas 
} = require('./modules/tarefas');

const { 
    tarefasPorPrioridade, 
    gerarIdsTarefas, 
    paginar 
} = require('./modules/geradores');

adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

concluirTarefa(1);

console.log('\n--- Tarefas de Alta Prioridade ---');
const todasAsTarefas = listarTarefas();
const iteradorAlta = tarefasPorPrioridade(todasAsTarefas, 'alta');
for (const tarefa of iteradorAlta) {
    console.log(`[${tarefa.id}] ${tarefa.titulo} (Concluída: ${tarefa.concluida})`);
}

console.log('\n--- Paginação (Páginas 1 e 2) ---');
const paginas = paginar(todasAsTarefas, 3);
console.log('Página 1:', paginas.next().value);
console.log('Página 2:', paginas.next().value);

console.log('\n--- Desafio: Geração de 5 IDs ---');
const geradorDeIds = gerarIdsTarefas('TASK');
for (let i = 0; i < 5; i++) {
    console.log(geradorDeIds.next().value);
}