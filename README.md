# tsc-todo

A CLI tool to convert TypeScript compiler output into a Markdown todo list.

## Installation

### Global Installation (Recommended)

```bash
npm install -g tsc-todo
```

### Use without installation

```bash
# Using npx
tsc --noEmit | npx tsc-todo

# Using bunx
tsc --noEmit | bunx tsc-todo
```

## Usage

### Command Line Interface

```bash
# Output to console
tsc --noEmit | tsc-todo

# Save to file (creates tsc-todo-YYYY-MM-DD.md)
tsc --noEmit | tsc-todo --file

# Include stderr in the output
tsc --noEmit 2>&1 | tsc-todo

# Show help
tsc-todo --help
```
