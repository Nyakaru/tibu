# Turborepo starter

This is an official Yarn v1 starter turborepo.

## What's inside?

This turborepo uses [Yarn](https://classic.yarnpkg.com/) as a package manager. It includes the following packages/apps:

### Apps and Packages

- `admin`: Admin Dashboard
- `tibu-api`: Tibu Api
- `shared-ui`: React component library shared by all UI apps.
- `eslint-config-custom`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `tsconfig`: `tsconfig.json`s used throughout the monorepo

### Utilities

This turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting


#### API Link
- https://seal-app-76inv.ondigitalocean.app

### UI Link
- https://tibu-app-admin.vercel.app

## Getting Started

##### Install dependancies
```
cd tibu-app
yarn install
```
##### Start app to create tables
```
cd tibu-app
yarn dev
```

##### Run seeds
```
cd tibu-app
yarn db:seed:all
```

### Build

To build all apps and packages, run the following command:

```
cd tibu-app
yarn run build
```

### Develop

To develop all apps and packages, run the following command:

```
cd tibu-app
yarn run dev
```

### Install packages to specific workspace

To target specific workspace

```
cd tibu-app
yarn workspace <workspace name> install eg: yarn workspace admin install
yarn workspace <workspace name> add <package> eg: yarn workspace admin add react

```
