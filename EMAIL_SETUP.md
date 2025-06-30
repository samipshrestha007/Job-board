# Email Verification Setup Guide

## Prerequisites
1. Gmail account
2. Gmail App Password (not your regular password)

## Gmail App Password Setup

1. Go to your Google Account settings: https://myaccount.google.com/
2. Navigate to "Security"
3. Enable "2-Step Verification" if not already enabled
4. Go to "App passwords"
5. Select "Mail" and "Other (Custom name)"
6. Enter a name like "JobBoard App"
7. Copy the generated 16-character password

## Environment Configuration

1. Copy `server/env.example` to `server/.env`
2. Update the following variables:
   ```
   EMAIL_USER=your_gmail_address@gmail.com
   EMAIL_PASS=your_16_character_app_password
   ```

## Installation

1. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

## How Email Verification Works

1. User enters email on registration page
2. System sends 6-digit verification code to email
3. User enters verification code and completes registration
4. Account is created only after email verification

## Features

- 6-digit verification codes
- 10-minute expiration time
- Resend verification code functionality
- Email verification required for login
- Professional email template
- Error handling for failed email delivery

## Troubleshooting

- If emails aren't sending, check your Gmail app password
- Ensure 2-Step Verification is enabled on your Gmail account
- Check server logs for email delivery errors
- Verify environment variables are correctly set 