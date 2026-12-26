#!/usr/bin/env bash

if [[ "$(head -n 1 app.js)" == "'use strict';" ]]; then
    NODE_REPL_MODE=strict exec node -i -e "$(cat app.js)"
else
    NODE_REPL_MODE=sloppy exec node -i -e "$(cat app.js)"
fi
