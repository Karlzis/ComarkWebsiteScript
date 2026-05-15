# 阿里云部署指南（讯记官网样站）

推荐方案：**ECS 云服务器 + Docker + Nginx**。适合 Next.js 全功能站点（含中英文路由）。

在线仓库：https://github.com/Karlzis/ComarkWebsiteScript

---

## 一、购买与准备

### 1. 购买 ECS

登录 [阿里云控制台](https://ecs.console.aliyun.com/)：

| 配置项 | 建议 |
|--------|------|
| 地域 | 离用户近的（如华南） |
| 镜像 | **Ubuntu 22.04** |
| 规格 | 2核 2GB 起（样站够用） |
| 带宽 | 按量或 3–5 Mbps |
| 安全组 | 放行 **22、80、443** |

也可用 **轻量应用服务器**，步骤类似。

### 2. 域名（可选）

- 有域名：在阿里云 DNS 把 `comark.cn` 等 **A 记录** 指到 ECS **公网 IP**
- 服务器在**中国大陆**且要对公网提供网站，通常需要 **ICP 备案**

---

## 二、一键部署（Docker）

### 1. SSH 登录服务器

```bash
ssh root@你的ECS公网IP
```

### 2. 运行安装脚本

```bash
curl -fsSL https://raw.githubusercontent.com/Karlzis/ComarkWebsiteScript/main/deploy/install-on-ecs.sh -o install.sh
chmod +x install.sh
sudo ./install.sh
```

或手动：

```bash
git clone https://github.com/Karlzis/ComarkWebsiteScript.git /opt/comark
cd /opt/comark
docker build -t comark-web .
docker run -d --name comark-web --restart unless-stopped -p 127.0.0.1:3000:3000 comark-web
```

### 3. 配置 Nginx

```bash
sudo cp /opt/comark/deploy/nginx.conf /etc/nginx/sites-available/comark
sudo nano /etc/nginx/sites-available/comark   # 修改 server_name 为你的域名
sudo ln -sf /etc/nginx/sites-available/comark /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

浏览器访问：`http://你的域名/zh` 或 `http://公网IP/zh`（需在 Nginx 里用 `_` 或 IP 作 server_name）。

---

## 三、HTTPS（推荐）

使用免费证书（Certbot）：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

---

## 四、更新网站

代码推送到 GitHub 后，在服务器执行：

```bash
cd /opt/comark
git pull
docker build -t comark-web .
docker rm -f comark-web
docker run -d --name comark-web --restart unless-stopped -p 127.0.0.1:3000:3000 comark-web
```

---

## 五、安全组检查

阿里云 ECS → **安全组** → **入方向** 需放行：

- 22（SSH，建议仅自己 IP）
- 80（HTTP）
- 443（HTTPS）

---

## 六、常见问题

| 问题 | 处理 |
|------|------|
| 打不开页面 | 查安全组 80 是否开放；`docker ps` 看容器是否运行 |
| 只能访问 IP:3000 | 需配 Nginx 反代，不要直接把 3000 暴露公网 |
| 默认要中文 | 访问 `/zh`；根路径 `/` 会自动跳转中文 |

---

## 七、与 Vercel 对比

| | 阿里云 ECS | Vercel |
|--|-----------|--------|
| 备案 | 大陆机房需备案 | 不需要 |
| 域名 | 完全自控 | 免费子域 |
| 运维 | 自己维护服务器 | 免运维 |

已有 Vercel 演示：https://comark-website-script.vercel.app/zh ，可继续作海外或临时演示；正式国内访问可再用阿里云。
