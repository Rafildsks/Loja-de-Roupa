# 🛍️ BackStage - E-commerce de Roupas Masculinas

## ✅ Funcionalidades Implementadas

### 1. **Sistema de Abas por Categoria** 👕

- **5 Categorias principais:**
  - 👕 Camisetas
  - 👖 Calças
  - 🧥 Jaquetas
  - 👟 Tênis
  - 🧢 Acessórios

- Cada categoria tem sua própria aba com produtos exclusivos
- Troca visual suave e intuitiva entre categorias
- Indicador visual da aba ativa

### 2. **Carrinho de Compras** 🛒

- Adicionar produtos ao carrinho com um clique
- Contador de itens no header
- Modal com visualização completa do carrinho
- Ver todos os produtos adicionados
- Remover itens individualmente
- Cálculo automático do total
- Carrinho persiste enquanto você navega

### 3. **Sistema de Pagamento** 💳

- **Modal de Pagamento com 3 etapas:**
  1. **Resumo do Pedido** - Lista todos os itens e total
  2. **Dados Pessoais** - Nome, e-mail, telefone
  3. **Endereço de Entrega** - Rua, número, bairro, cidade, CEP

### 4. **Métodos de Pagamento**

- ✅ Cartão de Crédito
- ✅ Cartão de Débito
- ✅ PIX
- Validação automática de campos de cartão
- Formatação de número do cartão
- Validação de data de validade (MM/AA)

### 5. **Página de Sucesso** ✅

- Confirmação do pedido com:
  - Número do pedido único
  - Nome do cliente
  - Total da compra
  - Quantidade de itens
  - Data da compra
- Botão para continuar comprando

### 6. **Validações** ✔️

- E-mail válido
- Campos obrigatórios preenchidos
- Número de cartão com 13+ dígitos
- Data de validade no formato MM/AA
- CVV com 3 dígitos
- Telefone e CEP

### 7. **Interface Responsiva** 📱

- Design mobile-first
- Funciona em desktop, tablet e mobile
- Modais adaptáveis ao tamanho da tela
- Navegação intuitiva

## 🚀 Como Usar

### Passo 1: Navegar pelas Categorias

1. Clique na seção "Nossas Categorias"
2. Clique nos botões de categoria (Camisetas, Calças, etc)
3. Visualize os produtos de cada categoria

### Passo 2: Adicionar ao Carrinho

1. Escolha um produto
2. Clique em "Adicionar ao Carrinho"
3. Veja o contador no 🛒 aumentar

### Passo 3: Abrir o Carrinho

1. Clique no ícone 🛒 no header
2. Revise todos os produtos
3. Remova itens se necessário
4. Clique em "Ir para Pagamento"

### Passo 4: Preencher Dados de Pagamento

1. Preencha seus dados pessoais
2. Digite o endereço de entrega
3. Escolha o método de pagamento
4. Se cartão, preencha os dados

### Passo 5: Confirmar Compra

1. Clique em "Finalizar Compra"
2. Verifique a confirmação
3. Clique em "Continuar Comprando" para fazer mais compras

## 📊 Estrutura de Produtos

> **📌 Os produtos agora são carregados dinamicamente do arquivo `dados.json`!**
> 
> Veja o arquivo `DATABASE.md` para saber como adicionar, editar ou remover produtos.

### Camisetas (3 produtos)

- Camiseta Premium Preta - R$ 59,90
- Camiseta Básica Branca - R$ 49,90
- Camiseta Estampada Azul - R$ 54,90

### Calças (3 produtos)

- Calça Jeans Slim - R$ 99,90
- Calça Chino Bege - R$ 89,90
- Calça Social Cinza - R$ 119,90

### Jaquetas (3 produtos)

- Jaqueta Bomber - R$ 179,90
- Jaqueta Jeans - R$ 139,90
- Casaco Inverno - R$ 219,90

### Tênis (3 produtos)

- Tênis Esportivo - R$ 129,90
- Tênis Casual Preto - R$ 99,90
- Tênis Running - R$ 179,90

### Acessórios (3 produtos)

- Boné Ajustável - R$ 29,90
- Relógio Casual - R$ 129,90
- Luva Premium - R$ 59,90

## 🎨 Recursos de UI/UX

- Animações suaves em transições
- Feedback visual ao adicionar produtos
- Cores intuitivas (amarelo para destaque, roxo para ações)
- Ícones emoji para melhor visualização
- Hover effects em todos os elementos interativos
- Modal com fundo escuro para melhor foco

## 📱 Tecnologias Utilizadas

- HTML5 semântico
- CSS3 com Grid e Flexbox
- JavaScript vanilla (sem dependências)
- Design responsivo
- Validações client-side

## ⚙️ Como Abrir

1. Abra `index.html` em um navegador
2. Navegue pelas categorias e faça suas compras
3. Teste diferentes métodos de pagamento

## 🔒 Observação Importante

Este é um **protótipo educacional**. Em produção:

- Integrar com gateway de pagamento real (Stripe, PayPal, etc)
- Backend para processar pedidos
- Banco de dados para armazenar clientes e pedidos
- HTTPS para segurança
- Verificação de CEP com API
- Integração com transportadora

## 🗄️ Banco de Dados (Novo!)

O site agora utiliza um **banco de dados JSON** para gerenciar produtos e categorias:

- **Arquivo**: `dados.json`
- **Produtos**: 15 itens com informações completas
- **Categorias**: 5 categorias principais
- **Cada produto inclui**: nome, preço, desconto, avaliação, estoque, tamanhos, cores, etc.

### Como gerenciar o banco:

1. **Adicionar produto**: Edite `dados.json` e adicione um novo objeto ao array `produtos`
2. **Editar produto**: Localize o produto pelo `id` e altere os dados
3. **Remover produto**: Delete o objeto do produto no arquivo

Veja o arquivo `DATABASE.md` para instruções detalhadas!

---

**BackStage** - Moda Masculina Premium 👔
