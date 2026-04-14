FROM node:20

WORKDIR /app

COPY package*.json ./

COPY . .

RUN npm install

RUN npx prisma generate

WORKDIR /app/services/api

EXPOSE 3000

CMD ["npm", "run", "start:dev"]