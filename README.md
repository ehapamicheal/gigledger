# Gigledger

Gigledger is a modern web application, featuring a robust and beautifully designed authentication system. This project focuses on visual excellence, smooth animations, and a seamless user experience.

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd gigledger
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ✨ Key Features

### 🔐 Authentication Flow
- **Login Page**: Split-layout design with social login (Google) and email/password support.
- **Forgot Password**: Simple and intuitive flow to initiate password resets.
- **Verify OTP**: 4-digit numeric input with automatic focus management and paste support.
- **New Password**: Real-time validation indicators that turn green as security requirements are met (length, number, special character).
- **Reset Success**: Clear confirmation of successful password resets.


## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)