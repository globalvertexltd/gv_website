#!/bin/sh
# Starts nginx and keeps it in step with the Let's Encrypt certificate.
# - No certificate yet: serve only the Let's Encrypt check on port 80 (nginx.bootstrap.conf).
# - Certificate present: serve the website over HTTPS (nginx.conf).
# Checks once a minute, so a new or renewed certificate is picked up without a restart.
CERT=/etc/letsencrypt/live/globalvertex.co.uk/fullchain.pem
ACTIVE=/etc/nginx/conf.d/default.conf

fingerprint() { md5sum "$CERT" 2>/dev/null || echo none; }
choose() {
  if [ -s "$CERT" ]; then cp /site/nginx.conf "$ACTIVE"; else cp /site/nginx.bootstrap.conf "$ACTIVE"; fi
}

choose
(
  last=$(fingerprint)
  while sleep 60; do
    now=$(fingerprint)
    [ "$now" = "$last" ] && continue
    choose
    if nginx -t; then
      nginx -s reload && last=$now && echo "nginx-start: certificate changed, nginx reloaded"
    fi
  done
) &

exec nginx -g "daemon off;"
