
# 1. Choose the base image
FROM node:22-alpine

# 2. Set the working directory
WORKDIR /app

# 3. Copy dependency files
COPY package*.json ./

# 4. Install dependencies
RUN npm install --omit=dev

# 5. Copy application files
COPY . .

# 6. Document the application port
EXPOSE 8000

# 7. Start the application
CMD ["npm", "start"]
