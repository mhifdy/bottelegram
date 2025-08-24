FROM node:18
WORKDIR /app
COPY . ./

RUN npm i 
EXPOSE 3800
CMD ["node","index.js"]