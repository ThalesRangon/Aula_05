# Atividade 05 — Arquitetura e UI de Login com React

**Aluno:** Luiz Henrique de Almeida Fernandes

## Sobre o Projeto

Interface de login desenvolvida com React, utilizando componentização, CSS Variables e unidades REM.

## Estrutura de Diretórios

```
src/
├── styles/
│   ├── global.css       # Reset, fontes e configurações base
│   └── theme.css        # Dicionário de variáveis de cores
├── components/
│   ├── Container.jsx    # Wrapper de centralização (Flexbox)
│   ├── MainForm.jsx     # Card do formulário
│   ├── DefaultButton.tsx # Botão customizado (hover com transição)
│   └── DefaultInput.tsx  # Input com suporte a ícones (lucide-react)
├── App.jsx              # Composição principal
└── main.jsx             # Entry point
```

## Variáveis de Tema (theme.css)

| Variável           | Valor     | Uso                              |
|--------------------|-----------|----------------------------------|
| `--primary-color`  | `#6366f1` | Destaque principal e botões      |
| `--secondary-color`| `#4f46e5` | Hover dos botões                 |
| `--bg-dark`        | `#0f172a` | Fundo principal da página        |
| `--bg-card`        | `#1e293b` | Fundo do card de login           |
| `--text-main`      | `#f8fafc` | Títulos e textos importantes     |
| `--text-muted`     | `#94a3b8` | Placeholders e legendas          |
| `--error-color`    | `#ef4444` | Feedback de erro                 |

## Como Executar

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Tecnologias Utilizadas

- React 18
- TypeScript (nos componentes DefaultInput e DefaultButton)
- Vite
- lucide-react (ícones Mail e Lock)
- CSS Variables + Unidades REM

## Destaques de Implementação

- **REM em todo o layout:** garante responsividade ao tamanho de fonte do navegador.
- **CSS Variables:** toda cor vem de `theme.css`, nenhum valor hexadecimal é repetido fora do `:root`.
- **Componentes tipados:** `DefaultInput.tsx` e `DefaultButton.tsx` usam TypeScript com interfaces.
- **Foco acessível:** ao focar um input, a borda muda para `--primary-color`.
- **Hover suave:** o botão transiciona entre `--primary-color` e `--secondary-color` em `0.3s`.
"# Aula_05" 
