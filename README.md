# Medições em TypeScript

Projecto simples, sem frameworks, para praticar TypeScript: tipos, interfaces, uniões, funções genéricas e tratamento de erros.

## Como correr

Requisito: Node.js (versão LTS, em nodejs.org).

```bash
npm install     # instala o TypeScript
npm run build   # compila src/ para dist/
npm start       # executa o programa
```

Se `npm run build` mostrar erros, lê a primeira linha: indica o ficheiro e a linha onde está o problema.

## O que o código mostra

- `type NivelRadiacao`: só aceita os três textos definidos. Escrever `"Normall"` dá erro de compilação.
- `interface Medicao`: descreve a forma de um objeto.
- `type Resultado`: uma de duas formas, conforme `ok` seja `true` ou `false`. Depois de `if (r.ok)`, o TypeScript sabe que `r.medicao` existe.
- `filtrar<T>`: uma função genérica, que funciona para qualquer tipo.

## Exercícios

Faz estes por ordem, e corre `npm run build && npm start` depois de cada um.

1. **Adiciona uma medição** com um local e uma dose à lista de `resultados`.
2. **Cria uma função** `contarPorNivel(medicoes: Medicao[])` que devolve quantas medições há em cada nível. Usa `Record<NivelRadiacao, number>` como tipo de retorno. Se faltar um nível, o TypeScript avisa.
3. **Quebra de propósito:** muda `"Normal"` na função `classificar` para `"Normall"`, corre `npm run build` e lê a mensagem de erro. Depois repõe o código.
