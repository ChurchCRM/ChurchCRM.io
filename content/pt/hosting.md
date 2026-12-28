---
title: "Onde hospedar o ChurchCRM"
description: "Os lugares onde o ChurchCRM pode funcionar, em palavras simples: experimente a demonstração, instale com um clique, deixe um serviço configurar por você, hospedagem gratuita para igrejas sem fins lucrativos, ou seu próprio servidor."
date: "2026-12-06"
lastmod: "2026-12-28"
keywords: "hospedagem ChurchCRM, instalar ChurchCRM, Softaculous, PikaPods, RepoCloud, Weeny Cloud, hospedagem gratuita para organizações sem fins lucrativos, Docker"
---

O ChurchCRM é um software gratuito e de código aberto (licença MIT). Não custa nada baixar nem usar, em 50 idiomas, para suas pessoas, famílias, grupos, eventos, presença, doações e controle financeiro.

O que sua igreja precisa é de um lugar para ele funcionar. Esse lugar costuma custar alguns dólares por mês. Esta página lista as opções, da mais fácil à mais avançada.

## A resposta curta

Se sua igreja não tem equipe técnica, comece pelo PikaPods ou, se já paga por hospedagem web, pelo Softaculous. Ambos colocam o ChurchCRM para funcionar com muito pouco trabalho da sua parte.

| Opção | Ideal para | Custo | Quem cuida do servidor |
| --- | --- | --- | --- |
| Softaculous | Igrejas que já pagam por hospedagem web | Incluído na sua hospedagem | Sua empresa de hospedagem |
| PikaPods | Funcionar de imediato, sem servidor para cuidar | A partir de US$2.35 por mês | PikaPods |
| RepoCloud | Seu próprio servidor, com a instalação feita para você | Veja os preços atuais no RepoCloud | Você |
| Weeny Cloud | Uma implantação com um clique em um servidor pequeno seu, com uma configuração curta para concluir | US$8 por mês pelo plano de 4 GB | Você |
| InterServer | Igrejas sem fins lucrativos verificadas nos Estados Unidos | Conta de hospedagem gratuita; o nome de domínio é à parte | InterServer |
| Docker | Igrejas com alguém que possa cuidar de um servidor | O custo do seu servidor | Você |
| Seu próprio servidor (VPS) | Controle total sobre a configuração | O custo do seu servidor | Você |

---

## Comece pela demonstração

Antes de escolher uma hospedagem, experimente a **[demonstração ao vivo](/pt/demo.html)**. Ela cria uma cópia particular e temporária do ChurchCRM só para você, cheia de informações inventadas, para você clicar e ver como o software se encaixa na sua igreja. Nada para instalar e nada para pagar.

---

## O jeito fácil: um clique

Estes serviços colocam o ChurchCRM para funcionar por você com muito pouco trabalho. Eles configuram o banco de dados, então não há nenhuma tela onde você precise digitar os dados do banco de dados.

### Softaculous

Se sua igreja já paga por hospedagem web, verifique se o painel de controle inclui o **Softaculous**, um instalador de um clique presente em muitas contas de hospedagem.

O Softaculous oferece a versão atual do ChurchCRM. Você preenche um formulário curto, e ele configura os arquivos e o banco de dados (o lugar onde o ChurchCRM guarda as informações da sua igreja) por você. O [guia de instalação com Softaculous](https://docs.churchcrm.io/installation/softaculous) explica passo a passo.

### PikaPods

O **[PikaPods](https://www.pikapods.com/apps/churchcrm)** é um serviço de hospedagem criado para software de código aberto como o ChurchCRM. Ele começa em US$2.35 por mês, e sua cópia fica pronta em cerca de um minuto.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">A partir de US$2.35 por mês. Sua cópia do ChurchCRM fica pronta em cerca de um minuto, e o PikaPods cuida do servidor por você.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Abrir o ChurchCRM no PikaPods</a>
</div>

O PikaPods cuida do funcionamento: as atualizações são testadas antes de chegar à sua cópia, e os backups noturnos podem ir para um armazenamento que você controla, depois que você os ativa. Você pode usar seu próprio nome de domínio com um certificado de segurança gratuito.

Ele serve para uma igreja que quer o ChurchCRM funcionando de imediato, sem nenhum servidor para cuidar.

---

## Terceirize a configuração em um servidor seu

### RepoCloud

O **[RepoCloud](https://repocloud.io/details/churchcrm/)** dá à sua igreja seu próprio servidor privado pequeno, com acesso completo a ele (SSH de root). O assistente do RepoCloud instala o ChurchCRM nesse servidor por você, seguindo nosso próprio guia de instalação.

Depois da instalação, cuidar do servidor é com você. Ele serve para uma igreja que quer seu próprio servidor e tem alguém à vontade para cuidar dele, mas prefere não fazer a instalação sozinha.

### Weeny Cloud

**[Weeny Cloud](https://weeny.cloud/deploy/churchcrm)** inicia o ChurchCRM em um servidor privado pequeno com um clique. O plano de 4 GB custa US$8 por mês, e os dados, as configurações e as fotos da sua igreja permanecem no lugar quando o servidor reinicia.

A implantação instala hoje o ChurchCRM 7.8.8, e a atualização para a versão atual a partir daí é suportada. Essa rota ainda usa o assistente de configuração do ChurchCRM: a [receita do Weeny Cloud](https://weeny.cloud/recipes/churchcrm) percorre as telas, incluindo onde encontrar a senha do banco de dados que o assistente pede. Nosso [guia de VPS e nuvem](https://docs.churchcrm.io/installation/vps-cloud) cobre essa configuração.

### InterServer

A **[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** oferece sua hospedagem web padrão sem custo para igrejas dos Estados Unidos que são organizações sem fins lucrativos verificadas (501(c)(3)).

A oferta gratuita cobre a conta de hospedagem. Um nome de domínio é à parte, se sua igreja ainda não tiver um. Esteja pronto para mostrar uma prova do status sem fins lucrativos da sua igreja, e confira os requisitos abaixo antes de instalar.

---

## Rodar no seu próprio servidor

### Docker

O ChurchCRM publica um pacote oficial do Docker, e a configuração que documentamos é uma maneira com suporte de rodar o ChurchCRM para uma igreja de verdade.

Você fornece algumas configurações, e o Docker cria o banco de dados por você a partir dessas configurações. O [guia do Docker](https://docs.churchcrm.io/installation/docker) cobre a configuração. A nossa [página do Docker](/pt/docker.html) explica o Docker em palavras claras e compara os provedores por região com executá-lo por conta própria.

### Seu próprio servidor

Você também pode alugar um servidor privado pequeno (muitas vezes chamado de VPS) e seguir o [guia de instalação autohospedada](https://docs.churchcrm.io/installation/self-hosted).

Quando estiver funcionando, o guia [Protegendo sua instalação](https://docs.churchcrm.io/installation/securing-your-installation) cobre como colocá-lo na internet com segurança.

---

## O que toda opção precisa

Qualquer que seja a opção escolhida, o lugar onde o ChurchCRM funciona precisa de:

- PHP 8.4 ou mais novo
- MySQL 8.4 ou mais novo, ou MariaDB 10.11 ou mais novo

A lista completa está na página de [requisitos do sistema](https://docs.churchcrm.io/installation/system-requirements). Se você está perguntando a uma empresa de hospedagem antes de contratar, essas duas linhas são as perguntas a fazer.

Pronto para instalar? A **[página de instalação](/pt/install.html)** explica cada método, e a **[página de suporte](/support.html)** explica como obter ajuda no caminho.
