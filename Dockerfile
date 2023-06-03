FROM node:lts-alpine as builder
COPY . . 

ENV http_proxy=""
ENV https_proxy=""


RUN npm config set registry "https://registry.npmmirror.com/" \
 && npm config set strict-ssl false \
  && npm config set progress false \
   && npm install --force

RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder build /usr/share/nginx/html
