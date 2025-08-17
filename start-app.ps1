$env:NODE_OPTIONS = "--openssl-legacy-provider"
Write-Host "Starting BrandPeek app with OpenSSL legacy provider..." -ForegroundColor Green
npx expo start
