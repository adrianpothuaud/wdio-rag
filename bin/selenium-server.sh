#!/bin/bash

# Navigate to the project root folder
cd "$(dirname "$0")/.." || exit 1

java -jar ./bin/selenium-server-4.35.0.jar standalone --selenium-manager true
