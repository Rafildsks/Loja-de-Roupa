# 🗄️ Banco de Dados - BackStage

## Visão Geral

O site BackStage agora utiliza um **banco de dados JSON** (`dados.json`) para armazenar todos os produtos, categorias, preços e informações relacionadas. Isso permite fácil gerenciamento e manutenção de produtos sem alterar o código HTML.

---

## 📋 Estrutura do Banco de Dados

### Arquivo: `dados.json`

```json
{
  "categorias": [
    {
      "id": 1,
      "slug": "camisetas",
      "nome": "Camisetas",
      "emoji": "👕",
      "descricao": "Camisetas variadas"
    }
    // ... mais categorias
  ],
  "produtos": [
    {
      "id": 1,
      "nome": "Camiseta Premium Preta",
      "categoria": "camisetas",
      "preco_original": 89.9,
      "preco_desconto": 59.9,
      "desconto_percentual": 33,
      "emoji": "👕",
      "descricao": "Camiseta premium em algodão 100%",
      "tamanhos": ["P", "M", "G", "GG", "XG"],
      "cores": ["Preta"],
      "avaliacao": 5,
      "reviews": 145,
      "estoque": 50,
      "sku": "CAM001"
    }
    // ... mais produtos
  ]
}
```

---

## 📊 Dados Inclusos

### Categorias (5 total)

1. **Camisetas** (👕) - 3 produtos
2. **Calças** (👖) - 3 produtos
3. **Jaquetas** (🧥) - 3 produtos
4. **Tênis** (👟) - 3 produtos
5. **Acessórios** (🧢) - 3 produtos

**Total: 15 produtos**

---

## 🔄 Como Funciona a Integração

### 1. **Carregamento de Dados**

Quando `produtos.html` é carregado, o JavaScript executa:

```javascript
await carregarDados(); // Carrega dados.json
```

### 2. **Renderização de Produtos**

Os produtos são renderizados dinamicamente para cada aba:

```javascript
renderizarProdutos("camisetas"); // Renderiza camisetas
renderizarProdutos("calcas"); // Renderiza calças
// ... e assim por diante
```

### 3. **Carrinho de Compras**

Cada produto tem um botão com `data-id` que liga ao produto no banco:

```html
<button class="btn-add-cart" data-id="1" data-nome="..." data-preco="...">
  Adicionar ao Carrinho
</button>
```

---

## ➕ Como Adicionar um Novo Produto

1. Abra o arquivo `dados.json`
2. Vá para o array `"produtos"`
3. Adicione um novo objeto seguindo o modelo abaixo:

```json
{
  "id": 16,
  "nome": "Novo Produto",
  "categoria": "camisetas",
  "preco_original": 100.0,
  "preco_desconto": 79.9,
  "desconto_percentual": 20,
  "emoji": "👕",
  "descricao": "Descrição do produto",
  "tamanhos": ["P", "M", "G"],
  "cores": ["Preto", "Branco"],
  "avaliacao": 5,
  "reviews": 0,
  "estoque": 30,
  "sku": "NEW001"
}
```

4. Salve o arquivo
5. Recarregue `produtos.html` - o novo produto aparecerá automaticamente!

---

## ✏️ Como Editar um Produto Existente

1. Localize o produto pelo `id` no arquivo `dados.json`
2. Edite os campos desejados:
   - `nome` - Nome do produto
   - `preco_original` - Preço sem desconto
   - `preco_desconto` - Preço com desconto
   - `estoque` - Quantidade disponível
   - `avaliacao` - Nota de 1 a 5 estrelas
   - `reviews` - Número de avaliações
   - etc.

3. Salve e recarregue a página

---

## 🗑️ Como Remover um Produto

1. Localize o produto no array `"produtos"`
2. Delete o objeto inteiro do produto
3. Salve o arquivo
4. Recarregue a página - o produto desaparecerá automaticamente

---

## 🔍 Campos do Produto

| Campo                 | Tipo   | Descrição                           |
| --------------------- | ------ | ----------------------------------- |
| `id`                  | Número | Identificador único                 |
| `nome`                | Texto  | Nome do produto                     |
| `categoria`           | Slug   | Categoria (camisetas, calcas, etc.) |
| `preco_original`      | Número | Preço sem desconto                  |
| `preco_desconto`      | Número | Preço com desconto                  |
| `desconto_percentual` | Número | % de desconto aplicado              |
| `emoji`               | Texto  | Emoji representativo                |
| `descricao`           | Texto  | Descrição do produto                |
| `tamanhos`            | Array  | Tamanhos disponíveis                |
| `cores`               | Array  | Cores disponíveis                   |
| `avaliacao`           | Número | Nota (1-5)                          |
| `reviews`             | Número | Quantidade de avaliações            |
| `estoque`             | Número | Quantidade em estoque               |
| `sku`                 | Texto  | Código do produto                   |

---

## 🎯 Campos da Categoria

| Campo       | Tipo   | Descrição                               |
| ----------- | ------ | --------------------------------------- |
| `id`        | Número | Identificador único                     |
| `slug`      | Texto  | Slug para URL (camisetas, calcas, etc.) |
| `nome`      | Texto  | Nome da categoria                       |
| `emoji`     | Texto  | Emoji da categoria                      |
| `descricao` | Texto  | Descrição da categoria                  |

---

## 📝 Slugs Disponíveis

Certifique-se de usar apenas estes slugs ao adicionar categorias:

- `camisetas`
- `calcas`
- `jaquetas`
- `tenis`
- `acessorios`

---

## 🚀 Próximas Melhorias

- [ ] Integração com backend (Node.js/Express + MongoDB)
- [ ] Sistema de login de administrador
- [ ] Painel para gerenciar produtos via interface web
- [ ] Arquivo de imagens para cada produto
- [ ] Filtros avançados (preço, tamanho, cor)
- [ ] Sistema de recomendações
- [ ] Histórico de pedidos

---

## ⚠️ Notas Importantes

1. **Backup**: Faça backup do `dados.json` antes de fazer alterações importantes
2. **Formato**: O arquivo DEVE ser JSON válido (sem comentários)
3. **Categorias**: Use sempre minúsculas e sem espaços para slugs
4. **Preços**: Use ponto (.) como separador decimal, não vírgula
5. **Cache**: Às vezes o navegador faz cache do `dados.json`. Limpe o cache ou use Ctrl+Shift+Del se não ver atualizações

---

**Última atualização**: Sistema completamente funcional com 15 produtos e 5 categorias
