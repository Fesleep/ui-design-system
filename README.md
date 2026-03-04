# UiDesignSystem

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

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

To build the library run:

```bash
npm run build
```

This compiles the library and writes output to `dist/farm-ui-design-system/` (FESM2022, type definitions, and copied SCSS assets). Requires Node.js 20.19+ or 22.12+.

## Using in other repositories (local path)

You can install this design system in another Angular app via a local path dependency.

### 1. Build the library

From this repo:

```bash
cd path/to/farm-app/ui-design-system
npm install
npm run build
```

### 2. Install in your app

From the **root of your other repository**:

```bash
npm install file:../path/to/farm-app/ui-design-system
```

Use the path that reaches the `ui-design-system` folder (the one that contains this `package.json`).

### 3. Use in your Angular app

**Components** — Import standalone components and declare them in your component or `imports`:

```ts
import { UiButtonComponent, UiCardComponent, UiInputComponent, UiStackComponent } from '@farm/ui-design-system';
```

**Styles** — In your app’s global styles (e.g. `styles.scss`):

```scss
@use '@farm/ui-design-system/src/lib/styles/theme' as *;
```

Or use the package export:

```scss
@use '@farm/ui-design-system/lib/styles/theme' as *;
```

**Angular version** — Use an Angular version compatible with this library (e.g. Angular 21.x).

## GitHub Packages

This package is published to GitHub Packages under the scope `@fesleep-microfrontend-platform/ui-design-system`. Each repo’s `.npmrc` only sets the scope registry; **auth uses `npm login`** so no token is stored in the project.

### One-time login (publish and install)

From any directory, run:

```bash
npm login --registry=https://npm.pkg.github.com
```

- **Username:** your GitHub username  
- **Password:** your GitHub Personal Access Token (PAT), not your account password  
- **Email:** your email (any value is fine)

npm stores the token in your user `~/.npmrc`. After this, you can publish and install without typing the token again.

### Publishing

1. Log in once (see above) if you haven’t.
2. Build: `npm run build`
3. Publish: `npm publish` (from this repo’s root)

Your PAT needs `write:packages` (and `repo` if the repository is private).

### Consuming from GitHub Packages

In an app that depends on `@fesleep-microfrontend-platform/ui-design-system` from the registry:

1. Ensure the app has an `.npmrc` with:  
   `@fesleep-microfrontend-platform:registry=https://npm.pkg.github.com`
2. Log in once with `npm login --registry=https://npm.pkg.github.com` (same as above; your user auth is reused).
3. Run `npm install`; the dependency will resolve from GitHub Packages.

For **CI**, use a PAT in the environment and add `//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}` to the project’s `.npmrc` (or use a CI secret and inject it there).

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
