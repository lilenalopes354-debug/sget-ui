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

Requisitos: Node.js e a API disponível em `http://localhost:8080/api`. Configure o endereço com `VITE_API_URL` se a API estiver em outro host.

```powershell
npm ci
npm run dev
```

O Vite inicia, por padrão, em `http://localhost:5173`. A origem está permitida na configuração CORS local da API.

O acesso exige uma conta criada por um administrador. Configure a conta administrativa inicial na API com `SGET_ADMIN_EMAIL` e `SGET_ADMIN_PASSWORD`; a interface não oferece cadastro público.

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

## Entrega 4 — autenticação, painel e usuários

| Tarefa implementada | Projeto | Status | Commit | Evidência |
|---|---|---|---|---|
| Criar tela de login com mensagens de erro | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`Login.jsx`](src/pages/Login.jsx), integrada a `POST /api/auth/login`. |
| Manter sessão no servidor e restaurar usuário ao recarregar | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`AuthContext.jsx`](src/contexts/AuthContext.jsx), usando cookie de sessão HTTP. |
| Proteger rotas da aplicação para usuários autenticados | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | Guardas de rota em [`App.jsx`](src/App.jsx). |
| Encerrar sessão pela navegação | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | Botão de saída em [`Navbar.jsx`](src/components/Navbar.jsx). |
| Solicitar link de recuperação por e-mail | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`RecuperarSenha.jsx`](src/pages/RecuperarSenha.jsx); SMTP precisa estar configurado na API. |
| Redefinir senha com token e confirmação | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`RedefinirSenha.jsx`](src/pages/RedefinirSenha.jsx), validação de confirmação e comprimento mínimo. |
| Exibir dashboard com contagens de escalas, equipes e colaboradores | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`Dashboard.jsx`](src/pages/Dashboard.jsx), consumindo os três recursos da API. |
| Restringir a área administrativa a administradores | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | Proteção `adminOnly` em [`App.jsx`](src/App.jsx). |
| Criar contas com perfil definido por administrador | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | Formulário em [`Usuarios.jsx`](src/pages/Usuarios.jsx), sem rota pública de cadastro. |
| Listar contas e alterar perfil/status | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | Tabela e operações administrativas em [`Usuarios.jsx`](src/pages/Usuarios.jsx). |
| Enviar cookies de sessão e token CSRF nos pedidos da SPA | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`api.js`](src/services/api.js), `withCredentials` e cabeçalho `X-XSRF-TOKEN`. |
| Configurar fallback de rotas para hospedagem da SPA na Vercel | UI | Implementada | [`45aea57`](https://github.com/lilenalopes354-debug/sget-ui/commit/45aea57) | [`vercel.json`](vercel.json), redirecionando rotas do React Router para a entrada da aplicação. |

`npm run build` e `npm run lint` passaram após estas alterações. Não há suíte automatizada de navegador configurada neste projeto; portanto o build/lint não substitui evidência E2E dos fluxos visuais. A recuperação por e-mail também depende de SMTP e deve ser validada no ambiente implantado. As ações recomendadas no encontro não foram especificadas e não foram presumidas.

## Configuração da interface em produção

- Defina `VITE_API_URL` com a URL base da API; o cliente acrescenta `/api` se o valor não o contiver (por exemplo, `https://pii-sget-api.onrender.com` ou `https://pii-sget-api.onrender.com/api`).
- Configure na API a origem exata da UI em `APP_CORS_ALLOWED_ORIGINS` e a base pública em `APP_UI_BASE_URL`.
- Se UI e API estiverem em sites diferentes, os cookies precisam usar `SameSite=None` e `Secure=true`, com HTTPS nas duas origens.
- A configuração [`vercel.json`](vercel.json) preserva as rotas do React Router em acesso direto e atualização da página.
- O repositório não contém credenciais nem prova de implantação; configure variáveis no provedor e valide os serviços após publicar.
- O build pode ser verificado com `npm run build`; o lint com `npm run lint`.

### Publicar na Vercel

Importe o repositório `sget-ui` na Vercel, mantendo a branch `main` e o diretório raiz do projeto. A configuração versionada define `npm run build`, saída `dist` e fallback para as rotas da SPA. Cadastre `VITE_API_URL` como `https://<dominio-da-api>/api` nas variáveis do projeto e faça um novo deploy. Configure também no Render o CORS com a origem pública da Vercel (ou, preferencialmente, o domínio próprio da UI).

Como a autenticação depende de cookies de sessão e CSRF, o uso dos domínios padrões Vercel/Render pode ser afetado por bloqueios de cookies de terceiros no navegador. Para produção, prefira domínios próprios sob o mesmo domínio registrável, por exemplo `app.exemplo.com` e `api.exemplo.com`, ambos com HTTPS.
