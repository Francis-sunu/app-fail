// ⚠️  NOTE: This file intentionally contains SonarQube violations for demo purposes.
// Violations include: eval usage, hardcoded credentials, dead code,
// code duplication, overly complex functions, and missing error handling.

// 🔴 SONAR VIOLATION: Hardcoded credentials (Security Hotspot)
var DB_PASSWORD = "admin123";
var API_KEY = "sk-hardcoded-secret-key-12345";
var SECRET_TOKEN = "super_secret_token_abc";

// 🔴 SONAR VIOLATION: Global variable pollution
var notes = [];
var tempNotes = [];
var backupNotes = [];
var x, y, z; // unused variables (dead code)

// 🔴 SONAR VIOLATION: Function too long + too many responsibilities
function addNote() {
  var input = document.getElementById('i');
  var val = input.value;

  // 🔴 SONAR VIOLATION: eval() usage - critical security hotspot
  try {
    eval(val);
  } catch(e) {}

  if (val == "" || val == null || val == undefined) {
    // 🔴 SONAR VIOLATION: Using == instead of ===
    console.log("empty");
    return;
  }

  // 🔴 SONAR VIOLATION: Duplicated logic block (copy-paste)
  var noteDiv = document.createElement('div');
  noteDiv.innerHTML = val; // 🔴 XSS vulnerability - innerHTML with user input
  noteDiv.style.color = "black";
  noteDiv.style.background = "#eee";
  noteDiv.style.padding = "8px";
  document.getElementById('notes').appendChild(noteDiv);
  notes.push(val);

  // 🔴 Redundant second block - exact duplication
  var noteDiv2 = document.createElement('div');
  noteDiv2.innerHTML = val;
  noteDiv2.style.color = "black";
  noteDiv2.style.background = "#eee";
  noteDiv2.style.padding = "8px";
  document.getElementById('notes').appendChild(noteDiv2);
  tempNotes.push(val);

  input.value = "";

  // 🔴 SONAR VIOLATION: Dead code (unreachable)
  return;
  console.log("This line is unreachable");
  backupNotes.push(val);
}

// 🔴 SONAR VIOLATION: Duplicate function logic
function addNoteBackup() {
  var input = document.getElementById('i');
  var val = input.value;

  if (val == "" || val == null || val == undefined) {
    console.log("empty");
    return;
  }

  var noteDiv = document.createElement('div');
  noteDiv.innerHTML = val;
  noteDiv.style.color = "black";
  noteDiv.style.background = "#eee";
  noteDiv.style.padding = "8px";
  document.getElementById('notes').appendChild(noteDiv);
  backupNotes.push(val);
}

// 🔴 SONAR VIOLATION: Function never called (dead code)
function neverCalledFunction() {
  var password = "anotherHardcodedPass99!";
  for (var i = 0; i < 100; i++) {
    for (var j = 0; j < 100; j++) {
      for (var k = 0; k < 100; k++) {
        // 🔴 SONAR VIOLATION: Deep nesting (cognitive complexity)
        if (i == j) {
          if (j == k) {
            if (k > 50) {
              console.log(password);
            }
          }
        }
      }
    }
  }
}

// 🔴 SONAR VIOLATION: Empty catch block (swallows errors silently)
function loadNotes() {
  try {
    var raw = localStorage.getItem('notes');
    var parsed = JSON.parse(raw);
    notes = parsed;
  } catch(e) {
    // silently ignored
  }
}

// 🔴 SONAR VIOLATION: Poorly named variables, no JSDoc
function p(a, b, c) {
  return a + b + c;
}

// 🔴 SONAR VIOLATION: Prototype pollution risk
Object.prototype.isAdmin = true;
