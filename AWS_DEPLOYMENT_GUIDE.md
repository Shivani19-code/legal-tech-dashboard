# AWS EC2 Deployment Guide

This guide will walk you through deploying your Legal-Tech-Dashboard to an AWS EC2 instance using Docker Compose.

## Prerequisites
1. An active AWS Account.
2. A GitHub account (your code should be pushed to a repository).
3. Your MongoDB connection string (`MONGO_URI`).

---

## Step 1: Launch an EC2 Instance
1. Log into your [AWS Management Console](https://console.aws.amazon.com/).
2. Navigate to **EC2** and click **Launch Instance**.
3. **Name:** Give your instance a name (e.g., `legal-tech-server`).
4. **AMI:** Select **Ubuntu Server 22.04 LTS** (or 24.04 LTS). Make sure it says "Free tier eligible".
5. **Instance Type:** Select `t2.micro` (Free tier eligible).
6. **Key Pair:** Click **Create new key pair**. 
   - Name it `legal-tech-key`.
   - Select `RSA` and `.pem`. 
   - Click **Create key pair** and download the `.pem` file to your computer. Keep it safe!
7. **Network Settings:**
   - Check **Allow SSH traffic from Anywhere**.
   - Check **Allow HTTP traffic from the internet**.
   - Check **Allow HTTPS traffic from the internet**.
8. Click **Launch Instance**.

---

## Step 2: Connect to Your EC2 Instance
1. In the EC2 console, click on your running instance.
2. Click **Connect** at the top.
3. Select the **EC2 Instance Connect** tab and click **Connect**. (Alternatively, use SSH with your `.pem` file from your terminal).

---

## Step 3: Install Docker & Docker Compose
Once connected to the EC2 instance terminal, run the following commands one by one to install Docker:

```bash
# Update packages
sudo apt update -y

# Install Docker
sudo apt install docker.io -y

# Start and enable Docker
sudo systemctl start docker
sudo systemctl enable docker

# Add your user to the Docker group to run Docker without sudo
sudo usermod -aG docker ubuntu

# Install Docker Compose
sudo apt install docker-compose -y
```

> **Note:** After running the `usermod` command, type `exit` to close the terminal, and then reconnect to the instance so the permission changes take effect.

---

## Step 4: Clone Your Repository
Reconnect to your instance and clone your project repository:

```bash
# Clone your repository (replace with your actual GitHub URL)
git clone https://github.com/YOUR_USERNAME/Legal-Tech-Dashboard-main.git

# Move into the project directory
cd Legal-Tech-Dashboard-main
```

---

## Step 5: Set up Environment Variables
Create the `.env` file for your backend:

```bash
cd backend
nano .env
```

Paste your environment variables into the file. It should look like this:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/legal_tech?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key
```
Press `Ctrl + X`, then `Y`, then `Enter` to save and exit.
Go back to the root directory:
```bash
cd ..
```

---

## Step 6: Deploy with Docker Compose
Now, simply run the following command to build and start your application in the background:

```bash
docker-compose up --build -d
```

This will:
1. Build the backend Node.js image.
2. Build the frontend React app and package it into an Nginx web server.
3. Start both containers and link them together on the same network.

---

## Step 7: Access Your App
1. Go back to your AWS EC2 Console.
2. Find your instance and copy the **Public IPv4 address** (e.g., `54.212.xx.xx`).
3. Open a new tab in your browser and go to `http://<your-public-ipv4-address>`.
4. You should see your Legal-Tech-Dashboard live!

### Troubleshooting
If the site doesn't load:
- Make sure you allowed **HTTP traffic** in Step 1. You can check this in the "Security" tab of your EC2 instance by ensuring there's an Inbound Rule for Port 80 (HTTP).
- To view logs if something crashes, run:
  ```bash
  docker-compose logs -f
  ```
