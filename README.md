# Brasa & Sabor Marmitaria

Protótipo profissional de sistema de pedidos online para restaurante/marmitaria, com fluxo de cliente, checkout, simulação visual de Mercado Pago e painel administrativo com dados mockados.

## Como rodar

```bash
npm install
npm run dev
```

Acesse a URL exibida pelo Vite, geralmente `http://localhost:5173`.

## Login administrativo

- E-mail: `admin@restaurante.com`
- Senha: `123456`

## Rotas principais

- `/` - cardápio público
- `/checkout` - carrinho e finalização
- `/pedido-confirmado` - confirmação do pedido
- `/admin/login` - login administrativo
- `/admin/dashboard` - indicadores do dia
- `/admin/pratos` - gestão de disponibilidade dos pratos
- `/admin/pedidos` - gestão e detalhes dos pedidos
- `/admin/configuracoes` - dados mockados do restaurante

## Observações técnicas

- Dados iniciais ficam em `src/data/mockData.ts`.
- Tipos TypeScript ficam em `src/types`.
- Alterações de pratos, pedidos, carrinho e configurações persistem em `localStorage`.
- A integração com Mercado Pago é apenas simulada. O ponto futuro de integração está comentado no fluxo de checkout.
