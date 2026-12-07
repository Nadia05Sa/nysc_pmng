# =========================
# Etapa 1: Build
# =========================
FROM node:24.22.1-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Cadena vacía = mismo origen vía proxy inverso (/api/v1)
ARG VITE_API_BASE_URL=
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build


# =========================
# Etapa 2: Runtime
# =========================
FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
