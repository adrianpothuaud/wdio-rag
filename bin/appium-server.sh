#!/bin/bash

# Navigate to the project root folder
cd "$(dirname "$0")/.." || exit 1

appium server --relaxed-security
