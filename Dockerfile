FROM node:16.17.0

# Create app directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install && npm install -g expo-cli

# Bundle app source
COPY . .

# Expose Expo ports
EXPOSE 19000 19001 19002

# Start Expo
CMD ["expo", "start", "--tunnel"]
