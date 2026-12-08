---
title: "Política de segurança"
description: "Saiba como relatar vulnerabilidades no ChurchCRM e acompanhar correções de segurança e divulgações de CVEs."
date: "2026-04-23"
lastmod: "2026-12-08"
---

## Acompanhe os avisos

Publicamos anúncios sobre correções de segurança, divulgações de CVEs e avisos de atualização de dependências no canal **#security** do nosso servidor no Discord.

**[Entre no Discord](https://discord.gg/tuWyFzj3Nj)** e acompanhe o **#security** para receber os avisos.

Evite enviar mensagens diretas aos mantenedores sobre problemas de segurança, publicar detalhes de vulnerabilidades em outros canais do Discord ou perguntar em público sobre vulnerabilidades ainda não divulgadas. O #security é um canal de leitura reservado a avisos.

---

## Como relatar uma vulnerabilidade

Use o recurso privado de [avisos de segurança](https://github.com/ChurchCRM/CRM/security/advisories/new) do GitHub para relatar problemas que podem ser explorados por atacantes. **Não abra uma issue pública no GitHub para relatar uma vulnerabilidade**. A divulgação pública dá aos atacantes tempo para explorar o problema antes que haja uma correção.

Use um aviso de segurança para relatar casos como:

- **Cross-site scripting (XSS)** — injeção de scripts maliciosos
- **Injeção de SQL** — acesso não autorizado ao banco de dados
- **Contorno da autenticação ou da autorização** — acesso a dados sem as permissões necessárias
- **Sequestro de sessão** — roubo ou manipulação de sessões de usuários
- **Execução remota de código** — execução de código arbitrário no servidor
- **Exposição de dados sensíveis** — vazamento de senhas, informações pessoais ou dados financeiros
- **Falsificação de requisições entre sites (CSRF)** — indução de usuários a realizar ações involuntárias

Inclua no relato:

- Descrição da vulnerabilidade e do impacto que ela pode causar
- Passos para reproduzir o problema
- Versões afetadas
- Detalhes do ambiente e da configuração
- Prova de conceito, se disponível

Confirmaremos o recebimento em até **uma semana** e informaremos você sobre a previsão da correção.

Se tiver dúvidas sobre a natureza do problema, use o aviso de segurança por precaução.

---

## Erros sem risco à segurança

Para erros que não representam risco à segurança, use o [GitHub Issues](https://github.com/ChurchCRM/CRM/issues):

- Problemas de interface ou exibição
- Recursos que não funcionam como esperado
- Mensagens de erro ou travamentos sem implicações de segurança
- Problemas de desempenho
- Erros na documentação
- Problemas de instalação ou atualização

---

## Versões com suporte

Somente a versão mais recente do ChurchCRM recebe suporte. As correções de segurança são disponibilizadas em novas versões. Versões anteriores continuam disponíveis sem patches ou adaptações de correções. Consulte os [requisitos do sistema](https://docs.churchcrm.io/installation/system-requirements) antes de atualizar.

---

## Boas práticas de segurança

O ChurchCRM deve **funcionar somente via HTTPS**. Se você ainda não tem um certificado SSL, a [Let’s Encrypt](https://letsencrypt.org/) fornece certificados gratuitos para qualquer domínio.

Você executa o ChurchCRM no seu próprio servidor? O guia [Como proteger sua instalação](https://docs.churchcrm.io/installation/securing-your-installation) mostra como colocá-lo na internet com segurança: HTTPS público com o login integrado, uma proteção à frente, como o Cloudflare Access ou uma VPN, e por que é importante manter a instalação atualizada, já que as correções de segurança chegam apenas à versão mais recente.

---

## Testes nos ambientes de demonstração

Não faça testes de segurança nos ambientes de demonstração do ChurchCRM. A demonstração serve exclusivamente para avaliação. Faça os testes em uma instalação local própria ou em um ambiente de homologação.

---

## Segurança para colaboradores

O [repositório do projeto no GitHub](https://github.com/ChurchCRM/CRM) documenta boas práticas de segurança para colaboradores, incluindo a conformidade com a Política de Segurança de Conteúdo (CSP).

---

## Contato

- **Relatos de segurança** — [aviso de segurança no GitHub](https://github.com/ChurchCRM/CRM/security/advisories/new)
- **#security no Discord** — [discord.gg/tuWyFzj3Nj](https://discord.gg/tuWyFzj3Nj), apenas para avisos
- **Dúvidas gerais** — [info@churchcrm.io](mailto:info@churchcrm.io)
