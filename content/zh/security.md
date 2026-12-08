---
title: "安全政策"
description: "了解如何报告 ChurchCRM 的安全漏洞，以及如何获取安全补丁和 CVE 披露公告。"
date: "2026-04-23"
lastmod: "2026-12-08"
---

## 获取安全公告

我们会在 Discord 服务器的 **#security** 频道发布安全补丁公告、CVE 披露信息和依赖项更新通知。

**[加入 Discord](https://discord.gg/tuWyFzj3Nj)**，然后关注 **#security** 频道以获取公告。

请勿就安全问题私信维护者、在 Discord 的其他频道发布漏洞细节，或在公开频道询问尚未披露的漏洞。#security 是仅用于发布公告的只读频道。

---

## 报告漏洞

如果发现可能被攻击者利用的问题，请使用 GitHub 的私密[安全公告](https://github.com/ChurchCRM/CRM/security/advisories/new)功能报告。**请勿为安全漏洞创建公开的 GitHub 议题**。公开披露可能让攻击者在修复发布之前就有机会利用漏洞。

请通过安全公告报告以下问题：

- **跨站脚本（XSS）**：注入恶意脚本
- **SQL 注入**：未经授权访问数据库
- **绕过身份验证或授权**：在没有适当权限的情况下访问数据
- **会话劫持**：窃取或操纵用户会话
- **远程代码执行**：在服务器上运行任意代码
- **敏感数据泄露**：泄露密码、个人信息或财务数据
- **跨站请求伪造（CSRF）**：迫使用户执行非预期的操作

请在报告中附上：

- 漏洞描述及其可能造成的影响
- 复现步骤
- 受影响的版本
- 环境和配置详情
- 概念验证（如有）

我们会在 **一周内** 确认收到报告，并告知你修复进度和时间安排。

如果无法判断问题是否与安全有关，请谨慎处理，通过私密安全公告提交。

---

## 一般问题（非安全问题）

如果问题不构成安全风险，请使用 [GitHub Issues](https://github.com/ChurchCRM/CRM/issues)：

- 用户界面或显示问题
- 功能未按预期运行
- 与安全无关的错误提示或程序崩溃
- 性能问题
- 文档错误
- 安装或升级问题

---

## 支持的版本

我们仅支持 ChurchCRM 的最新版本。安全修复随新版本发布。旧版本仍可获取，但不会发布补丁或将修复移植到旧版。升级前请查看[系统要求](https://docs.churchcrm.io/installation/system-requirements)。

---

## 安全最佳实践

ChurchCRM 应**仅通过 HTTPS 运行**。如果你没有 SSL 证书，可以通过 [Let’s Encrypt](https://letsencrypt.org/) 为任意域名获取免费证书。

在自己的服务器上运行 ChurchCRM？[保护你的安装](https://docs.churchcrm.io/installation/securing-your-installation)指南介绍了如何安全地将其接入互联网：使用内置登录的公共 HTTPS、在前面加一道 Cloudflare Access 或 VPN 等网关，以及为什么保持安装为最新版本很重要，因为安全修复只会发布到最新版本中。

---

## 请勿在演示站点进行安全测试

请勿在 ChurchCRM 的演示环境中进行安全测试。演示环境仅供评估使用。请在自己的本地安装或预发布环境中进行测试。

---

## 开发者安全指南

[项目的 GitHub 仓库](https://github.com/ChurchCRM/CRM)记录了贡献者应遵循的安全最佳实践，包括如何遵守内容安全策略（CSP）。

---

## 联系方式

- **安全报告**：[GitHub 安全公告](https://github.com/ChurchCRM/CRM/security/advisories/new)
- **Discord 的 #security 频道**：[discord.gg/tuWyFzj3Nj](https://discord.gg/tuWyFzj3Nj)，仅用于发布公告
- **一般咨询**：[info@churchcrm.io](mailto:info@churchcrm.io)
