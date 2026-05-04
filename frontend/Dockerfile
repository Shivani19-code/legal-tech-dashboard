# Build stage
FROM node:18-alpine as build

WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies (ignoring scripts to avoid issues during build)
RUN npm install --ignore-scripts

# Copy the rest of the application code
COPY . .

# Set environment variable to avoid ESLint errors failing the build
ENV CI=false

# Build the React app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy the custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built React app from the build stage to Nginx's web root
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
