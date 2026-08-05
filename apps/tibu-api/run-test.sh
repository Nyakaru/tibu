#! /usr/bin/env bash

set -o errexit   # abort on nonzero exitstatus
set -o nounset   # abort on unbound variable
set -o pipefail  # don't hide errors within pipes

if [ $# != 1 ]; then
    printf "Usage: ${0} [ip-generation, normal]\n"
    exit 1
fi

Green='\033[0;32m' # Green
Yellow='\033[1;33m' # Yellow
NC='\033[0m' # No Color

# start the APi in background
printf "${Yellow}******Starting the API Server******\n${NC}"

printf "Start API Server...${NC}"
ts-node src > /dev/null 2>&1 &


# check at an interval of 1 seconds if the api is up
until nc -w 1 127.0.0.1 3030; do sleep 1; done
printf "${Green}done${NC}\n"

# Run database migrations
# You dont need to run migrations when the db is clean
# printf "${Yellow}******Running migrations******\n${NC}"
# yarn db:migrate:latest 



# Seed data
printf "${Yellow}******Running Seeds******\n${NC}"
yarn db:seed:all 

if [ "${1}" == "normal" ]
then
    printf "${Yellow}******Running tests******\n${NC}"
    newman run test/postman/postman_collection.json -e test/postman/postman_environment.json --bail 
    printf "${Green}done${NC}\n"
elif [ "${1}" == "ip-generation" ]
then
    # Test using postman collections 
    cd test/postman
    # Generate Chunked environment files
    printf "${Yellow}******Generating chunked environment files******\n${NC}"
    node ./generateTestProposals.js

    # Get the generated environment files
    ENVIRONMENTFILES=$(ls | grep -E 'chunked') || true

    if [ -z "${ENVIRONMENTFILES}" ]
    then
        printf "No environment files matching the syntax chuncked*"
        exit  0
    fi

    # Create a list of the environment files
    readarray -t ENVIRONMENTFILESLIST <<< "${ENVIRONMENTFILES}"

    printf "Total test chunks are: ${#ENVIRONMENTFILESLIST[@]}\n"
    printf "Total test per chunk are: 200\n"

    # Run newman using the environment files
    CHUNKCOUNTER=1
    for file in ${ENVIRONMENTFILESLIST[@]}
    do  
        printf "Running tests on chunk ${CHUNKCOUNTER}..."
        newman run "generate__collection.json" -e "${file}" --bail --silent
        printf "${Green}done${NC}\n"
        ((CHUNKCOUNTER++))
    done

else 
    printf "Test option not available\n"
fi


