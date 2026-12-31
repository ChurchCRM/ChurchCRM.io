---
title: "在哪里托管 ChurchCRM"
description: "用简单的话说明 ChurchCRM 可以运行的地方：试用演示、一键安装、让服务商为您设置、非营利教会的免费托管，或者您自己的服务器。"
date: "2026-12-06"
lastmod: "2026-12-28"
keywords: "ChurchCRM 托管, 部署 ChurchCRM, Softaculous, PikaPods, RepoCloud, Weeny Cloud, 非营利免费托管, Docker"
---

ChurchCRM 是免费的开源软件（MIT 许可证）。下载和使用都不花钱，提供 50 种语言，用于管理您的人员、家庭、小组、活动、出勤、奉献和财务。

您的教会需要一个让它运行的地方。这个地方通常每月花费几美元。本页列出各种选择，从最简单的开始。

## 简短回答

如果您的教会没有技术人员，可以从 PikaPods 开始；如果您已经在付费购买网站托管，可以用 Softaculous。两者都能让 ChurchCRM 运行起来，您几乎不用做什么。

| 选择 | 适合 | 费用 | 谁负责服务器 |
| --- | --- | --- | --- |
| Softaculous | 已经在付费购买网站托管的教会 | 包含在您的托管中 | 您的托管公司 |
| PikaPods | 立即运行，无需照看服务器 | 每月 US$2.35 起 | PikaPods |
| RepoCloud | 您自己的服务器，安装由对方完成 | 请查看 RepoCloud 的当前价格 | 您 |
| Weeny Cloud | 在您自己的一台小型服务器上一键部署，只需完成一小段设置 | 4 GB 套餐每月 US$8 | 您 |
| InterServer | 美国经过验证的非营利教会 | 免费托管账户；域名另计 | InterServer |
| Docker | 有能照看服务器的人的教会 | 您的服务器费用 | 您 |
| 您自己的服务器（VPS） | 完全掌控设置 | 您的服务器费用 | 您 |

---

## 先从演示开始

在选择托管之前，先试用 **[在线演示](/zh/demo.html)**。它会为您创建一个私人的临时 ChurchCRM 副本，里面填满了虚构信息，您可以四处点击，看看这款软件是否适合您的教会。无需安装，无需付费。

---

## 简单的方法：一键安装

这些服务会为您让 ChurchCRM 运行起来，您几乎不用做什么。它们会为您设置数据库，所以没有任何需要您输入数据库信息的界面。

### Softaculous

如果您的教会已经在付费购买网站托管，请查看控制面板是否包含 **Softaculous**，这是一款在许多托管账户中都有一键安装工具。

Softaculous 提供当前版本的 ChurchCRM。您填写一个简短的表格，它就会为您设置文件和数据库（ChurchCRM 保存您教会信息的地方）。 [Softaculous 安装指南](https://docs.churchcrm.io/installation/softaculous) 会一步步带您完成。

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** 是一项为 ChurchCRM 这类开源软件打造的托管服务。每月 US$2.35 起，您的副本大约一分钟就能准备好。

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">每月 US$2.35 起。您的 ChurchCRM 副本大约一分钟就能准备好，服务器由 PikaPods 为您照看。</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">在 PikaPods 上打开 ChurchCRM</a>
</div>

PikaPods 负责运行方面的事情：更新在到达您的副本之前会先经过测试；开启后，每晚的备份可以存到您自己掌控的存储中。您可以使用自己的域名，并附带免费的安全证书。

它适合想让 ChurchCRM 立即运行、完全不用照看服务器的教会。

---

## 在您自己的服务器上让别人来设置

### RepoCloud

**[RepoCloud](https://repocloud.io/details/churchcrm/)** 为您的教会提供一台专属的小型私人服务器，您拥有对它的完全访问权限（root SSH）。RepoCloud 的助手会按照我们自己的安装指南，为您在那台服务器上安装 ChurchCRM。

安装之后，照看服务器就由您负责。它适合想要自己的服务器、并且有人乐于照看服务器，但不想自己动手安装的教会。

### Weeny Cloud

**[Weeny Cloud](https://weeny.cloud/deploy/churchcrm)** 一键在小型私有服务器上启动 ChurchCRM。4 GB 套餐每月 US$8，服务器重启时，您教会的数据、设置和照片都保持原样。

该部署目前安装的是 ChurchCRM 7.8.8，并支持从该版本升级到当前版本。这条路线仍会使用 ChurchCRM 的设置向导：[Weeny Cloud 配方](https://weeny.cloud/recipes/churchcrm) 会逐步介绍各个画面，包括在哪里找到向导所询问的数据库密码。我们的 [VPS 与云指南](https://docs.churchcrm.io/installation/vps-cloud) 介绍了这种设置。

### InterServer

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** 为美国经过验证的非营利组织（501(c)(3)）教会免费提供其标准网站托管。

免费优惠涵盖托管账户。如果您的教会还没有域名，域名需要另行购买。请准备好出示教会非营利身份的证明，并在安装前查看下面的需求。

---

## 在您自己的服务器上运行

### Docker

ChurchCRM 发布官方 Docker 软件包，我们记录的设置方式是受支持的、为真实教会运行 ChurchCRM 的方式。

您提供一些设置，Docker 就会根据这些设置为您创建数据库。 [Docker 指南](https://docs.churchcrm.io/installation/docker) 介绍了设置方法。 我们的 [Docker 页面](/zh/docker.html) 用通俗的话解释 Docker，并按区域比较托管服务商与自行运行的方式。

### 您自己的服务器

您也可以租一台小型私人服务器（通常称为 VPS），并按照 [自托管安装指南](https://docs.churchcrm.io/installation/self-hosted) 操作。

运行起来之后， [保护您的安装](https://docs.churchcrm.io/installation/securing-your-installation) 指南介绍了如何安全地把它放到互联网上。

---

## 每种选择都需要的条件

无论您选择哪一种，ChurchCRM 运行的地方都需要：

- PHP 8.4 或更高版本
- MySQL 8.4 或更高版本，或 MariaDB 10.11 或更高版本

完整列表在 [系统要求](https://docs.churchcrm.io/installation/system-requirements) 页面上。如果您在签约前向托管公司咨询，这两行就是要问的问题。

准备好安装了吗？ **[安装页面](/zh/install.html)** 会逐一介绍每种方法， **[支持页面](/support.html)** 会说明如何一路获得帮助。
