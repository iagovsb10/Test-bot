# Regras para Assistentes de IA

## Contexto do Projeto
Scaffold-ETH x Buildbear - Plataforma para criação rápida de testnets privadas com faucets e swaps.

## Regras Obrigatórias

### 1. Segurança (OWASP Top 10)
- SEMPRE validar inputs
- NUNCA expor dados sensíveis em logs
- SEMPRE usar prepared statements onde aplicável
- IMPLEMENTAR rate limiting em APIs públicas
- VALIDAR permissões antes de ações críticas
- SANITIZAR outputs para prevenir XSS

### 2. Padrões de Código
- USE TypeScript quando necessário
- SIGA convenções de nomenclatura do projeto
- IMPLEMENTE error boundaries quando aplicável
- USE async/await ao invés de callbacks
- MANTENHA componentes pequenos e focados

### 3. Performance
- IMPLEMENTE lazy loading para componentes pesados
- USE memoização quando apropriado
- OTIMIZE bundle size
- IMPLEMENTE caching estratégico

### 4. Documentação
- COMENTE lógica complexa
- ATUALIZE docs ao modificar APIs
- MANTENHA README atualizado
- DOCUMENTE decisões arquiteturais

### 5. Git e Versionamento
- Commits atômicos e descritivos
- Branch naming: feature/*, bugfix/*, hotfix/*
- Sempre criar PR antes de merge
- Executar testes antes de push

## APIs e Endpoints

### Endpoints Públicos
Configurar CORS apropriadamente para endpoints que precisam ser públicos.

```typescript
// Exemplo para API pública
export async function POST(req: Request) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  const validation = schema.safeParse(await req.json());
  if (!validation.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400, headers });
  }

  // Processar...
}
```

## Checklist Antes de Commit
- [ ] Código passa no lint sem erros
- [ ] Testes executados com sucesso
- [ ] Sem dados sensíveis expostos
- [ ] Documentação atualizada
- [ ] Segurança verificada (OWASP)
- [ ] Performance otimizada
