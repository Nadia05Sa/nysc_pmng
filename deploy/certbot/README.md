# Certbot + DuckDNS (host EC2)

1. Apunta el dominio DuckDNS a la IP pública del EC2.
2. Abre en el security group solo `80`, `443`, `8080` (Jenkins) y `3306` (MySQL).
3. Con el proxy HTTP levantado, emite el certificado:

```bash
docker run --rm \
  -v "$(pwd)/deploy/certbot/conf:/etc/letsencrypt" \
  -v "$(pwd)/deploy/certbot/www:/var/www/certbot" \
  certbot/certbot certonly --webroot \
  -w /var/www/certbot \
  -d TU_DOMINIO.duckdns.org \
  --email TU_CORREO --agree-tos --no-eff-email
```

4. Sustituye `deploy/nginx/default.conf` por `deploy/nginx/https.conf.example` (con tu dominio).
5. Recarga el proxy: `docker compose restart pmng-proxy`.
6. Renovación sugerida (cron en el host):

```bash
0 3 * * * docker run --rm -v /ruta/al/repo/deploy/certbot/conf:/etc/letsencrypt -v /ruta/al/repo/deploy/certbot/www:/var/www/certbot certbot/certbot renew && docker compose -f /ruta/al/repo/docker-compose.yml restart pmng-proxy
```
