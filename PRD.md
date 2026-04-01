# PRD — Registrador de Dúvidas de Estudo

## Problema

Estudantes que fazem faculdade e curso ao mesmo tempo acumulam dúvidas
durante as aulas e estudos, mas raramente as anotam no momento em que
surgem. O resultado é que chegam ao fim da aula sem lembrar o que não
entenderam, prejudicando revisões e o aproveitamento das aulas seguintes.

A solução atual costuma ser confiar na memória, anotar em papel solto ou
mandar mensagem pra si mesmo — métodos que se perdem facilmente.

**Usuário específico:** estudante que faz faculdade e curso ao mesmo tempo,
com alto volume de conteúdo e pouco tempo entre uma aula e outra.

## Solução

Um registrador rápido de dúvidas, organizado por matéria, onde o usuário
consegue:

- Anotar uma dúvida rapidamente durante ou após a aula
- Ver todas as dúvidas pendentes por matéria
- Definir a prioridade da dúvida (urgente, normal, pode esperar)
- Definir uma data limite para resolver a dúvida
- Marcar uma dúvida como resolvida e anotar o que aprendeu
- Apagar dúvidas que não fazem mais sentido
- Filtrar dúvidas por status (todas, pendentes, resolvidas)
- Ver o contador de dúvidas pendentes por matéria

Cada item é essencial: sem o registro, não há solução. Sem ver as pendentes,
o usuário não sabe o que falta. Sem prioridade e data limite, dúvidas
urgentes se perdem entre as menos importantes. Sem marcar como resolvida
e anotar o que aprendeu, o conhecimento se perde de novo. Sem deletar,
acumula lixo.

Nada de recursos extras. O que importa é registrar rápido e saber o que
ainda falta resolver.

## Decisões técnicas

### Estrutura da API

**Entidade: `doubts`**

| Campo      | Tipo                          | Descrição                        |
|------------|-------------------------------|----------------------------------|
| id         | string                        | gerado pelo MockAPI              |
| question   | string                        | texto da dúvida                  |
| subject    | string                        | matéria                          |
| resolved   | boolean                       | se já foi resolvida              |
| priority   | 'urgent' \| 'normal' \| 'low' | prioridade da dúvida             |
| dueDate    | string                        | data limite para resolver        |
| answer     | string                        | anotação do que foi aprendido    |
| userId     | string                        | id do usuário dono da dúvida     |
| createdAt  | string                        | data de criação                  |

**Entidade: `users`**

| Campo    | Tipo   | Descrição           |
|----------|--------|---------------------|
| id       | string | gerado pelo MockAPI |
| email    | string | e-mail do usuário   |
| password | string | senha do usuário    |

### Operações

- `GET /doubts` — buscar todas as dúvidas e filtrar por userId no front
- `POST /doubts` — registrar nova dúvida
- `PUT /doubts/:id` — marcar como resolvida ou salvar anotação
- `DELETE /doubts/:id` — remover dúvida
- `GET /users` — buscar usuários para autenticação
- `POST /users` — cadastrar novo usuário

### Por que MockAPI?

O MockAPI foi escolhido por ser gratuito, não exigir instalação local e já
estar disponível na nuvem — resolvendo o problema do deploy da API sem
configuração extra.

### Por que não pedir confirmação ao deletar?

Dúvidas são registros pessoais e temporários. O usuário sabe o que está
apagando. Uma confirmação adicionaria fricção desnecessária para uma ação
que faz parte do fluxo natural de uso — resolver e limpar.