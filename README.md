# Trilha ao Inglês · versão 5

Plataforma front-end de aprendizagem de inglês baseada no planejamento de 100 horas em 10 unidades.

## Como abrir
- Extraia o ZIP.
- Abra `index.html` em um navegador moderno.
- Não precisa instalar dependências nem executar servidor.

## O que funciona
- Configuração inicial de nível (A1–C2) e meta diária (15, 30, 45 ou 60 minutos).
- Navegação entre visão geral, curso, missões, revisões, vocabulário, progresso e configurações.
- Dez unidades com dez aulas estruturadas cada.
- Primeira unidade com explicações e exemplos específicos; unidades seguintes com estrutura de aula e temas preparados para expansão editorial.
- Checagem de conhecimento na primeira unidade e validação de prática oral antes de registrar conclusão.
- Registro de conclusão no navegador.
- Revisões espaçadas programadas em 1, 3, 7 e 30 dias.
- Vocabulário pessoal com busca, inclusão e remoção.
- Gráfico interativo com dados reais das aulas concluídas por unidade.
- Temas Sálvia, Azul névoa, Argila e Lavanda, modo escuro, animações e dicas visuais.
- Preferências e progresso persistidos em localStorage.

## Limitações atuais
- Não há backend, conta de usuário, sincronização entre dispositivos nem áudio gravado.
- As unidades 2 a 10 têm seus roteiros de dez aulas, mas ainda precisam de conteúdo didático completo e questões específicas. Não são apresentadas como aulas finalizadas.
- A atividade oral é autodeclarada, não avaliada automaticamente.
- A meta diária é uma preferência de organização; não existe cronômetro de estudo nesta versão.

## Estrutura
- `index.html`: estrutura da aplicação.
- `styles.css`: identidade visual, temas e responsividade.
- `script.js`: conteúdo, navegação, atividades, estado e persistência local.
