# Landing Page Arigatô - Instruções

## ✅ Implementação Completa

A landing page foi implementada com sucesso! Todas as seções estão funcionando:

- ✅ **Header fixo** com navegação rápida entre seções
- ✅ Hero com gradiente azul claro
- ✅ Sobre a empresa com valores
- ✅ Produtos (6 categorias)
- ✅ Carrossel de catálogos em PDF (3 por página)
- ✅ Formulário de contato integrado com WhatsApp
- ✅ Footer completo

## 🎨 Cores Aplicadas

- **Azul Claro**: `#4FC3F7` (primária - backgrounds, acentos)
- **Vermelho Vivo**: `#FF3B30` (CTAs, destaques)

## 📦 Próximos Passos

### 1. Adicionar Logo
Coloque o logo da Arigatô em:
```
public/logo.png
```
- Tamanho sugerido: 200-300px de largura
- Formato: PNG com fundo transparente

### 2. Adicionar Catálogos em PDF
Coloque os catálogos na pasta:
```
public/catalogs/catalog-1.pdf
public/catalogs/catalog-2.pdf
public/catalogs/catalog-3.pdf
```

Para adicionar mais catálogos, edite o arquivo:
```
app/components/Catalog.tsx
```

E adicione novos itens no array `catalogs`:
```typescript
const catalogs = [
  { id: 1, title: "Catálogo Geral", file: "/catalogs/catalog-1.pdf", description: "Todos nossos produtos" },
  { id: 2, title: "Catálogo Premium", file: "/catalogs/catalog-2.pdf", description: "Linha premium" },
  { id: 3, title: "Catálogo Especial", file: "/catalogs/catalog-3.pdf", description: "Produtos sazonais" },
  { id: 4, title: "Novo Catálogo", file: "/catalogs/catalog-4.pdf", description: "Descrição" },
];
```

### 3. Adicionar Imagens de Produtos (Opcional)
Se quiser usar imagens reais em vez dos ícones, coloque as imagens em:
```
public/images/salmao.jpg
public/images/camarao.jpg
public/images/polvo.jpg
public/images/lula.jpg
public/images/pescados.jpg
public/images/mariscos.jpg
```

## 🚀 Comandos

### Modo Desenvolvimento
```bash
pnpm dev
```
Abra http://localhost:3000 no navegador

### Build para Produção (Estático)
```bash
pnpm build
```
Os arquivos estáticos serão gerados na pasta `out/`

### Visualizar Build Local
Após o build, você pode usar qualquer servidor HTTP estático:
```bash
npx serve out
```

## 📱 Funcionalidades Especiais

### Header de Navegação
- Menu fixo no topo da página
- Links para todas as seções (Início, Sobre, Produtos, Catálogos, Contato)
- Botão direto para WhatsApp
- Efeito de mudança de estilo ao rolar a página
- Menu hambúrguer responsivo em mobile
- Smooth scroll entre seções com offset ajustado

### Carrossel de Catálogos
- Exibe 3 catálogos por página
- Navegação com botões "Anterior" e "Próximo"
- Indicadores de página
- Responsivo: 1 col mobile, 2 tablet, 3 desktop
- Click no card abre o PDF em nova aba

### Formulário WhatsApp
- Validação de campos obrigatórios
- Formatação automática da mensagem
- Abre WhatsApp Web/App com mensagem pré-formatada
- Número configurado: (61) 8311-8785

Formato da mensagem enviada:
```
Olá! Gostaria de mais informações.

Nome: [nome digitado]
Email: [email digitado]
Telefone: [telefone se fornecido]

Mensagem: [mensagem digitada]
```

## 🌐 Deploy

### Opção 1: Vercel (Recomendado)
```bash
# Instalar Vercel CLI
pnpm install -g vercel

# Deploy
vercel --prod
```

### Opção 2: Netlify
1. Faça o build: `pnpm build`
2. Arraste a pasta `out/` para https://app.netlify.com/drop

### Opção 3: Qualquer Servidor Estático
Após o build, faça upload da pasta `out/` para:
- GitHub Pages
- AWS S3 + CloudFront
- Google Cloud Storage
- Servidor de hospedagem tradicional

## 📝 Personalizações

### Alterar Número do WhatsApp
Edite o arquivo `app/components/Contact.tsx` e altere na linha da URL:
```typescript
const whatsappUrl = `https://wa.me/556183118785?text=${formatWhatsAppMessage()}`;
```

### Alterar Informações de Contato
Edite o arquivo `app/components/Contact.tsx` e modifique:
- Telefone exibido
- Email
- Endereço (se adicionar)
- Horário de atendimento

### Alterar Conteúdo
Edite os componentes em `app/components/`:
- `Header.tsx` - Menu de navegação
- `Hero.tsx` - Seção principal
- `About.tsx` - Nossa história e valores
- `Products.tsx` - Produtos
- `Catalog.tsx` - Catálogos
- `Contact.tsx` - Contato
- `Footer.tsx` - Rodapé

### Personalizar Menu de Navegação
Edite o arquivo `app/components/Header.tsx` para modificar:
- Links do menu (adicionar ou remover seções)
- Cor do header ao rolar
- Logo ou texto da marca

## 🎯 Estrutura do Projeto

```
arigato/
├── app/
│   ├── components/
│   │   ├── Header.tsx       (Menu de navegação fixo)
│   │   ├── Hero.tsx         (Hero section)
│   │   ├── About.tsx        (Sobre)
│   │   ├── Products.tsx     (Produtos)
│   │   ├── Catalog.tsx      (Carrossel de PDFs)
│   │   ├── Contact.tsx      (Formulário WhatsApp)
│   │   └── Footer.tsx       (Rodapé)
│   ├── page.tsx             (Página principal)
│   ├── layout.tsx           (Layout e metadata)
│   └── globals.css          (Estilos e cores)
├── public/
│   ├── logo.png             (Adicionar logo aqui)
│   ├── catalogs/            (Adicionar PDFs aqui)
│   │   ├── catalog-1.pdf
│   │   ├── catalog-2.pdf
│   │   └── catalog-3.pdf
│   └── images/              (Imagens opcionais)
├── out/                     (Build estático - gerado)
└── next.config.ts           (Configuração estática)
```

## ✨ Recursos Implementados

- ✅ **Header fixo com navegação** entre todas as seções
- ✅ Design moderno e minimalista
- ✅ Totalmente responsivo (mobile, tablet, desktop)
- ✅ Menu hambúrguer para mobile
- ✅ Cores da marca (azul claro + vermelho vivo)
- ✅ Smooth scrolling entre seções com offset
- ✅ Animações e hover effects
- ✅ Exportação estática (sem servidor Node.js)
- ✅ SEO otimizado (meta tags em português)
- ✅ Integração WhatsApp funcional
- ✅ Carrossel de catálogos interativo
- ✅ Efeitos de scroll no header (muda aparência ao rolar)

## 🐛 Troubleshooting

### Erro ao abrir PDFs
Certifique-se de que os arquivos PDF estão na pasta `public/catalogs/` com os nomes corretos.

### WhatsApp não abre
Verifique se o número está no formato correto: `556183118785` (código do país + DDD + número)

### Build falha
Execute: `pnpm install` para garantir que todas as dependências estão instaladas.

## 📞 Suporte

Se precisar de ajuda, revise este documento ou entre em contato com o desenvolvedor.

---

**Desenvolvido para Arigatô - Distribuidora de Frutos do Mar** 🐟🦐🐙
