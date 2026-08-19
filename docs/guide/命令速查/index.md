# 命令速查

这里是按插件整理的**玩家可用命令**全表（管理端命令不收录）。各场景教程见左侧导航。

::: tip 权限说明
不同信任等级开放的权限不同，若提示无权限说明尚未对你开放，正常游玩会自动升级。部分命令在对应教程页有详细示例。
:::

## 账号与登录

### AuthMe（注册登录）

| 命令 | 说明 |
|------|------|
| `/register <密码> <确认密码>` | 注册 |
| `/login <密码>` | 登录 |
| `/logout` | 登出 |
| `/changepassword <旧> <新>` | 改密码 |
| `/unregister <密码>` | 注销账号 |
| `/email <子命令>` | 邮箱绑定/找回 |
| `/totp` | 两步验证 |
| `/captcha` / `/verification` | 验证码 |

### FastLogin（正版绑定）

| 命令 | 说明 |
|------|------|
| `/premium` | 标记为正版（自动登录） |
| `/cracked` | 取消正版绑定 |

### GuideViewer（指南书）

| 命令 | 说明 |
|------|------|
| `/guide` | 打开默认指南书 |
| `/guide <书名>` | 打开指定指南书 |
| `/guide <书名> give` | 领取指南书实体书 |

## 聊天与社交

### EssentialsX（聊天）

| 命令 | 说明 |
|------|------|
| `/msg <玩家> <消息>` | 私聊（/m /tell /w /pm） |
| `/r <消息>` | 回复私聊 |
| `/me <内容>` | 动作描述 |
| `/ignore <玩家>` | 屏蔽玩家 |
| `/afk` | 离开状态 |
| `/list` | 在线列表 |
| `/helpop <内容>` | 向管理员求助 |
| `/mail send/read` | 站内邮件 |

### AT（艾特）

| 命令 | 说明 |
|------|------|
| `/at <玩家>` | 艾特玩家（聊天内 @玩家名 也生效） |

## 传送与家（EssentialsX）

| 命令 | 说明 |
|------|------|
| `/tpa <玩家>` | 请求传送到玩家 |
| `/tpahere <玩家>` | 请玩家来自己处 |
| `/tpaccept` / `/tpdeny` | 接受/拒绝请求 |
| `/tpacancel` | 取消请求 |
| `/sethome [名]` / `/home [名]` / `/delhome [名]` | 家的管理 |
| `/warp [传送点]` | 公用传送点 |
| `/back` | 返回上次位置 |
| `/tpr` | 随机传送 |

## 经济（EssentialsX + Vault）

| 命令 | 说明 |
|------|------|
| `/pay <玩家> <数额>` | 转账 |
| `/balance` | 查余额 |
| `/baltop` | 财富排行 |
| `/paytoggle` | 开关收转账 |

## 自身与信息

| 命令 | 说明 |
|------|------|
| `/suicide` | 自杀回重生点 |
| `/ping` | 延迟 |
| `/getpos` / `/depth` / `/compass` | 坐标/深度/朝向 |
| `/checktime` | 在线时长（atd） |
| `/motd` / `/rules` / `/help` | 公告/规则/帮助 |

## 投票踢人（votekick）

| 命令 | 说明 |
|------|------|
| `/votekick create <玩家> [原因]` | 发起投票 |
| `/votekick yes` / `/votekick no` | 赞成/反对 |
| `/votekick info` | 查看投票 |

## 领地（Dominion）

| 命令 | 说明 |
|------|------|
| `/dom` / `/dom menu` | 领地菜单 |
| `/dom auto_create <名>` / `/dom create <名>` | 自动/选点创建 |
| `/dom auto_create_sub <名> <母>` / `/dom create_sub <名> <母>` | 子领地 |
| `/dom tp <领地>` | 领地传送 |
| `/dom info` / `/dom list` / `/dom manage <领地>` | 信息/列表/管理 |
| `/dom expand <大小> [方向]` / `/dom contract <大小> [方向]` | 扩大/缩小 |
| `/dom member_add <领地> <玩家>` / `/dom member_remove <领地> <成员>` | 成员管理 |
| `/dom give <领地> <玩家>` | 转让领地 |
| `/dom delete <领地> [force]` | 删除领地 |
| `/dom rename <领地> <新名>` | 重命名 |
| `/dom set_tp <领地>` | 设置传送点 |
| `/dom set_msg <领地> <enter\|leave> <消息>` | 进出欢迎语 |
| `/domsearch <关键词>` | 搜索领地（DomAllTabComplete） |

## 商店与抽奖

### ShopPlugin

| 命令 | 说明 |
|------|------|
| `/shop` | 商店主菜单 |
| `/shop help` | 商店帮助 |

### lottery

| 命令 | 说明 |
|------|------|
| `/lottery [奖池] [次数]` | 抽奖 |
| `/lottery check` | 查次数 |
| `/lottery pools` | 列奖池 |
| `/lottery confirm` | 确认多次抽奖 |

## 粘液科技

### Slimefun

| 命令 | 说明 |
|------|------|
| `/sf guide` | 领指南书 |
| `/sf open_guide` | 打开指南 |
| `/sf search <关键词>` | 搜索 |
| `/sf stats` | 统计 |
| `/sf teleporter` | GPS 传送 |
| `/sf backpack` | 背包列表 |
| `/sf charge` | 充电 |
| `/sf id` | 查物品 ID |

### SlimeTechViewer（配方计算器）

| 命令 | 说明 |
|------|------|
| `/sra list [页] [关键词]` | 物品列表 |
| `/sra get <物品> [数量] [所需材料\|合成步骤]` | 配方计算 |
| `/sra bm list/add/remove/personal` | 基础材料管理 |

### TranscEndence / Galactifun（附属）

| 命令 | 说明 |
|------|------|
| `/te guide` | 末地科技指南书 |
| `/te walkthrough` | 末地科技攻略链接 |
| `/galactifun sealed <范围>` | 密封检测 |
| `/galactifun effects` | 行星大气效果 |

## 娱乐

### GSit（姿势）

| 命令 | 说明 |
|------|------|
| `/gsit` `/glay` `/glayback` `/gbellyflop` `/gspin` `/gcrawl` | 坐/躺/仰躺/趴/旋转/爬 |

### untitled2（亲吻性别）

| 命令 | 说明 |
|------|------|
| `/kiss <玩家>` | 亲吻 |
| `/sex` | 性别菜单 |
| `/sex get` | 查性别 |

### SkinsRestorer（换肤）

| 命令 | 说明 |
|------|------|
| `/skin set <皮肤名>` | 设置皮肤 |
| `/skin clear` / `/skin random` / `/skin undo` | 清除/随机/撤销 |
| `/skin url <URL>` | 图片 URL 换肤 |
| `/skins` | 皮肤 GUI |

### AllMusic（点歌）

| 命令 | 说明 |
|------|------|
| `/music <歌名>` | 点歌 |
| `/music search <关键词>` | 搜索 |
| `/music vote` | 投票切歌 |
| `/music push` | 置顶插播 |
| `/music hud ...` | 歌词 HUD |
| `/music stop` / `/music mute` | 停止/静音 |

## 代理（Velocity）

| 命令 | 说明 |
|------|------|
| `/server` | 查看/切换子服务器（如 tacz 枪械服） |
