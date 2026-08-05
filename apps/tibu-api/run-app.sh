#! /bin/sh

set -o errexit   # abort on nonzero exitstatus
set -o nounset   # abort on unbound variable
set -o pipefail  # don't hide errors within pipes

Yellow='\033[1;33m' # Yellow
NC='\033[0m' # No Color

# Start API Server
printf "${Yellow}******Start API Server ******\n${NC}"
yarn start
