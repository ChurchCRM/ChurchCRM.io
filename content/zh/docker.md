---
title: "使用 Docker 运行 ChurchCRM：轻松安装、优势与托管服务商"
description: "用 Docker 轻松运行 ChurchCRM。通俗指南：Docker 是什么、优势与取舍，以及两条路径：选择已确认的托管服务商，或使用您自己的服务器。"
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, 教会管理软件 Docker, Docker Compose, 自托管教会软件, PikaPods, Elestio, ChurchCRM 托管"
faqs:
  - q: "使用 ChurchCRM 需要懂 Docker 吗？"
    a: >-
      如果选择托管服务商，就不需要。PikaPods 这样的服务商会替您运行 Docker，您只需登录 ChurchCRM。在自己的服务器上运行则需要熟悉服务器的人，我们的文档指南会带他逐步完成。
  - q: "在 Docker 上运行 ChurchCRM 还是免费的吗？"
    a: >-
      软件本身免费，基于 MIT 许可证开源。唯一的费用是运行它的地方：服务商的月度套餐，或您租用的服务器。
  - q: "我们教会的数据存放在哪里？"
    a: >-
      使用服务商时，数据在服务商为您运行的那份 ChurchCRM 中。在自己的服务器上，数据就在那台服务器上。两种情况下，记录都属于您的教会，管理员可以导出全部内容。
  - q: "谁来保持 ChurchCRM 为最新版本？"
    a: >-
      使用托管服务商时，由服务商负责更新。在自己的服务器上，更新由您负责：按照 Docker 指南拉取新镜像并重启即可。
  - q: "以后可以从服务商迁到自己的服务器，或反过来吗？"
    a: >-
      可以。您的数据可以从一处导出，再带到另一处，所以这个选择不是一成不变的。
  - q: "哪家服务商离我们教会最近？"
    a: >-
      请选择离您的会众最近的区域，让页面加载更快。PikaPods 可将教会部署在美国或欧盟。Elestio 在众多云服务商中提供多得多的区域。
---

ChurchCRM 是免费的开源教会管理软件，Docker 是运行它最受欢迎的方式之一。本页用通俗的话解释 Docker，如实说明优势与取舍，并为您指出两条路径中的一条。

**简短回答：** 如果您的教会没有技术人员，请选择能用 Docker 为您运行 ChurchCRM 的托管服务商。如果教会里有人熟悉服务器，请在您自己的服务器上运行我们官方的 Docker 软件包。

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">选择托管服务商</a>
<a class="btn-ed" href="#own-server">在您自己的服务器上运行</a>
</div>

## 通俗地说，Docker 是什么

可以把 Docker 想成软件的集装箱。ChurchCRM 连同运行所需的一切，被装进一个密封的箱子（称为镜像）。任何能打开这个箱子的服务器，都会以同样的方式运行 ChurchCRM，不论服务器上还有什么其他东西。

您不需要知道箱子是怎么做的。ChurchCRM 团队在 [Docker Hub](https://hub.docker.com/r/churchcrm/crm) 上发布官方镜像 `churchcrm/crm`，并提供现成的 Compose 文件，可同时启动 ChurchCRM 及其数据库。

## 教会为什么喜欢用 Docker 运行 ChurchCRM

- **处处结果一致。** 在一台服务器上能用，换一台也能用，意外更少。
- **没有数据库步骤。** 您只需填几项设置，Docker 据此创建数据库，安装向导保持关闭。
- **更新简单。** 要升级到新版本，只需拉取新镜像并重启。
- **容易迁移。** 教会可以先用服务商，之后迁到自己的服务器，或反过来。
- **数据仍属于您。** 您的记录保存在教会掌控、可以导出的数据库中。

## 如实说明取舍

- **仍然需要一个运行的地方。** Docker 不是托管服务。您需要自己的服务器，或能为您运行 Docker 的服务商。
- **除非服务商代管，更新由您负责。** 在自己的服务器上，需要有人安装更新并确认备份可用。
- **在自己的服务器上，懂一点技术会有帮助。** 使用服务商则无需如此。

## 用 Docker 运行 ChurchCRM 的两种方式

| | 托管服务商 | 您自己的服务器 |
| --- | --- | --- |
| 最适合 | 没有技术人员的教会 | 有人熟悉服务器的教会 |
| 谁来设置 Docker | 服务商 | 您 |
| 更新与备份 | 服务商负责更新；在 PikaPods 上，需要由教会连接自己的存储并开启备份（见下方各服务商） | 您负责 |
| 从哪里开始 | [见下方服务商](#provider) | [自有服务器步骤](#own-server) |

<h2 id="provider">路径 1：使用 Docker 托管服务商</h2>

这些服务商已确认用 Docker 运行 ChurchCRM，通过它们完成的安装也已出现在我们的安装报告中。它们是独立公司，ChurchCRM 项目本身不提供托管。

请就近部署。靠近的区域能让工作人员和会友更快打开页面，所以最近的区域是最好的起点。

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** 为您运行 ChurchCRM，自 2026 年 12 月起上线。

- **区域：** 美国或欧盟。
- 您的副本约一分钟就绪，没有安装向导，也没有数据库步骤。
- 更新会先经过测试，再到达您的副本。
- 开启后，每晚备份可存到您教会掌控的存储。
- 可使用您自己的域名，并附带免费安全证书。

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">位于美国或欧洲、想立刻用上 ChurchCRM 的教会的最佳首选。</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">在 PikaPods 上打开 ChurchCRM</a>
</div>

PikaPods 会把 ChurchCRM 托管收入的一部分分给本项目，您无需额外付费。

### Elestio

**Elestio** 已确认提供完全托管的 ChurchCRM 服务，基于我们的生产环境 Docker Compose 配置和 MariaDB 11.4。其 ChurchCRM 页面即将上线，通过 Elestio 完成的安装已出现在我们的报告中。

- **区域：** 横跨 11 家云服务商的 100 多个区域，几乎可以把教会部署在任何靠近的地方。
- Elestio 为每项服务提供独立专用服务器，并负责安装。
- 每日备份，可从控制台恢复；提供安全证书；软件更新在您选定的每周时段内进行。

等 Elestio 的 ChurchCRM 页面上线后，本页会链接过去。在此之前，美国和欧洲以外的教会可以选择自有服务器路径。

### 先选哪家服务商？

| 您的教会所在地 | 建议从这里开始 |
| --- | --- |
| 美国 | PikaPods，美国区域 |
| 欧洲 | PikaPods，欧盟区域 |
| 世界其他地区 | 页面上线后选择最近区域的 Elestio；或您自己的服务器 |

所有托管选择，包括一键安装器和面向非营利组织的免费托管，请见 **[托管页面](/zh/hosting.html)**。

<h2 id="own-server">路径 2：在您自己的服务器上运行</h2>

如果您的教会有懂技术的志愿者，或者只是想把一切掌握在自己手里，官方 Docker 软件包是为真实教会运行 ChurchCRM 的受支持方式。步骤概要：

1. **租一台小型服务器**（常称 VPS），向任何公司租都可以，选在靠近教会的区域。请查看[系统要求](https://docs.churchcrm.io/installation/system-requirements)。
2. **在上面安装 Docker。**
3. **从文档下载我们的 Compose 配置**，填几项设置，例如数据库密码。
4. **启动。** Docker 会创建数据库并启动 ChurchCRM。
5. **做好安全防护。** 按照 [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) 指南操作，然后设置定期备份。

具体的命令和文件都在 **[Docker 安装指南](https://docs.churchcrm.io/installation/docker)** 中，我们会持续更新。技术步骤以该指南为准。

## 继续了解

- **[Docker 安装指南](https://docs.churchcrm.io/installation/docker)**：逐步安装与升级。
- **[Docker Hub 镜像页面](https://hub.docker.com/r/churchcrm/crm)**：官方 `churchcrm/crm` 镜像。
- **[安装页面](/zh/install.html)**：安装 ChurchCRM 的所有方式。
- **[托管页面](/zh/hosting.html)**：ChurchCRM 可以运行的所有地方。
- **[在线演示](/zh/demo.html)**：先用示例数据试用 ChurchCRM，再做选择。
