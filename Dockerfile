FROM node:23-alpine3.20
WORKDIR /fingrow-backend
COPY package.json .
RUN npm install
COPY . .
EXPOSE 5050
CMD ["npm","run","dev"]