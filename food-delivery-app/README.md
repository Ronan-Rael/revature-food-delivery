# FoodDeliveryApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Development server

### Serve without MockAPI
To start a local development server, run:

```bash
ng serve
```

### Serve + Mock API

`npm start` runs json-server on port `3000` and the Angular dev server. The app reaches the mock API through `/api`, using `proxy.conf.json`.

- `npm run mock` starts only the mock API.
- Seed data is in `mock/db.json`. Plain `ng serve` does not start the mock API.
- The mock API runs on a copy, `mock/db.local.json`, which Git ignores. Changes made through the API, such as new orders, are saved there and reset when the mock API restarts.
- To change the seed data, edit `mock/db.json` and restart the mock API.
- The logins in `mock/db.json` are fake and for local testing only.

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
