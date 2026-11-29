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

## Funcionalidades da interface

1. Navegação entre a lista, o cadastro e a edição de escalas por rotas.
2. Barra de navegação global com atalhos para a listagem e o cadastro.
3. Carregamento e exibição das escalas existentes.
4. Apresentação de estado vazio quando não há escalas.
5. Abertura do formulário de nova escala.
6. Carregamento das equipes para seleção no formulário.
7. Validação de campos obrigatórios e envio do cadastro à API.
8. Carregamento dos dados da escala e das equipes ao abrir a edição.
9. Envio das alterações da escala à API.
10. Exclusão de escala após confirmação e atualização da listagem.

Esses itens descrevem fluxos e comportamentos encontrados nos componentes; não representam cartões do Trello.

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
