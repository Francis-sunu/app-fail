# ❌ Note App — CI/CD Demo (Fails Sonar)

A deliberately flawed note-taking app used to demonstrate a **failing** SonarQube quality gate in a CI/CD pipeline. **Do not use this code in production.**

## Project Structure
```
app-fail/
├── src/
│   ├── index.html       # Missing charset, uses eval() inline
│   ├── styles.css       # Duplicate CSS rules
│   └── app.js           # Multiple Sonar violations (see below)
├── sonar-project.properties
└── .github/
    └── workflows/
        └── ci-cd.yml    # Pipeline — fails at Quality Gate
```

## Pipeline Stages
| Stage | Status | Notes |
|-------|--------|-------|
| Lint | ⚠️ Warn | ESLint warns, doesn't block |
| SonarQube Scan | ❌ Fail | Multiple issues found |
| Quality Gate | ❌ FAIL | Gate not met — pipeline stops |
| Build | ⏭️ Skipped | Blocked by Sonar failure |
| Deploy | ⏭️ Skipped | Never reached |

## Intentional SonarQube Violations

### 🔴 Critical Security Hotspots
| Violation | Location | Sonar Rule |
|-----------|----------|------------|
| `eval()` usage | `app.js:21`, `index.html` | javascript:S1523 |
| Hardcoded credentials | `app.js:4-6` | javascript:S2068 |
| `innerHTML` with user input (XSS) | `app.js:32,45` | javascript:S5247 |
| `Object.prototype` pollution | `app.js:last line` | javascript:S6479 |

### 🟠 Bugs
| Violation | Location | Sonar Rule |
|-----------|----------|------------|
| `==` instead of `===` | Multiple | javascript:S1520 |
| Unreachable code after `return` | `app.js:53` | javascript:S1763 |
| Empty catch block | `app.js:loadNotes()` | javascript:S108 |

### 🟡 Code Smells
| Violation | Location | Sonar Rule |
|-----------|----------|------------|
| Duplicated logic blocks | `addNote` / `addNoteBackup` | javascript:S1192 |
| Dead code / unused variables | `x, y, z`, `neverCalledFunction` | javascript:S1481 |
| Deep nesting / high complexity | `neverCalledFunction` | javascript:S3776 |
| Function too long | `addNote()` | javascript:S138 |

## Required GitHub Secrets
| Secret | Description |
|--------|-------------|
| `SONAR_TOKEN` | SonarQube/SonarCloud auth token |
| `SONAR_HOST_URL` | Your SonarQube server URL |
