# PRD - Scaffold-ETH x Buildbear

## Visão Geral
Scaffold-ETH x Buildbear permite criar rapidamente uma testnet privada (com opção de fork da mainnet) para experimentar contratos Solidity, incluindo faucets de token nativo/ERC20 e uma interface para swaps em Uniswap.

## Objetivos
- Objetivo principal: acelerar a prototipação e testes de dApps em uma rede privada com dados realistas.
- Objetivos secundários: facilitar a criação de faucets, oferecer UX de swap e prover integração com ferramentas de desenvolvimento.

## Público-Alvo
Desenvolvedores Web3, engenheiros de smart contracts e equipes de produto que precisam de ambientes isolados para teste.

## Funcionalidades Core
- Criação de testnet privada (com opção de fork da mainnet).
- Faucet de token nativo e faucet ERC20.
- Swap de tokens em Uniswap em ambiente forkado.
- Exploração de blocos/contratos via interface web.

## Requisitos Técnicos
- Framework: React (Create React App) + Ant Design
- UI: Ant Design + tema customizado
- Linguagem: JavaScript/TypeScript (onde aplicável)
- Autenticação: conexão de carteira (sem login tradicional)
- Dados: integrações com Hardhat, Buildbear e subgraph quando necessário
- Deploy: pipeline de build estático (ex.: Surge/S3)

## Requisitos de Segurança (OWASP Top 10)
1. **Broken Access Control**: validar permissões de rotas e ações sensíveis.
2. **Cryptographic Failures**: uso de HTTPS em ambientes públicos e proteção de segredos.
3. **Injection**: sanitização de inputs e validação de parâmetros.
4. **Insecure Design**: threat modeling para fluxos de rede e carteiras.
5. **Security Misconfiguration**: headers seguros e configurações consistentes.
6. **Vulnerable Components**: auditoria periódica de dependências.
7. **Authentication Failures**: sessões de carteira e rate limiting em APIs.
8. **Data Integrity Failures**: validação de payloads e assinaturas.
9. **Security Logging**: logging de eventos críticos sem dados sensíveis.
10. **SSRF**: validação de URLs quando houver integração externa.

## Métricas de Sucesso
- Performance: LCP < 2.5s, FID < 100ms
- Segurança: 0 vulnerabilidades críticas conhecidas
- UX: taxa de conclusão de fluxos críticos > 80%
