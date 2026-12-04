FROM node:22-alpine AS build
WORKDIR /app
COPY websites/package*.json ./
RUN npm ci --no-audit --no-fund
COPY websites/ ./
RUN npm run build
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html/One-Goal-Website
RUN printf 'server { listen 80; root /usr/share/nginx/html; location = / { return 302 /One-Goal-Website/; } }\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
