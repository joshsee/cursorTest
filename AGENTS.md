# AGENTS.md

## Cursor Cloud specific instructions

This is a minimal Node.js/Express project. Standard commands are in `package.json`:

| Task | Command |
|------|---------|
| Dev server | `npm run dev` (port 3000) |
| Lint | `npm run lint` |
| Tests | `npm test` |

- **Node version**: The environment uses Node.js v22+ via nvm. No special version switching is needed.
- **Test framework**: Vitest (test files use ESM `import` syntax, while app code uses CommonJS `require`).
- **ESLint**: Uses flat config (`eslint.config.js`). Test files (`*.test.js`) are excluded from lint since they use ESM imports.
- **No external services required**: The app is a standalone Express server with no database or third-party dependencies.
