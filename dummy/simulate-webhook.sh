#!/usr/bin/env bash

# This script simulates a GitHub Webhook event sent to CodeUsagi
# Ensure your Next.js server is running at http://localhost:3000

echo "🐰 Sending simulated GitHub Webhook event to CodeUsagi..."
echo "URL: http://localhost:3000/api/github/webhook"

curl -X POST http://localhost:3000/api/github/webhook \
  -H "Content-Type: application/json" \
  -H "X-GitHub-Event: pull_request" \
  -d @dummy/webhook-payload.json

echo -e "\n✓ Request completed. Check your Next.js server terminal logs to see the webhook handling!"
