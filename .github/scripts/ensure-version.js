// Compares the version in package.json with the latest version published on npm.
//
//   node .github/scripts/ensure-version.js           -> raises the patch version if the developer has not increased it
//   node .github/scripts/ensure-version.js --check   -> only reports, changes nothing (used on pull requests)
//
// Writes to $GITHUB_OUTPUT when run in GitHub Actions:
//   version   - the version to publish
//   increased - true if the developer increased the version in package.json themselves,
//               false if it had to be raised by the pipeline
// PUBLISHED_VERSION can be set to skip the npm lookup (useful for local testing).

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "..");
const checkOnly = process.argv.includes("--check");

const readPackage = () => JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const parse = (version) => {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
    if (!match) {
        throw new Error(`Unsupported version format "${version}", expected x.y.z`);
    }
    return match.slice(1).map(Number);
};

const compare = (a, b) => {
    const pa = parse(a);
    const pb = parse(b);
    for (let i = 0; i < 3; i++) {
        if (pa[i] !== pb[i]) return pa[i] - pb[i];
    }
    return 0;
};

const getPublishedVersion = (name) => {
    if (process.env.PUBLISHED_VERSION) return process.env.PUBLISHED_VERSION;
    try {
        return execSync(`npm view ${name}@latest version`, { encoding: "utf8" }).trim();
    } catch (error) {
        if (String(error.stderr || "").includes("E404")) return null; // never published
        throw error;
    }
};

const setOutput = (key, value) => {
    if (process.env.GITHUB_OUTPUT) {
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
    }
};

const pkg = readPackage();
const local = pkg.version;
const published = getPublishedVersion(pkg.name);

console.log(`package.json: ${local}`);
console.log(`npm (latest): ${published ?? "not published"}`);

let version = local;
const increased = !published || compare(local, published) > 0;

if (!increased) {
    const [major, minor, patch] = parse(published);
    const next = `${major}.${minor}.${patch + 1}`;

    if (checkOnly) {
        console.log(
            `::warning title=Version not increased::package.json has ${local} but ${published} is already published. ` +
            `The release pipeline will publish ${next} automatically after merge (or increase it yourself in this PR).`
        );
        version = next;
    } else {
        console.log(`Version not increased, setting ${next}`);
        execSync(`npm version ${next} --no-git-tag-version`, { cwd: root, stdio: "inherit" });
        version = readPackage().version;
    }
} else {
    console.log(`Version ${local} was increased by the developer, publishing as is`);
}

const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
if (!changelog.includes(`## v${version}`)) {
    console.log(`::warning title=CHANGELOG::CHANGELOG.md has no "## v${version}" entry.`);
}

setOutput("version", version);
setOutput("increased", String(increased));
