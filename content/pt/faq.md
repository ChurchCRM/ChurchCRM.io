---
title: "Perguntas Frequentes"
description: "Perguntas comuns sobre instalacao, acesso, solucao de problemas e boas praticas do ChurchCRM."
date: "2026-03-16"
lastmod: "2026-11-28"
layout: faq
faqs:
  - q: "O ChurchCRM e realmente gratuito e open source?"
    a: >-
      O ChurchCRM é software livre e de código aberto sob a licença MIT, sem taxas de licença ou assinatura.

  - q: "Preciso de meu próprio servidor, ou posso instalar o ChurchCRM no meu computador local?"
    a: >-
      Você hospeda o ChurchCRM ou escolhe um provedor independente. O projeto não oferece hospedagem gerenciada. O custo depende do provedor e do plano. Uma conta compatível existente pode evitar custos adicionais. A capacidade depende do tamanho da congregação, do uso, da configuração e dos recursos de hospedagem. requisitos do sistema: <https://docs.churchcrm.io/installation/system-requirements>. Para hospedagem compartilhada, use o Softaculous: <https://docs.churchcrm.io/installation/softaculous>. Para um VPS, o Docker Compose é o caminho padrão: <https://docs.churchcrm.io/installation/docker>

  - q: "Onde posso testar o ChurchCRM antes de instalar?"
    a: >-
      O Softaculous cria uma instância privada e temporária para cada visitante, com acesso completo de administrador. Explore todos os recursos com dados de exemplo de mais de 60 famílias e mais de 230 pessoas. [Softaculous](/pt/demo.html)

  - q: "Quais sao os requisitos do servidor?"
    a: >-
      requisitos do sistema: <https://docs.churchcrm.io/installation/system-requirements>

  - q: "Qual e a forma mais rapida de instalar o ChurchCRM?"
    a: "Siga o guia de instalacao em [/pt/install.html](/pt/install.html). Se o seu provedor tiver Softaculous, normalmente e o caminho mais rapido."
  - q: "Como faço login em uma instalacao nova?"
    a: "Uma instalacao nova cria uma conta admin com usuario `admin` e senha `changeme`. Altere a senha imediatamente apos o primeiro acesso."
  - q: "Vejo \"Too Many Redirects\" ou erros de API. O que verificar?"
    a: "Primeiro verifique se o Apache mod_rewrite esta habilitado e se as regras de reescrita estao corretas."
  - q: "Como resolver Erro Interno do Servidor (500)?"
    a: "Verifique permissoes de arquivos e logs do servidor. Guia oficial: https://docs.churchcrm.io/administration/troubleshooting#500-internal-server-error"
  - q: "Como habilitar depuracao e logs?"
    a: "Ative os logs da aplicacao nas Configuracoes do Sistema e aumente o nivel de erro do PHP durante o diagnostico."
  - q: "Como adicionar logotipo ou papel timbrado com seguranca?"
    a: "Envie o arquivo para o diretorio Images e configure esse caminho nas configuracoes de relatorios. Evite substituir arquivos padrao para nao perder customizacoes em atualizacoes."
  - q: "Onde pedir ajuda ou reportar problemas?"
    a: >-
      A maioria das perguntas no Discord recebe resposta em poucas horas. [Discord](https://discord.gg/tuWyFzj3Nj) · [GitHub Issues](https://github.com/ChurchCRM/CRM/issues) · [Comunique vulnerabilidades em privado pelo GitHub Security Advisories](https://github.com/ChurchCRM/CRM/security/advisories/new). Apenas a versão mais recente tem suporte. Correções de segurança chegam em novas versões. As versões anteriores continuam disponíveis sem patches ou correções retroativas.
  - q: "O que mudou no ChurchCRM 7.x?"
    a: "A maior mudança é a reformulação completa da interface (Tabler/Bootstrap 5), modo escuro, sistema de plugins, mapas com OpenStreetMap sem chave de API e suporte para 50 idiomas."

  - q: "Preciso de uma chave de API do Google Maps?"
    a: "Não. Os mapas usam OpenStreetMap e Leaflet — nenhuma chave de API é necessária."

  - q: "Posso ampliar o ChurchCRM com plugins?"
    a: "Sim. O ChurchCRM inclui um sistema de plugins com um registro comunitário para instalar plugins aprovados diretamente pelo painel de administração."

  - q: "Há modo escuro?"
    a: "Sim. Cada utilizador pode ativar o modo escuro individualmente em Minhas Configurações → Tema."

  - q: "Como faço upgrade de 6.x para 7.x?"
    a: "Faça backup do banco de dados, substitua os ficheiros da aplicação pelo novo pacote e acesse o site. A migração do banco de dados é executada automaticamente na inicialização."

  - q: "Onde ficam os dados da nossa congregação?"
    a: >-
      Os registros da congregação ficam na sua instalação. O projeto não coleta esses dados de forma centralizada. Integrações configuradas pelo administrador podem enviar dados aos respectivos provedores. Por padrão, o aplicativo envia ao PostHog relatórios de erros, eventos de instalação e atualização e informações do sistema. As visualizações de página só são enviadas se um administrador escolher o nível Full. Os dados da igreja nunca são enviados.


---

Respostas rápidas para as dúvidas mais comuns sobre configuração, operação e suporte do ChurchCRM.
