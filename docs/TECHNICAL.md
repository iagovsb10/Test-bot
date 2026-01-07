# Documentação Técnica - Scaffold-ETH x Buildbear

## Arquitetura
Monorepo com apps e serviços organizados por pacotes.

## Frontend
- **Framework**: React (Create React App)
- **Estilização**: Ant Design + tema customizado
- **Estado**: React Hooks + Context onde necessário
- **Validação**: validações locais com schema específico por feature

## Backend
- **Hardhat**: scripts e contratos em `packages/hardhat`
- **Subgraph**: indexação em `packages/subgraph`
- **Serviços auxiliares**: integrações em `packages/services`

## Segurança
- Headers de segurança em ambientes públicos
- Sanitização de inputs em formulários e parâmetros de API
- Prevenção de XSS em renderização de dados externos

## Padrões de Código

### Estrutura de Pastas
```
packages/
  react-app/
    src/
      components/       # Componentes reutilizáveis
      hooks/            # Hooks personalizados
      helpers/          # Utilitários
      views/            # Páginas/rotas
      themes/           # Tema Ant Design
  hardhat/              # Contratos e scripts
  services/             # Serviços auxiliares
  subgraph/             # Indexação
src/
  lib/
    security/           # Funções de segurança compartilhadas
    mock-data/          # Mock data para desenvolvimento
```

### Convenções
- Componentes: PascalCase
- Funções utilitárias: camelCase
- Constantes: UPPER_SNAKE_CASE
- Arquivos: kebab-case

## APIs e Endpoints

### Padrões de API
- Versionamento: `/api/v1/`
- Autenticação: baseada em carteira (quando aplicável)
- Rate limiting: 100 req/min (serviços públicos)

### Endpoints Públicos
- Documentar conforme as integrações de cada serviço.

## Mock Data Strategy
Inicialmente, o projeto utiliza dados mockados para acelerar o desenvolvimento:
- Dados armazenados em `src/lib/mock-data/`
- Simular delays de rede para realismo
- Estrutura preparada para migração futura para fonte real

## Segurança

### Headers HTTP
```typescript
// middleware.ts
const securityHeaders = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';",
};
```

### Validações
Toda entrada de dados deve ser validada antes do processamento.
