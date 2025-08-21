#!/bin/sh
echo "window.RUNTIME_CONFIG = { VITE_DOTNET_FQDN: \"${VITE_DOTNET_FQDN}\" };" > /usr/share/nginx/html/config.js
exec "$@"