#!/bin/bash
# 在阿里云 ECS（Ubuntu 22.04）上执行，需 root 或 sudo
set -e

echo "==> 安装 Docker..."
apt-get update
apt-get install -y ca-certificates curl git nginx
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

echo "==> 克隆项目（若尚未克隆可修改仓库地址）..."
APP_DIR="/opt/comark"
if [ ! -d "$APP_DIR/.git" ]; then
  git clone https://github.com/Karlzis/ComarkWebsiteScript.git "$APP_DIR"
fi
cd "$APP_DIR"
git pull origin main

echo "==> 构建并启动容器..."
docker build -t comark-web .
docker rm -f comark-web 2>/dev/null || true
docker run -d \
  --name comark-web \
  --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  comark-web

echo "==> 完成。Next.js 运行在 127.0.0.1:3000"
echo "    请配置 Nginx 反向代理（见 deploy/nginx.conf）并开放安全组 80/443 端口。"
