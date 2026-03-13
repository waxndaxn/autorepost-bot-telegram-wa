# Telegram RSS → WhatsApp Forwarder

Bot sederhana untuk memforward berita dari channel Telegram ke grup WhatsApp menggunakan RSS Telegram dan Fonnte API.

## Features
- Forward berita dari Telegram Channel
- Kirim otomatis ke WhatsApp Group
- Support gambar dari post Telegram
- Auto check setiap 1 menit
- Support Docker

## Installation

Clone repository:

```bash
git clone https://github.com/waxndaxn/bot-repost-telegram to wa.git
cd telegram-rss-wa-bot
```

Install dependency:

```bash
npm install
```

## Configuration

Copy file env:

```bash
cp .env.example .env
```

Edit `.env` lalu isi token Fonnte dan ID WhatsApp group.

## Run Bot

```bash
npm start
```

## Run With Docker

```bash
docker compose up -d
```

## Workflow

Telegram Channel → RSS Feed → Node.js Bot → Fonnte API → WhatsApp Group
