#!/bin/sh
export RABBITMQ_AUTH=$(echo -n "${RABBITMQ_USER}:${RABBITMQ_PASS}" | base64)
exec /docker-entrypoint.sh "$@"
