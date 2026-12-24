# Packages the already-built static site (the repo root) into an nginx image.
# The site is built by rayforge's website CI and pushed to this repo; this
# image does no Node build, so it stays fast.
FROM nginx:1.27-alpine
COPY site/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
