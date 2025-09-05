# [express-mongodb-rest-api-typescript-boilerplate](https://github.com/watscho/express-mongodb-rest-api-boilerplate)

[![](https://img.shields.io/badge/author-@watscho-blue.svg)](https://www.linkedin.com/in/watscho)
[![](https://api.codacy.com/project/badge/Grade/f4ea86b0cf474e928d34f3723aed349e)](https://app.codacy.com/gh/watscho/express-mongodb-rest-api-boilerplate)
[![GitHub license](https://img.shields.io/github/license/watscho/express-mongodb-rest-api-boilerplate)](https://github.com/watscho/express-mongodb-rest-api-boilerplate/blob/master/LICENSE)

## Authentication from scratch `TypeScript`

- Sign In
- Sign Up,
- Reset Password
- Update Profile
- Update Password
- Update Email
- Update User Avatar
- Delete Profile
- Reset Password by E-mail
- Verification Profile by E-mail
- Signed Out Access Token blacklisting by Redis
- Image Upload (public storage, Many-to-many relationships)
- Multi language by i18Next
- E-mail notifications

### Package list

| Package                 | Description                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ts-node                 | TypeScript execution and REPL for node.js, with source map and native ESM support.                                                                                                                                                                                                                                                                             |
| ts-node-dev             | It restarts target node process when any of required files changes (as standard node-dev) but shares Typescript compilation process between restarts. This significantly increases speed of restarting comparing to node-dev -r ts-node/register ..., nodemon -x ts-node ... variations because there is no need to instantiate ts-node compilation each time. |
| tsc-alias               | Replace alias paths with relative paths after typescript compilation. You can add aliases that reference other projects outside your tsconfig.json project by providing a relative path to the baseUrl.                                                                                                                                                        |
| tsconfig-paths          | Use this to load modules whose location is specified in the paths section of tsconfig.json or jsconfig.json. Both loading at run-time and via API are supported.                                                                                                                                                                                               |
| typescript              | TypeScript is a language for application-scale JavaScript. TypeScript adds optional types to JavaScript that support tools for large-scale JavaScript applications for any browser, for any host, on any OS                                                                                                                                                    |
| cross-env               | Run scripts that set and use environment variables across platforms                                                                                                                                                                                                                                                                                            |
| express                 | Fast, unopinionated, minimalist web framework for Node.js.                                                                                                                                                                                                                                                                                                     |
| email-templates         | Create, preview (browser/iOS Simulator), and send custom email templates for Node.js. Made for Forward Email and Lad.                                                                                                                                                                                                                                          |
| nodemailer              | Easy as cake e-mail sending from your Node.js applications                                                                                                                                                                                                                                                                                                     |
| ejs                     | Embedded JavaScript templates                                                                                                                                                                                                                                                                                                                                  |
| cors                    | CORS is a node.js package for providing a Connect/Express middleware that can be used to enable CORS with various options.                                                                                                                                                                                                                                     |
| bcrypt                  | A library to help you hash passwords.                                                                                                                                                                                                                                                                                                                          |
| dotenv                  | Dotenv is a zero-dependency module that loads environment variables from a .env file into process.env. Storing configuration in the environment separate from code is based on The Twelve-Factor App methodology.                                                                                                                                              |
| http-status-codes       | Constants enumerating the HTTP status codes. Based on the Java Apache HttpStatus API.                                                                                                                                                                                                                                                                          |
| i18next                 | i18next is a very popular internationalization framework for browser or any other javascript environment (eg. Node.js, Deno).                                                                                                                                                                                                                                  |
| i18next-http-middleware | This is a middleware to be used with Node.js web frameworks like express or Fastify and also for Deno.                                                                                                                                                                                                                                                         |
| jsonwebtoken            | An implementation of JSON Web Tokens.                                                                                                                                                                                                                                                                                                                          |
| mongoose                | Mongoose is a MongoDB object modeling tool designed to work in an asynchronous environment. Mongoose supports Node.js and Deno (alpha).                                                                                                                                                                                                                        |
| randomstring            | A module for generating random strings                                                                                                                                                                                                                                                                                                                         |
| redis                   | A modern, high performance Redis client                                                                                                                                                                                                                                                                                                                        |
| validator               | A library of string validators and sanitizers.                                                                                                                                                                                                                                                                                                                 |
| winston                 | A logger for just about everything.                                                                                                                                                                                                                                                                                                                            |
| eslint                  | An AST-based pattern checker for JavaScript.                                                                                                                                                                                                                                                                                                                   |
| eslint-config-prettier  | Turns off all rules that are unnecessary or might conflict with Prettier.                                                                                                                                                                                                                                                                                      |
| eslint-plugin-import    | This plugin intends to support linting of ES2015+ (ES6+) import/export syntax, and prevent issues with misspelling of file paths and import names. All the goodness that the ES2015+ static module syntax intends to provide, marked up in your editor.                                                                                                        |
| eslint-plugin-prettier  | Runs Prettier as an ESLint rule and reports differences as individual ESLint issues.                                                                                                                                                                                                                                                                           |
| eslint-plugin-unicorn   | More than 100 powerful ESLint rules                                                                                                                                                                                                                                                                                                                            |
| prettier                | Prettier is an opinionated code formatter                                                                                                                                                                                                                                                                                                                      |

<hr/>

### Redis

Download Redis for Windows from the official [website](https://redis.io/docs/getting-started/installation/install-redis-on-windows/).

_Mac (using [homebrew](http://brew.sh/)):_

```bash
brew install redis
```

_Linux:_

```bash
sudo apt-get install redis-server
```

### Setup

You can install Node modules using either [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/), which are both package managers for Node.js.

```bash
yarn install # or npm install
```

COPY .env.example to .env

```bash
cp .env.example .env
```

### API Start

```bash
yarn start # or npm start
yarn watch # or npm run watch - watch mode
yarn build # or npm run build - production build
```

### ESlint Start

```bash
yarn lint # or npm run link
yarn lint:write # or npm run lint:write - with prefix --fix
```

### Prettier Start

```bash
yarn prettier # or npm run prettier
yarn prettier:write # or npm run prettier:write - with prefix --fix
```

## API Endpoints

- POST: <http://localhost:8000/auth/sign-in> Sign In
- POST: <http://localhost:8000/auth/sign-up> Sign Up
- GET: <http://localhost:8000/auth/sign-out> Sign Out
- POST: <http://localhost:8000/auth/password/reset> Reset Password
- POST: <http://localhost:8000/auth/password/new/:accessToken> New Password By Reset
- GET: <http://localhost:8000/me> Get User
- POST: <http://localhost:8000/user/verification/request> Verification Request
- GET: <http://localhost:8000/user/verification/:accessToken> Verify
- POST: <http://localhost:8000/user/update> Update User
- POST: <http://localhost:8000/user/update/email> Update Email
- POST: <http://localhost:8000/user/update/password> Update Password
- POST: <http://localhost:8000/user/update/avatar> Update Avatar
- POST: <http://localhost:8000/user/delete> Delete Profile
- POST: <http://localhost:8000/media/image/upload> Image upload

### Mailcatcher

If you're looking for an easy-to-use tool to test your email SMTP functionality, I highly recommend using [Mailcatcher](https://mailcatcher.me/). Mailcatcher is a simple SMTP server that catches all your outgoing emails and displays them in a web interface for easy viewing.

### To install [Prettier](https://prettier.io/) and [ESLint](https://eslint.org/) in [Visual Studio Code](https://code.visualstudio.com/), you can follow these steps:

- Open Visual Studio Code and navigate to your project folder.
- Press Ctrl + Shift + P (Windows) or Cmd + Shift + P (Mac) to open the Command Palette.
- Type "Extensions: Install Extensions" and select the first option that appears.
- In the search bar, type "Prettier" and select the first result that appears.
- Click the "Install" button to install Prettier.
- Repeat step 4 and 5 to install ESLint.

### API Structure

```bash
.
├── src
│  ├── @types
│  │  └── global.d.ts
│  ├── constants
│  │  └── index.ts
│  ├── contracts
│  │  ├── auth.ts
│  │  ├── jwt.ts
│  │  ├── media.ts
│  │  ├── request.ts
│  │  └── user.ts
│  ├── controllers
│  │  ├── authController.ts
│  │  ├── index.ts
│  │  ├── mediaController.ts
│  │  └── userController.ts
│  ├── dataSources
│  │  ├── index.ts
│  │  ├── mongoose.ts
│  │  └── redis.ts
│  ├── guards
│  │  ├── authGuard.ts
│  │  └── index.ts
│  ├── i18n
│  │  ├── index.ts
│  │  └── translations
│  │     ├── en.json
│  │     └── ka.json
│  ├── index.ts
│  ├── infrastructure
│  │  ├── image.ts
│  │  ├── logger.ts
│  │  └── upload.ts
│  ├── mailer
│  │  ├── index.ts
│  │  ├── mailer.ts
│  │  └── userMail.ts
│  ├── middlewares
│  │  ├── authMiddleware.ts
│  │  ├── corsMiddleware.ts
│  │  ├── index.ts
│  │  ├── notFoundMiddleware.ts
│  │  └── uploadSingleImageMiddleware.ts
│  ├── models
│  │  ├── index.ts
│  │  ├── media.ts
│  │  ├── resetPassword.ts
│  │  ├── user.ts
│  │  └── verification.ts
│  ├── routes
│  │  ├── auth.ts
│  │  ├── index.ts
│  │  ├── media.ts
│  │  └── users.ts
│  ├── services
│  │  ├── index.ts
│  │  ├── mediaService.ts
│  │  ├── resetPasswordService.ts
│  │  ├── userService.ts
│  │  └── verificationService.ts
│  ├── storage
│  │  └── public
│  ├── templates
│  │  ├── resetPassword
│  │  │  └── html.ejs
│  │  ├── signUp
│  │  │  └── html.ejs
│  │  ├── successfullyDeleted
│  │  │  └── html.ejs
│  │  ├── successfullyUpdatedEmail
│  │  │  └── html.ejs
│  │  ├── successfullyUpdatedPassword
│  │  │  └── html.ejs
│  │  ├── successfullyUpdatedProfile
│  │  │  └── html.ejs
│  │  ├── successfullyVerified
│  │  │  └── html.ejs
│  │  └── verification
│  │     └── html.ejs
│  ├── utils
│  │  ├── cryptoString.ts
│  │  ├── dates.ts
│  │  ├── hash.ts
│  │  ├── headers.ts
│  │  ├── jwt.ts
│  │  ├── maths.ts
│  │  └── paths.ts
│  └── validations
│     ├── authValidation.ts
│     ├── index.ts
│     └── userValidation.ts
├── .env
├── .env.example
├── .eslintrc
├── .gitignore
├── .nvmrc
├── .prettierrc
├── api-logs.log
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
└── yarn.lock
```

**Note:** For any question [issues](https://github.com/watscho/express-mongodb-rest-api-boilerplate/issues)

## License

This project is an open-source with an [MIT License](https://github.com/watscho/express-mongodb-rest-api-boilerplate/blob/master/LICENSE)

frontend next ==> vercel
backend node express ==> render
database mongodb ==> Mongo Atlas

#### Using middleware in the right order: body parsing → CORS → i18next → auth → router → 404.

// 1. Security headers
app.use(helmetMiddleware); // Sets various HTTP headers for security

// 2. HTTPS redirection (if not handled at proxy level)
app.use(httpsMiddleware); // Optional, depending on deployment

// 3. CORS
app.use(corsMiddleware); // Allows cross-origin requests

// 4. Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 5. Cookie parsing
app.use(cookieParserMiddleware);

// 6. i18next or other request-localization tools
app.use(i18nextMiddleware); // Reads language from headers, cookies, etc.

// 7. Authentication middleware
app.use(authMiddleware); // Decodes session/JWT/etc., attaches user to request

// 8. Main application router
app.use('/api', apiRouter); // All your actual routes

// 9. 404 handler (no route matched)
app.use((req, res, next) => {
res.status(404).json({ message: 'Not Found' });
});

#### app.use(helmet())

helmet() adds security headers.

cookieParser() parses cookies from incoming requests.

Clickjacking (X-Frame-Options)

MIME sniffing (X-Content-Type-Options)

XSS (X-XSS-Protection)

Strict Transport Security (HSTS)

Content Security Policy (CSP) — customize as needed!

#### Use HTTPS in production

OWASP stresses serving authentication over HTTPS only.

Make sure your production environment enforces HTTPS.

Use HSTS header (Helmet sets it by default).

#### Input validation & sanitization

Validate and sanitize all user inputs on signup/login.

Use libraries like joi, zod, or express-validator.

Prevent injection attacks and malformed data.

Rate Limiting Apply rate limiting on auth/signup routes
Input Validation Validate/sanitize all user inputs with libs like Joi, Zod
CSRF Use csurf or JWT in Authorization headers

2. Token Rotation and Expiration Check
   Checking if a token is expired via Redis (which is good). You could rotate the token on each request to prevent replay attacks:

# Generate 2048-bit RSA private key

openssl genrsa -out private.pem 2048

# Extract the public key

openssl rsa -in private.pem -pubout -out public.pem

Incoming request
↓
authGuard (check if allowed)
↓
authValidation (validate input)
↓
authController (process logic)
↓
Response

These are custom middleware and controller modules used in your Express routes:

authController → Contains the business logic (e.g., sign in/out/up).

authGuard → Middleware to protect routes based on auth state (e.g., isGuest, isAuth).

authValidation → Middleware to validate request data before reaching the controller.

Endpoint: POST /auth/sign-up
add to users with objectID in verifications atrribute
add to verifications with that ObjectID
http://localhost:3000/verification/70160b9383675d7b617f397f5357ed4a7d39e6b710efe4aeb893800c5254211f91a86e1bead540811827a1ce2ba804c0
Endpoint: GET /user/verification/{accessToken} accessToken from received email

(Optional) Re‑send the verification email
Endpoint: POST /user/verification/request
Auth: Authorization: Bearer <JWT from sign-up or sign-in>

Endpoint: POST /auth/sign-in

Endpoint: GET /me
Auth: Authorization: Bearer <JWT>

Endpoint: GET /user/update
Auth: Authorization: Bearer <JWT>
