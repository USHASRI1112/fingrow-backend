FROM node
WORKDIR /fingrow-backend
COPY package.json .
RUN npm install
COPY . .
EXPOSE 5050
CMD ["npm","run","dev"]