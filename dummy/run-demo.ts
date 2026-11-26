import "dotenv/config";
import fs from "fs";
import path from "path";
import { generateAiReview, generateChatReply } from "../lib/ai-review";

// ANSI Color Helpers for Terminal Presentation
const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  magenta: "\x1b[35m",
  blue: "\x1b[34m",
};

async function runDemo() {
  console.clear();
  console.log(`${colors.magenta}${colors.bold}================================================================${colors.reset}`);
  console.log(`${colors.cyan}${colors.bold}               🐰  CodeUsagi AI Demo Runner  🐰               ${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}================================================================${colors.reset}\n`);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log(`${colors.yellow}⚠️ Warning: GEMINI_API_KEY not found in .env, using rule-based simulator.${colors.reset}\n`);
  } else {
    console.log(`${colors.green}✓ Gemini API key detected.${colors.reset} Live AI analysis will be performed.\n`);
  }

  // 1. Load Dummy Code File
  const dummyFilePath = path.join(__dirname, "sample-code-with-bugs.ts");
  const codeContent = fs.readFileSync(dummyFilePath, "utf-8");

  // Create a simulated unified git diff for the pull request
  const diffLines = codeContent
    .split("\n")
    .map(line => `+${line}`)
    .join("\n");

  const diffHunk = `@@ -0,0 +1,52 @@\n${diffLines}`;

  const files = [
    {
      filePath: "src/api/user-controller.ts",
      diff: diffHunk,
      content: codeContent,
    },
  ];

  console.log(`${colors.blue}${colors.bold}📂 Step 1: Simulating Incoming Pull Request (#42)${colors.reset}`);
  console.log(`- Repository: ${colors.bold}acme-corp/backend-api${colors.reset}`);
  console.log(`- Changed File: ${colors.cyan}src/api/user-controller.ts${colors.reset} (+52 lines)`);
  console.log(`- Analyzing with tone: ${colors.yellow}supportive${colors.reset}, strictness: ${colors.yellow}strict${colors.reset}...\n`);

  console.log(`${colors.cyan}⏳ Contacting CodeUsagi AI Review Engine (Google Gemini 2.5 Flash)...${colors.reset}`);
  const startTime = Date.now();

  const reviewResult = await generateAiReview(
    "acme-corp",
    "backend-api",
    42,
    files,
    {
      tone: "supportive",
      strictness: "strict",
    }
  );

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`${colors.green}✓ Review generated in ${elapsed}s!${colors.reset}\n`);

  // 2. Display High-Level Summary
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}📋 PULL REQUEST SUMMARY${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}`);
  console.log(reviewResult.summary);
  console.log();

  // 3. Display Line-by-Line Code Review Comments
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}🔍 LINE-BY-LINE REVIEW COMMENTS (${reviewResult.comments.length} findings)${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}\n`);

  reviewResult.comments.forEach((comment, idx) => {
    console.log(
      `${colors.red}${colors.bold}[Issue #${idx + 1}]${colors.reset} ${colors.cyan}${comment.filePath}:${comment.line}${colors.reset}`
    );
    if (comment.codeSnippet) {
      console.log(`   ${colors.dim}Code: ${comment.codeSnippet.trim()}${colors.reset}`);
    }
    console.log(`   ${colors.yellow}Comment:${colors.reset} ${comment.content}\n`);
  });

  // 4. Interactive @codeusagi Chat & Autonomous Fix Demonstration
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}💬 STEP 2: SIMULATING DEVELOPER ASKING @codeusagi FOR A FIX${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}----------------------------------------------------------------${colors.reset}\n`);

  const developerQuestion = "@codeusagi can you fix the SQL injection vulnerability in handleSearchUser using parameterized queries?";
  console.log(`${colors.cyan}Developer commented:${colors.reset} "${developerQuestion}"\n`);
  console.log(`${colors.cyan}⏳ Generating autonomous assistant fix...${colors.reset}`);

  const chatReply = await generateChatReply(
    [],
    developerQuestion,
    `File: src/api/user-controller.ts\nContent:\n${codeContent}`
  );

  console.log(`\n${colors.green}${colors.bold}🐰 CodeUsagi Response:${colors.reset}`);
  console.log(chatReply);

  console.log(`\n${colors.magenta}${colors.bold}================================================================${colors.reset}`);
  console.log(`${colors.green}${colors.bold}✨ Demo completed successfully!${colors.reset}`);
  console.log(`${colors.dim}You can also open the Web UI at http://localhost:3000 to show the dashboard.${colors.reset}`);
  console.log(`${colors.magenta}${colors.bold}================================================================${colors.reset}\n`);
}

runDemo().catch(err => {
  console.error("Demo failed with error:", err);
  process.exit(1);
});
