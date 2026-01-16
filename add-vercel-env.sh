#!/bin/bash
# Add environment variables to Vercel

echo "Adding environment variables to Vercel..."

# Add MONGODB_URI
echo "mongodb+srv://sajeeb2186:sajeeb2186@cluster0.xkfvw.mongodb.net/?appName=Cluster0" | vercel env add MONGODB_URI production

# Add JWT_SECRET
echo "storage_management_secret_key_2026" | vercel env add JWT_SECRET production

# Add JWT_EXPIRE
echo "7d" | vercel env add JWT_EXPIRE production

# Add EMAIL_USER
echo "sajeeb2186@gmail.com" | vercel env add EMAIL_USER production

# Add EMAIL_PASSWORD
echo "akskyecsvvaicrhm" | vercel env add EMAIL_PASSWORD production

# Add CORS_ORIGIN
echo "*" | vercel env add CORS_ORIGIN production

echo "✅ All environment variables added!"
echo "Now run: vercel --prod"
