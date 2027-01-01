# testersmsapp

A React application for testing a SaaS product.

📱 Twilio SMS Tester App

This project is a developer-focused SMS testing app built on top of the Twilio API.
It allows you to send, receive, and reply to SMS messages during development without needing to use a real Twilio number on a physical phone.

The app works like a lightweight SMS client, making it easy to test and build SMS-powered products locally.

💡 Why I Built This

I made this app because I couldn’t find any simple way to test my SMS products during development.
Twilio numbers can’t be used directly on a phone, which made testing frustrating.
So I built this tool — a fake SMS app for developers — to make it easy to receive, reply, and debug SMS flows while building products.

✨ Features

📩 Receive SMS messages via Twilio’s API.

📤 Send and reply to SMS messages directly from the app.

🛠️ Development-friendly – no need to use your Twilio number on a phone.

🔄 Works just like a real SMS app for testing flows.

👨‍💻 Perfect for prototyping & building SMS products before going to production.

🏗️ How It Works

Twilio sends incoming SMS webhooks to your app’s backend.

The app captures those messages and displays them in the UI.

You can reply directly from the app — messages are sent via Twilio’s API.

Logs are stored for easy debugging during development.

📦 Prerequisites

A Twilio Account
.

Twilio Account SID and Auth Token.

A Twilio phone number (for sending/receiving SMS).

Node.js (or whichever runtime you used).

🚀 Setup
1. Clone Repo
git clone https://github.com/your-username/twilio-sms-tester.git
cd twilio-sms-tester

2. Install Dependencies
npm install

3. Configure Environment

Create a .env file:

TWILIO_ACCOUNT_SID=your_sid_here
TWILIO_AUTH_TOKEN=your_token_here
TWILIO_PHONE_NUMBER=+1234567890
APP_PORT=3000

4. Run the App
npm run dev


App will be live at:

http://localhost:3000
