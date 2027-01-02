---
title: "ChurchCRM com Docker: instalação fácil, benefícios e provedores"
description: "Execute o ChurchCRM com Docker de forma simples. Guia em palavras claras: o que é Docker, benefícios e desvantagens, e dois caminhos: um provedor confirmado ou o seu próprio servidor."
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, software de gestão para igrejas Docker, Docker Compose, software para igrejas auto-hospedado, PikaPods, Elestio, hospedagem ChurchCRM"
faqs:
  - q: "Precisamos entender de Docker para usar o ChurchCRM?"
    a: >-
      Não, se você escolher um provedor de hospedagem. Um provedor como o PikaPods executa o Docker por você, e você apenas entra no ChurchCRM. Executar no seu próprio servidor exige alguém à vontade com servidores, e o nosso guia na documentação acompanha cada passo.
  - q: "O ChurchCRM no Docker continua gratuito?"
    a: >-
      O software é gratuito e de código aberto, sob a licença MIT. O único custo é o lugar onde ele roda: o plano mensal de um provedor ou o servidor que você alugar.
  - q: "Onde ficam os dados da nossa igreja?"
    a: >-
      Com um provedor, na cópia do ChurchCRM que o provedor executa para você. No seu próprio servidor, nesse servidor. Nos dois casos os registros pertencem à sua igreja, e os administradores podem exportar tudo.
  - q: "Quem mantém o ChurchCRM atualizado?"
    a: >-
      Com um provedor gerenciado, o provedor cuida das atualizações. No seu próprio servidor, as atualizações são suas: você baixa a nova imagem e reinicia, seguindo o guia do Docker.
  - q: "Podemos mudar depois de um provedor para o nosso servidor, ou o contrário?"
    a: >-
      Sim. Seus dados podem ser exportados de um lugar e levados ao outro, então a escolha não é definitiva.
  - q: "Qual provedor fica mais perto da nossa igreja?"
    a: >-
      Escolha a região mais próxima da sua congregação, para as páginas carregarem rápido. O PikaPods coloca igrejas nos EUA ou na UE. O Elestio oferece muito mais regiões em vários provedores de nuvem.
---

O ChurchCRM é um software de gestão para igrejas, gratuito e de código aberto, e o Docker é uma das formas mais populares de executá-lo. Esta página explica o Docker em palavras claras, mostra com honestidade os benefícios e as desvantagens, e indica um de dois caminhos.

**A resposta curta:** se a sua igreja não tem equipe técnica, escolha um provedor de hospedagem que execute o ChurchCRM com Docker por você. Se alguém na igreja se sente à vontade com servidores, execute o nosso pacote oficial de Docker em um servidor próprio.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">Usar um provedor de hospedagem</a>
<a class="btn-ed" href="#own-server">Executar no seu próprio servidor</a>
</div>

## O que é Docker, em palavras claras

Pense no Docker como um contêiner de carga para software. O ChurchCRM, com tudo o que ele precisa para funcionar, vem embalado em uma caixa lacrada (chamada imagem). Qualquer servidor que consiga abrir a caixa executa o ChurchCRM do mesmo jeito, não importa o que mais exista nesse servidor.

Você não precisa saber como a caixa é construída. A equipe do ChurchCRM publica a imagem oficial, chamada `churchcrm/crm`, no [Docker Hub](https://hub.docker.com/r/churchcrm/crm), junto com um arquivo Compose pronto que inicia o ChurchCRM e o banco de dados juntos.

## Por que as igrejas gostam de executar o ChurchCRM no Docker

- **O mesmo resultado em qualquer lugar.** O que funciona em um servidor funciona em outro, com menos surpresas.
- **Sem tela de banco de dados.** Você preenche algumas configurações, o Docker cria o banco de dados a partir delas e o assistente de instalação permanece fechado.
- **Atualizações simples.** Para passar a uma nova versão, você baixa a nova imagem e reinicia.
- **Fácil de mudar.** Sua igreja pode começar com um provedor e mudar depois para o seu próprio servidor, ou o contrário.
- **Seus dados continuam seus.** Seus registros ficam em um banco de dados que a sua igreja controla e pode exportar.

## Desvantagens, com honestidade

- **Você ainda precisa de um lugar para executá-lo.** O Docker não é um serviço de hospedagem. Você precisa de um servidor próprio ou de um provedor que execute o Docker por você.
- **As atualizações são suas, a menos que um provedor as gerencie.** No seu próprio servidor, alguém precisa aplicar as atualizações e conferir se os backups funcionam.
- **No seu próprio servidor, ajuda ter alguma familiaridade técnica.** Um provedor elimina essa necessidade.

## Duas formas de executar o ChurchCRM com Docker

| | Provedor de hospedagem | Seu próprio servidor |
| --- | --- | --- |
| Ideal para | Igrejas sem equipe técnica | Igrejas com alguém à vontade com servidores |
| Quem configura o Docker | O provedor | Você |
| Atualizações e backups | O provedor cuida das atualizações; no PikaPods, a sua igreja conecta o armazenamento e ativa os backups (veja cada provedor abaixo) | Trabalho seu |
| Por onde começar | [Provedores abaixo](#provider) | [Passos com servidor próprio](#own-server) |

<h2 id="provider">Caminho 1: usar um provedor de hospedagem com Docker</h2>

Estes provedores confirmaram que executam o ChurchCRM com Docker, e as instalações feitas com eles já aparecem nos nossos relatórios de instalação. São empresas independentes, e o projeto ChurchCRM não oferece hospedagem por conta própria.

Implante perto da sua igreja. Uma região próxima faz as páginas carregarem mais rápido para a equipe e os membros, então a região mais próxima é o melhor ponto de partida.

### PikaPods

O **[PikaPods](https://www.pikapods.com/apps/churchcrm)** executa o ChurchCRM por você e está no ar desde dezembro de 2026.

- **Regiões:** Estados Unidos ou União Europeia.
- Sua cópia fica pronta em cerca de um minuto, sem assistente de instalação e sem etapa de banco de dados.
- As atualizações são testadas antes de chegar à sua cópia.
- Backups noturnos podem ir para um armazenamento que a sua igreja controla, depois que você os ativar.
- Você pode usar o seu próprio nome de domínio com um certificado de segurança gratuito.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">A melhor primeira escolha para igrejas nos Estados Unidos ou na Europa que querem o ChurchCRM funcionando logo.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Abrir o ChurchCRM no PikaPods</a>
</div>

O PikaPods compartilha parte da receita de hospedagem do ChurchCRM com o projeto, sem custo adicional para você.

### Elestio

O **Elestio** confirmou um serviço de ChurchCRM totalmente gerenciado, construído sobre a nossa configuração de produção com Docker Compose e MariaDB 11.4. A página do ChurchCRM no Elestio entra no ar em breve, e as instalações do Elestio já aparecem nos nossos relatórios.

- **Regiões:** mais de 100 regiões em 11 provedores de nuvem, podendo colocar uma igreja perto de quase qualquer lugar.
- O Elestio dá a cada serviço o seu próprio servidor dedicado e cuida da instalação.
- Backups diários com restauração por um painel, certificados de segurança e atualizações de software em uma janela semanal que você escolhe.

Quando a página do ChurchCRM no Elestio estiver no ar, esta página vai apontar para ela. Até lá, igrejas fora dos EUA e da Europa podem usar o caminho do servidor próprio.

### Qual provedor primeiro?

| Onde fica a sua igreja | Comece com |
| --- | --- |
| Estados Unidos | PikaPods, região dos EUA |
| Europa | PikaPods, região da UE |
| Outras partes do mundo | Elestio, na região mais próxima, quando a página estiver no ar; ou o seu próprio servidor |

Veja todas as opções de hospedagem, incluindo instaladores de um clique e hospedagem gratuita para entidades sem fins lucrativos, na **[página de hospedagem](/pt/hosting.html)**.

<h2 id="own-server">Caminho 2: executar no seu próprio servidor</h2>

Se a sua igreja tem um voluntário técnico, ou simplesmente quer tudo sob o seu próprio teto, o pacote oficial de Docker é uma forma compatível de executar o ChurchCRM para uma igreja de verdade. Os passos, em resumo:

1. **Alugue um servidor pequeno** (muitas vezes chamado de VPS) de qualquer empresa, em uma região perto da sua igreja. Consulte os [requisitos do sistema](https://docs.churchcrm.io/installation/system-requirements).
2. **Instale o Docker** nele.
3. **Baixe a nossa pilha Compose** na documentação e preencha algumas configurações, como a senha do banco de dados.
4. **Inicie.** O Docker cria o banco de dados e inicia o ChurchCRM.
5. **Proteja.** Siga o guia [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) e depois configure backups regulares.

Os comandos e arquivos exatos estão no **[guia de instalação com Docker](https://docs.churchcrm.io/installation/docker)**, que mantemos atualizado. Esse guia é a fonte de verdade para os passos técnicos.

## Continue daqui

- **[Guia de instalação com Docker](https://docs.churchcrm.io/installation/docker)**: configuração e atualizações passo a passo.
- **[Página da imagem no Docker Hub](https://hub.docker.com/r/churchcrm/crm)**: a imagem oficial `churchcrm/crm`.
- **[Página de instalação](/pt/install.html)**: todas as formas de instalar o ChurchCRM.
- **[Página de hospedagem](/pt/hosting.html)**: todos os lugares onde o ChurchCRM pode rodar.
- **[Demonstração ao vivo](/pt/demo.html)**: experimente o ChurchCRM com dados de exemplo antes de escolher.
