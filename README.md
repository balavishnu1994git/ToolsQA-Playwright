# ToolsQA — Playwright Test Automation Framework

An end-to-end test automation framework built with **Playwright** for automating the [Practice Software Testing - Toolshop](https://practicesoftwaretesting.com) website, covering **UI testing**, **API testing**, and **Visual testing**.

---

## 📁 Project Structure

```
ToolsQA-Playwright/
├── tests/
│   ├── api/
│   │   └── api.spec.js                  # API tests — GET products, POST login
│   ├── Home_Page/
│   │   ├── Home.spec.js                 # Home page UI + visual tests
│   │   └── Home.spec.js-snapshots/      # Baseline screenshots
│   ├── Check_Out/
│   │   └── AddtoCart.spec.js            # Add to cart + full checkout flow
│   ├── Login/
│   │   └── Login.js                     # Login Page Object class
│   └── auth.setup.spec.js               # Auth session setup — runs first
├── .auth/
│   └── customer02.json                  # Saved session cookies (auto generated)
├── .env                                 # Environment variables (not committed)
├── .gitignore
├── playwright.config.js                 # Playwright configuration
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Browser automation and API testing |
| Node.js | Runtime environment |
| JavaScript | Programming language |
| Page Object Model | Test design pattern |
| Storage State | Auth session reuse across tests |
| Visual Testing | Built-in screenshot comparison |
| dotenv | Environment variable management |

---

## ✅ Prerequisites

- Node.js 18 or above
- npm
- VS Code (recommended)

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/balavishnu1994git/ToolsQA-Playwright.git
cd ToolsQA-Playwright
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

### 4. Create `.env` File
Create a `.env` file in the root folder:
```
URL1=https://practicesoftwaretesting.com
```

---

## ▶️ Running Tests

### Run Auth Setup First (One Time)
```bash
npx playwright test --project=setup
```

### Run All Tests
```bash
npx playwright test
```

### Run a Specific Test File
```bash
npx playwright test tests/api/api.spec.js
npx playwright test tests/Home_Page/Home.spec.js
npx playwright test tests/Check_Out/AddtoCart.spec.js
```

### Run in Headed Mode (See Browser)
```bash
npx playwright test --headed
```

### Update Visual Snapshots
```bash
npx playwright test --update-snapshots
```

### Debug Mode
```bash
npx playwright test --debug
```

### View HTML Report
```bash
npx playwright show-report
```

---

## 🧪 Test Modules

### 1. 🔐 Auth Setup (`tests/auth.setup.spec.js`)
Runs **first before all tests**. Logs in once and saves session to `.auth/customer02.json` so all other tests can reuse it without logging in every time.

```
Login once → Save session → All tests reuse it ✅
```

---

### 2. 🏠 Home Page Tests (`tests/Home_Page/Home.spec.js`)

**Without Auth:**

| Test | Description |
|---|---|
| `visual test` | Screenshot comparison — `homepage-noauth.png` |
| `check the count of item displayed` | Verifies 9 products shown in grid |
| `check for Thor Hammer` | Search and verify Thor Hammer appears |

**With Auth (Session Reuse):**

| Test | Description |
|---|---|
| `visual test auth` | Screenshot comparison — `homepage-auth.png` |
| `check user signed in auth flow` | Verifies nav shows `Jack Howe`, Sign in hidden |

---

### 3. 🛒 Add to Cart & Checkout (`tests/Check_Out/AddtoCart.spec.js`)

Full end-to-end checkout flow:

| Step | Action |
|---|---|
| Search | Search for "Thor Hammer" |
| Product | Click and verify product page |
| Add to Cart | Click Add to Cart |
| Step 1 | Proceed to cart |
| Step 2 | Fill address — Kerala, India (685606) |
| Step 3 | Select Buy Now Pay Later — 6 EMI |
| Confirm | Confirm order ✅ |
| Visual | Screenshot (headless mode only) |

Also includes API check — verifies Thor Hammer is in stock via API.

---

### 4. 🔌 API Tests (`tests/api/api.spec.js`)

Direct API testing — no browser needed:

| Test | Endpoint | Verified |
|---|---|---|
| GET Products | `GET /products` | 200 status, 50 total, 9 per page |
| POST Login | `POST /users/login` | 200 status, bearer token, expires in 300s |

---

### 5. 📄 Login Page Object (`tests/Login/Login.js`)

Reusable class used across tests:

| Method | Description |
|---|---|
| `goto()` | Navigate to home page |
| `login(email, password)` | Fill and submit login form |
| `verifyLoginSuccess()` | Verify redirect and nav shows Jack Howe |

---

## ⚙️ Playwright Configuration

```javascript
// playwright.config.js
export default defineConfig({
  testDir: './tests',
  workers: 1,           // sequential execution
  fullyParallel: false, // one test at a time
  timeout: 60000,
  reporter: [['html', { open: 'on-failure' }]],

  projects: [
    { name: 'setup', testMatch: /.*\.setup\.spec\.js/ },
    {
      name: 'chromium',
      dependencies: ['setup'], // setup runs first
      use: {
        storageState: '.auth/customer02.json',
        headless: false,
        screenshot: 'only-on-failure',
        testIdAttribute: 'data-test',
      }
    }
  ]
});
```

---

## 🖼️ Visual Testing

Screenshot comparisons are stored in:
```
tests/Home_Page/Home.spec.js-snapshots/
├── homepage-noauth-chromium-win32.png
└── homepage-auth-chromium-win32.png
```

To update baselines after UI changes:
```bash
npx playwright test --update-snapshots
```

---

## 🔐 Authentication Strategy

```
auth.setup.spec.js runs ONCE
        ↓
Saves session → .auth/customer02.json
        ↓
All tests load session automatically
        ↓
No repeated login = faster tests ✅
```

---

## 🌐 Test URLs

| Type | URL |
|---|---|
| UI | `https://practicesoftwaretesting.com` |
| API | `https://api.practicesoftwaretesting.com` |

---

## 🙈 .gitignore

```
node_modules/
playwright-report/
test-results/
.auth/           # never commit session files
.env             # never commit credentials
```

---

## 📊 Test Report

After running tests open the HTML report:
```bash
npx playwright show-report
```

| Section | Details |
|---|---|
| ✅ Passed | Green |
| ❌ Failed | Red — with screenshot and trace |
| 📸 Screenshots | Auto captured on failure |
| 🔍 Trace Viewer | Step by step test replay |

---

## 👤 Author

**Vishnu Balakrishnan**
GitHub: [@balavishnu1994git](https://github.com/balavishnu1994git)
