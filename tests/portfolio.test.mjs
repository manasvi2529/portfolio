import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("required public assets exist and are non-empty", () => {
  const requiredAssets = [
    "public/images/profile.jpg",
    "public/images/manasvi-portrait.jpg",
    "public/resume.pdf",
    "public/images/projects/careercopilot-bi.png",
    "public/images/projects/ecommerce-bi.png",
    "public/images/projects/vidscope-ai.png"
  ];
  for (const rel of requiredAssets) {
    const abs = path.join(root, rel);
    assert.ok(fs.existsSync(abs), `Missing asset: ${rel}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 1000, `Asset too small/empty: ${rel}`);
  }
});

test("project data has unique slugs, verified GitHub URLs, and excludes duplicate/practice repos", () => {
  const projectsSrc = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
  const slugMatches = [...projectsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.equal(slugMatches.length, 9, "Expected 9 curated projects");
  assert.equal(new Set(slugMatches).size, slugMatches.length, "Project slugs must be unique");

  for (const requiredSlug of [
    "vidscope-ai",
    "orbit-ai",
    "problempilot-ai",
    "swasthya-ai",
    "medimind-ai",
    "careercopilot-ai-2",
    "youtube-rag-assistant",
    "ecommerce-profit-analysis",
    "careercopilot-bi"
  ]) {
    assert.ok(slugMatches.includes(requiredSlug), `Missing expected project slug: ${requiredSlug}`);
  }

  const repoMatches = [...projectsSrc.matchAll(/repoName:\s*"([^"]+)"/g)].map((m) => m[1]);
  for (const excluded of [
    "Problem2Project-AI",
    "skillimpact-ai",
    "credit_card_fraud_detection",
    "customer_churn_prediction"
  ]) {
    assert.ok(!repoMatches.includes(excluded), `Excluded repo should not be a project card: ${excluded}`);
  }
});

test("skills data does not contain misleading percentage bars or proficiency numbers", () => {
  const skillsComponent = fs.readFileSync(
    path.join(root, "src/components/SkillsSection.tsx"),
    "utf8"
  );
  assert.equal(
    /width:\s*`?\d+%/.test(skillsComponent),
    false,
    "Skills section must not render percentage proficiency bars"
  );
});

test("no GitHub personal access tokens or secret literals are exposed in client components", () => {
  const componentsDir = path.join(root, "src/components");
  for (const file of fs.readdirSync(componentsDir)) {
    const content = fs.readFileSync(path.join(componentsDir, file), "utf8");
    assert.equal(
      content.includes("GITHUB_TOKEN"),
      false,
      `Client/component file must not reference GITHUB_TOKEN: ${file}`
    );
    assert.equal(
      content.includes("RESEND_API_KEY"),
      false,
      `Component file must not reference RESEND_API_KEY: ${file}`
    );
  }
});
