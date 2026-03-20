# Contributing to ChefChef

Thank you for your interest in contributing to ChefChef! We're excited to have you here.

## How to Contribute

### Reporting Bugs

Found a bug? Please [open an issue](https://github.com/KYCgrayson/chefchef-app/issues/new) with:

- A clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

### Translations

We currently support 5 languages and would love help expanding:

- **English** (en) — default
- **Japanese** (ja)
- **Korean** (ko)
- **Traditional Chinese** (zh-TW)
- **Simplified Chinese** (zh-CN)

To add or improve translations:

1. Check the `shared/locales/` directory for shared strings
2. Check `src/locales/` for web-specific strings
3. Check `mobile/locales/` for mobile-specific strings
4. Submit a PR with your changes

### UI Improvements

- Follow the existing code style (TypeScript, functional components)
- Use `@/` imports for web, `@shared/` for shared modules
- Test on both web and mobile if your change affects shared code
- Ensure accessibility (proper labels, contrast ratios, keyboard navigation)

### Code Style

- **TypeScript** — strict mode, no `any` types
- **Imports** — use `@/` path aliases, never relative imports
- **Components** — functional React components with hooks
- **Formatting** — follow existing ESLint configuration

## Development Setup

```bash
# Install dependencies
npm install

# Run web development server
npm run dev

# Type check
npm run typecheck

# Lint
npm run lint

# Validate translations
npm run validate:i18n
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Run `npm run typecheck && npm run lint` to verify
5. Commit with a clear message
6. Open a PR against `main`

## Code of Conduct

Be respectful, constructive, and welcoming. We're building something to help people cook — let's keep that positive energy in our community too.

## Questions?

Feel free to open a [Discussion](https://github.com/KYCgrayson/chefchef-app/discussions) or reach out through our [website](https://www.chefchef.app/contact).
