# SGET UI

Interface web do Sistema de Gestão de Escalas de Trabalho (SGET), integrada à API REST do projeto [`pii-sget-api-`](https://github.com/lilenalopes354-debug/pii-sget-api-).

## Tecnologias

- JavaScript (React)
- React 19
- React Router 7
- Axios
- Vite 8
- Oxlint

## Executar localmente

Requisitos: Node.js e a API disponível em `http://localhost:8080/api`.

```powershell
npm ci
npm run dev
```

O Vite inicia, por padrão, em `http://localhost:5173`. A origem está permitida na configuração CORS local da API.

## Verificações disponíveis

```powershell
npm run build
npm run lint
```

O projeto ainda não declara uma suíte de testes automatizados para a interface. Build e lint verificam compilação e regras estáticas; não substituem a validação manual dos fluxos no navegador.

## Tarefas da UI implementadas

A tabela separa os fluxos observáveis na interface para facilitar a conferência do mínimo de oito tarefas. O status do Trello foi deixado de fora conforme o escopo atual.

| Tarefa implementada | Projeto | Commit | Evidência no projeto |
|---|---|---|---|
| Configurar rotas para listagem, cadastro e edição | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Rotas em [`App.jsx`](src/App.jsx). |
| Adicionar navegação global para lista e cadastro | UI | [`010d44c`](https://github.com/lilenalopes354-debug/sget-ui/commit/010d44c4a20e6f95e63bb3987c7d5facfa876cfc) | [`Navbar.jsx`](src/components/Navbar.jsx), renderizada em [`App.jsx`](src/App.jsx). |
| Consultar e exibir escalas existentes | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Requisição e renderização em [`ListaEscalas.jsx`](src/pages/ListaEscalas.jsx); fluxo de navegador validado manualmente. |
| Exibir estado vazio quando não há escalas | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Estado vazio em [`ListaEscalas.jsx`](src/pages/ListaEscalas.jsx). |
| Abrir e preencher formulário de nova escala | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Formulário e campos obrigatórios em [`NovaEscala.jsx`](src/pages/NovaEscala.jsx). |
| Carregar equipes para seleção no cadastro | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Consulta de `/equipes` e seleção em [`NovaEscala.jsx`](src/pages/NovaEscala.jsx). |
| Enviar cadastro de escala para a API | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Envio `POST` em [`NovaEscala.jsx`](src/pages/NovaEscala.jsx); criação e retorno à lista validados manualmente. |
| Carregar os dados de uma escala existente para edição | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Consulta da escala e das equipes em [`EditarEscala.jsx`](src/pages/EditarEscala.jsx). |
| Enviar atualização da escala para a API | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Envio `PUT` em [`EditarEscala.jsx`](src/pages/EditarEscala.jsx); alteração validada manualmente na lista. |
| Excluir escala com confirmação e atualizar listagem | UI | [`4dad404`](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619) | Confirmação, `DELETE` e recarga em [`ListaEscalas.jsx`](src/pages/ListaEscalas.jsx); remoção validada manualmente. |

O commit que documenta a matriz de tarefas e a validação é [`c01609e`](https://github.com/lilenalopes354-debug/sget-ui/commit/c01609edf9e40deae88041d6e0e3d7031ea40a01). A validação desta sessão está resumida em [Validação executada](#validação-executada). Esses itens descrevem comportamentos do código; não afirmam vínculo ou status em cartões do Trello.

## Validação executada

No ambiente de desenvolvimento, `npm run build` e `npm run lint` concluíram com sucesso. Também foi validado manualmente no navegador, com a API e o Vite locais:

1. A listagem carregou escalas reais da API.
2. Uma escala temporária foi criada pelo formulário e apareceu na lista.
3. A escala foi editada e a alteração apareceu na lista.
4. A escala temporária foi excluída e deixou de aparecer na lista.

Este fluxo foi uma verificação manual nesta sessão; o repositório ainda não inclui uma suíte automatizada de navegador nem capturas persistidas. Se a entrega exigir imagens, capture as telas da listagem, do cadastro e da edição durante uma nova execução; imagens estáticas de recursos do projeto não comprovam esses fluxos.

## Histórico da implementação

- [`4dad404` — Entrega 3: Interface completa com CRUD de escalas](https://github.com/lilenalopes354-debug/sget-ui/commit/4dad4044b1dff445c31d2bd79bc4c21007e30619)
- [`010d44c` — Adiciona barra de navegação global](https://github.com/lilenalopes354-debug/sget-ui/commit/010d44c4a20e6f95e63bb3987c7d5facfa876cfc)

O histórico completo e o estado atual estão no [repositório GitHub da interface](https://github.com/lilenalopes354-debug/sget-ui).
