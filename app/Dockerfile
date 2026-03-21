FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_RABBITMQ_USER=guest
ARG VITE_RABBITMQ_PASS=guest

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

ENV RABBITMQ_URL=http://localhost:15672

EXPOSE 80
