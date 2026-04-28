#!/bin/bash
echo "📦 Building V5 Twin Engine..." && npm run build && echo "🌐 Deploying frontend..." && echo "🔗 Deploying contracts..." && npm run deploy:web3 && echo "✅ V5 Deployment Complete."