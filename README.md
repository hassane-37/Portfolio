### My Portfolio

## Getting Started

1. Run `npm install` to install dependencies.
2. Run `npm start` to view the app in the browser.

## Security Measures

- **Dependencies**: We use `npm audit` to check for vulnerabilities in third-party packages.
- **CSP**: A Content Security Policy is implemented in `public/index.html` to mitigate XSS attacks.
- **React**: React's automatic escaping protects against most XSS vulnerabilities in data binding.
