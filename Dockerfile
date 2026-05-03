# Use Node.js 20 base image
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
# Note: Ensure GEMINI_API_KEY is provided during build if it's injected by Vite
RUN npm run build

# Expose the port
EXPOSE 8080

# Start the application
CMD ["npm", "start"]
