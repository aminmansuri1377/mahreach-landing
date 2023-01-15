FROM node:lts-alpine as builder
COPY . . 
RUN npm install --force
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder build /usr/share/nginx/html
