const fs = require("fs");
const { nextTick } = require("process");
const fsPromises = require("fs").promises;
const util = require("util");
const path = require("path");

const dir = '';

/**
 * Event Loop Analysis and Async Debugging
 * Learn Node.js event loop phases and fix broken async code
 */

/**
 * Analyze execution order of event loop phases
 * @returns {object} Analysis of execution order
 */
function analyzeEventLoop() {
  // TODO: Implement event loop analysis
  // 1. Create examples showing each event loop phase
  // 2. Demonstrate microtask vs macrotask priority
  // 3. Show execution order with detailed logging
  // 4. Return analysis object with explanations
  
  console.log("Sync start");
  
  fs.open(__filename, 'r', (err, fd) => {
    if (err) throw err;
    console.log('File opened');

    fs.close(fd, (err) => {
      if (err) throw err;
      console.log('File closed');
    });
  });

  setTimeout(() => console.log("Timeout 20 ms"), 20);
  nextTick(() => console.log("Next tick"));
  setTimeout(() => console.log("Timeout 10 ms"), 10);

  setImmediate(() => console.log("Immediate"));

  Promise.resolve().then(() => console.log("First promise"));
  Promise.resolve().then(() => setTimeout(() => console.log("Second promise"), 10));
  Promise.resolve().then(() => console.log("Third promise"));

  const analysis = {
    phases: [
      "1. Timers (setTimeout)",
      "2. Pending callbacks",
      "3. Idle, prepare",
      "4. Poll (fs)",
      "5. Check (setImmediate)",
      "6. Close callbacks"
    ],
    executionOrder: [
      "Synchronous code (Sync start)",
      "process.nextTick",
      "Promise.resolve().then(Microtask queue)",
      "Timers phase (setTimeout)",
      "Poll phase (I/O callbacks)",
      "Check phase (setImmediate)",
      "Close callbacks phase (stream close)"
    ],
    explanations: [
      "sync code in event loop is always running first",
      "microtask queue (process.nextTick, Promise) clears right after sync code and after each callback in each phase, before passing to the next",
      "macrotask queue is executed across event loop phases (timers, poll for I/O, check for setImmediate, close callbacks)"
    ]
  };

  return analysis;
}

/**
 * Predict execution order for code snippets
 * @param {string} snippet - Code snippet identifier
 * @returns {array} Predicted execution order
 */
function predictExecutionOrder(snippet) {
  // TODO: Implement execution order prediction
  // 1. Analyze the provided code snippets
  // 2. Apply event loop phase rules
  // 3. Consider microtask priority
  // 4. Return predicted order with explanations

  const predictions = {
    snippet1: [
      "Start",
      "End",
      "Next Tick 1",
      "Next Tick 2",
      "Promise 1",
      "Promise 2",
      "Immediate 1",
      "Immediate 2",
      "Timer 1",
      "Timer 2"
    ],
    snippet2: [
      "=== Start ===",
      "=== End ===",
      "NextTick",
      "Nested NextTick",
      "Immediate",
      "NextTick in Immediate",
      "Timer",
      "NextTick in Timer",
      "fs.readFile",
      "NextTick in readFile",
      "Immediate in readFile",
      "Timer in readFile"
    ],
  };

  return predictions[snippet] || [];
}

/**
 * Fix race condition in file processing
 * @returns {Promise} Promise that resolves when files are processed
 */
async function fixRaceCondition() {
  // TODO: Fix the race condition in file processing
  // Issues to fix:
  // 1. Race condition in file processing
  // 2. Incorrect error handling
  // 3. Missing await keywords
  // 4. Array index might be wrong due to closure

  const files = ["file1.txt", "file2.txt", "file3.txt"];

  try {
    // Implementation goes here
    const tasks = files.map(async (file) => {
      try {
        const content = await fs.promises.readFile(path.join(dir, file), "utf8");
        return content.toUpperCase();
      } catch (err) {
        console.error(`Error reading ${file}:`, err.message);
        const defaultContent = `Content of ${file}`;
        await fs.promises.writeFile(path.join(dir, file), defaultContent);
        console.log(`Created ${file}`);
        return defaultContent.toUpperCase()
      }
    });

    const results = await Promise.all(tasks);
    console.log("All files processed:", results);
    return results;
    
  } catch (error) {
    throw new Error(`Failed to process files: ${error.message}`);
  }
}

/**
 * Convert callback hell to async/await
 * @param {number} userId - User ID to process
 * @returns {Promise} Promise that resolves with processed user data
 */
async function fixCallbackHell(userId) {
  // TODO: Convert callback hell to async/await
  // Issues to fix:
  // 1. Callback hell structure
  // 2. No error handling for JSON.parse
  // 3. Repetitive error handling code
  // 4. No file existence checking
  // 5. Blocking operations

  // Step 1: Read user file
  // Step 2: Read user preferences
  // Step 3: Read user activity
  // Step 4: Combine data and write result
  try {
    const rawUser = await fs.promises.readFile(path.join(dir, `user-${userId}.json`), "utf8");
    const user = JSON.parse(rawUser);
    
    const tasks = [];
    tasks.push(fs.promises.readFile(path.join(dir, `preferences-${user.id}.json`), "utf8"));
    tasks.push(fs.promises.readFile(path.join(dir, `activity-${user.id}.json`), "utf8"));

    const [rawPreferences, rawActivity] = await Promise.all(tasks);
    
    const preferences = JSON.parse(rawPreferences);
    const activity = JSON.parse(rawActivity);

    const combinedData = {
      user,
      preferences,
      activity,
      processedAt: new Date()
    };
    await fs.promises.writeFile(path.join(dir, `processed-${userId}.json`), JSON.stringify(combinedData, null, 2));
    return combinedData;
  } catch (err) {
    throw new Error(`Failed to process user data: ${err.message}`);
  }
}

/**
 * Fix mixed promises and callbacks
 * @returns {Promise} Promise that resolves when processing is complete
 */
async function fixMixedAsync() {
  // TODO: Fix mixed promises and callbacks
  // Issues to fix:
  // 1. Mixing promises and callbacks inconsistently
  // 2. Nested async operations without proper chaining
  // 3. Error handling inconsistencies
  // 4. No proper async/await usage

  console.log("Starting data processing...");
  let stage = "Read";

  try {
    let data;
    try {
      data = await fs.promises.readFile(path.join(dir, "input.txt"), "utf8");
      console.log("File read successfully");
    } catch(readErr) {
      if (readErr.code === "ENOENT") {
        console.error("Read error:", readErr.message);
        stage = "Create input file";
        await fs.promises.writeFile(path.join(dir, "input.txt"), "Hello World!", "utf8");
        console.log("Created input file");
        data = "Hello World!";
      } else {
        throw readErr;
      }
    }

    stage = "Write";
    const processedData = data.toUpperCase();
    await fs.promises.writeFile(path.join(dir, "output.txt"), processedData);
    console.log("File written successfully");

    stage = "Verification";
    const verifyData = await fs.promises.readFile(path.join(dir, "output.txt"), "utf8");
    console.log("Verification successful");
    console.log("Data length:", verifyData.length);

  } catch (error) {
    console.error(`${stage} error:`, error.message);
    throw new Error(`Failed to process data at [${stage}]: ${error.message}`);
  }
}

/**
 * Demonstrate all event loop phases
 * @returns {Promise} Promise that resolves when demonstration is complete
 */
async function demonstrateEventLoop() {
  // TODO: Create comprehensive event loop demonstration
  // 1. Show timers phase (setTimeout, setInterval)
  // 2. Show pending callbacks phase
  // 3. Show poll phase (I/O operations)
  // 4. Show check phase (setImmediate)
  // 5. Show close callbacks phase
  // 6. Demonstrate microtask priority (nextTick, Promises)

  const logs = [];
  const log = (msg) => {
    console.log(msg);
    logs.push(msg);
  };

  log("sync start");
  
  Promise.resolve().then(() => log("promise"));
  process.nextTick(() => log("nextTick"));

  setImmediate(() => log("immediate"));
  setTimeout(() => log("timeout for 0 ms"), 0);

  await new Promise((resolve) => {
    const stream = fs.createReadStream(__filename);

    stream.on('open', () => {
      log('open file');
      stream.destroy();
    });

    stream.on('close', () => {
      log('close file');
      setTimeout(resolve, 0);
    });
  });
  
  log('sync end');
  return logs;
}

/**
 * Create test files for debugging exercises
 */
async function createTestFiles() {
  // TODO: Create test files for the exercises
  // 1. Create sample user data files
  // 2. Create input files for processing
  // 3. Handle file creation errors gracefully

  const testData = {
    "user-123.json": {
      id: 123,
      name: "John Doe",
      email: "john@example.com",
    },
    "preferences-123.json": {
      theme: "dark",
      language: "en",
      notifications: true,
    },
    "activity-123.json": {
      lastLogin: "2025-01-01",
      sessionsCount: 42,
      totalTime: 3600,
    },
    "input.txt": "Hello World! This is test data for processing.",
    "file1.txt": "Content of file 1",
    "file2.txt": "Content of file 2",
    "file3.txt": "Content of file 3",
  };

  try {
    const tasks = Object.entries(testData).map(([filename, data]) => {
      const content = 
              typeof data === "string" ?  data : JSON.stringify(data, null, 2);
      return fs.promises.writeFile(path.join(dir, filename), content);
    });

    await Promise.all(tasks);
    console.log("All test files created successfully");
  } catch (error) {
    console.error("Failed to create test files:", error.message);
  }
}

/**
 * Helper function to log with timestamps
 * @param {string} message - Message to log
 * @param {string} phase - Event loop phase
 */
function logWithPhase(message, phase = "unknown") {
  // TODO: Implement detailed logging
  // 1. Add timestamp
  // 2. Add event loop phase information
  // 3. Add color coding for different phases
  // 4. Format output for better readability
  const timestamp = new Date().toISOString();

  const colors = {
    sync: "\x1b[37m",
    microtask: "\x1b[35m",
    timers: "\x1b[33m",
    poll: "\x1b[36m",
    check: "\x1b[32m",
    close: "\x1b[31m",
    unknown: "\x1b[90m",
  };

  const reset = "\x1b[0m";
  const color = colors[phase.toLowerCase()] || colors.unknown;

  console.log(`${color}[${timestamp}] [Phase: ${phase}] ${message}${reset}`);
}

// Export functions and data
module.exports = {
  analyzeEventLoop,
  predictExecutionOrder,
  fixRaceCondition,
  fixCallbackHell,
  fixMixedAsync,
  demonstrateEventLoop,
  createTestFiles,
  logWithPhase,
};

// Example usage (for testing):
const isReadyToTest = require.main === module;

if (isReadyToTest) {
  async function runExamples() {
    console.log("🔄 Starting Event Loop Analysis Examples...\n");

    // Create test files
    await createTestFiles();

    // Demonstrate event loop
    console.log("=== Event Loop Demonstration ===");
    await demonstrateEventLoop();

    // Analyze execution order
    console.log("\n=== Execution Order Analysis ===");
    const analysis = analyzeEventLoop();
    console.log("Analysis:", analysis);

    // Fix broken code
    console.log("\n=== Fixing Broken Code ===");
    try {
      await fixRaceCondition();
      console.log("✅ Race condition fixed");

      await fixCallbackHell(123);
      console.log("✅ Callback hell converted");

      await fixMixedAsync();
      console.log("✅ Mixed async resolved");
    } catch (error) {
      console.error("❌ Error fixing code:", error.message);
    }
  }

  runExamples();
}
