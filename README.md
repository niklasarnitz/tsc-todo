# tsc-todo

A TypeScript library built with Bun.

## Installation

```bash
npm install tsc-todo
# or
yarn add tsc-todo
# or
pnpm add tsc-todo
# or
bun add tsc-todo
```

## Usage

```typescript
import { greet, add } from 'tsc-todo';

console.log(greet('World')); // Hello, World!
console.log(add(2, 3)); // 5
```

## Development

This project uses Bun as the runtime and package manager.

### Prerequisites

- [Bun](https://bun.sh/) >= 1.0.0

### Setup

```bash
# Install dependencies
bun install

# Run tests
bun test

# Run tests in watch mode
bun test --watch

# Build the library
bun run build

# Run in development mode
bun run dev

# Lint code
bun run lint

# Format code
bun run format
```

### Building

The build process creates both ESM and CommonJS outputs:

```bash
bun run build
```

This will:

1. Clean the `dist` directory
2. Bundle the code with Bun
3. Generate TypeScript declaration files

### Publishing

```bash
# Build and publish to npm
npm publish
```

## Scripts

- `build` - Build the library for production
- `dev` - Run in development mode with file watching
- `test` - Run all tests
- `test:watch` - Run tests in watch mode
- `lint` - Lint TypeScript files
- `lint:fix` - Fix linting issues automatically
- `format` - Format code with Prettier

## License

MIT
