# TibuPlus Api

**Commit message convention**

> git commit -a -m "@[author name] - @[type of commit]/[a high level title]" -m "A more in-depth description of the changes made where and when necessary"

> Types of commits:

-   @update: Code relating to tweaking / update existing code but not introducing new features or fixing a bug
-   @fix: Code relating to fixing a bug
-   @feat: Code related to introducing a new feature
-   @chore: changes that do not relate to a fix or feature and don't modify src or test files (for example updating dependencies)
-   @docs: updates to documentation such as a the README or other markdown files
-   @style: changes that do not affect the meaning of the code, likely related to code formatting such as white-space, missing semi-colons, and so on.
-   @test: including new or correcting previous tests
-   @build: changes that affect the build system or external dependencies
-   @refactor: refactored code that neither fixes a bug nor adds a feature

## About

This project uses [Feathers](http://feathersjs.com). An open source web framework for building modern real-time applications.

## Getting Started

Getting up and running is as easy as 1, 2, 3.

1. Make sure you have [NodeJS](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed.
2. Install your dependencies

    ```
    cd path/to/tibu; yarn
    ```

3. Initialize database and schema

    ```
    yarn db:init
    ```

    The app will start, but this is to create the initial schema based off the models
    `Ctrl + C` to exit and continue

4. Run migrations (if applicable)

    ```
    yarn db:migrate:latest
    ```

5. Seed new database

    ```
    yarn db:seed:all
    ```

6. Start your app

    ```
    yarn start
    ```

    or in watch mode (watch for code changes)

    ```
    yarn dev
    ```

-   In case this error occur : 'Cannot read property 'match' of undefined', you should add the postgis extension:
    ```
    CREATE EXTENSION postgis;
    ```

## Testing

Simply run `yarn test` and all your tests in the `test/` directory will be run.

## Scaffolding

Feathers has a powerful command line interface. Here are a few things it can do:

```
$ npm install -g @feathersjs/cli          # Install Feathers CLI

$ feathers generate service               # Generate a new Service
$ feathers generate hook                  # Generate a new Hook
$ feathers help                           # Show all commands
```

## Docker & docker compose

There are some docker scripts provided for your convenence and to be able to replicate the production environment while testing. The scripts and a more detailed README can be found in the `/infrastructure` folder at the base of this repo.

## Help

For more information on all the things you can do with Feathers visit [docs.feathersjs.com](http://docs.feathersjs.com).

## Changelog

**0.1.0**

-   Initial release

## License

Copyright (c) 2018

Licensed under the [MIT license](LICENSE).
