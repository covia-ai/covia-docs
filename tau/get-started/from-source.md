---
title: Build Tau by Covia from source
sidebar_label: Build from source
description: Build Tau by Covia from its source with Java 25 and Maven, run the jar, run the tests, and build a native installer.
sidebar_position: 4
---

# Build Tau by Covia from source

Tau by Covia is open source under the Eclipse Public License 2.0 (as is the Covia runtime it embeds; the Covia SDKs are Apache 2.0). Building it yourself gives you `target/tau.jar`, which runs on any computer with Java 25. This is also the only way to run Tau before the first release is published; once it is, each release also carries the same jar as `tau-<version>.jar`, listed in its `SHA256SUMS.txt`. This page builds the jar, runs it, runs the tests, and builds a native installer.

## Before you start

- **Java 25 or later** (a full JDK, not only a runtime). Check with `java -version`.
- **Maven 3.9 or later**. Check with `mvn -version`.
- **Git**.
- While Tau's `pom.xml` names a SNAPSHOT version of Covia (it does today: `0.13.0-SNAPSHOT`), you also build and install Covia locally, as in step 2. A Covia release would resolve from Maven Central instead.

## Build and run

1. Clone Tau:

   ```bash
   git clone https://github.com/covia-ai/tau.git
   cd tau
   ```

2. Clone Covia beside Tau and install the modules Tau uses, all together, so the embedded runtime, shared UI, and integrations come from the same snapshot:

   ```bash
   git clone -b develop https://github.com/covia-ai/covia.git ../covia   # once, beside tau
   cd ../covia
   .github/scripts/install-convex.sh
   mvn -pl venue,workbench,covia-discord,covia-telegram,covia-claude-code,covia-speech -am install -DskipTests
   cd ../tau
   ```

   Installing only `venue` leaves the other modules stale. Tau's own CI builds the snapshot from Covia's `develop` branch. The script builds the one dependency Covia takes from unreleased source, at the commit Covia names, and does nothing when that dependency is a release. On Windows, run it in Git Bash. Repeat this step when Tau moves to a newer Covia snapshot.

3. Build the jar:

   ```bash
   mvn package
   ```

   The result is `target/tau.jar`, with Tau's character art beside it in `target/character/`. Keep the two together: a jar without that folder beside it shows the plain τ glyph. The art is © Covia Labs Pte. Ltd., all rights reserved, and is not covered by the EPL-2.0 licence.

4. Run it:

   ```bash
   java -jar target/tau.jar
   ```

The first launch opens setup: see [First run](./first-run.md). Your data goes to `~/.tau` (`%USERPROFILE%\.tau` on Windows), the same folder an installed copy uses.

To keep a separate data folder, for example to run a second, independent Tau beside your own, pass a settings file. That file's folder becomes the data folder:

```bash
java -jar target/tau.jar ~/tau-second/config.json
```

Tau creates the folder and a commented `config.json` if they do not exist. Two copies cannot use the same port: give the second one another `venue.port` in its `config.json` (see [config.json](../reference/config-json.md)).

## Check it worked

The window opens with the first-run setup, or with **Welcome back** if you already have a `~/.tau`. To check without a window:

```bash
java -jar target/tau.jar --self-test ~/tau-check
echo "exit code: $?"
```

It runs a throwaway, headless Tau in `~/tau-check` and exits `0` when every check passed, `1` when one failed, `2` when the folder is refused, and `64` when no folder is given. The report is in `~/tau-check/self-test-report.txt`. The checks are listed on the [macOS](./macos.md#check-it-worked) page and are the same everywhere.

## Run the tests

```bash
mvn test
```

The tests boot real venues headless and never open a window or a tray icon. Chat tests use the echo model (`v/test/ops/llm`), so no API key is needed.

## Build an installer

After `mvn package`, build the installers your operating system makes:

```bash
packaging/package.sh all     # → target/installer/
```

| Run on | Builds | Also needs |
|---|---|---|
| macOS | `.dmg` | Xcode command-line tools (for `iconutil`; not checked on a clean Mac) |
| Windows (Git Bash) | `.msi` | WiX |
| Linux | `.deb` and `.AppImage` | `fakeroot`, and `appimagetool` (on `PATH`, or named by `APPIMAGETOOL`) for the AppImage |

Every platform needs the JDK's `jlink` and `jpackage`, from a JDK 25 on `PATH` or in `JAVA_HOME`. The script links a reduced Java 25 runtime from `packaging/runtime-modules.txt` and packages it with the jar, so the installer needs no Java on the target computer. Installers are named `tau-<version>-<os>-<arch>.<type>`, where `<arch>` is the JDK's architecture (`x64` or `arm64`).

The script's other commands build one stage at a time:

| Command | Does |
|---|---|
| `packaging/package.sh runtime` | Links the bundled Java runtime |
| `packaging/package.sh image` | The runtime, then the application image |
| `packaging/package.sh installer dmg` (or `msi`, `deb`) | One installer from the image |
| `packaging/package.sh appimage` | An AppImage from the image (Linux) |

Builds are unsigned unless signing is set up. On macOS, set `TAU_MAC_SIGN_IDENTITY` (and optionally `TAU_MAC_KEYCHAIN`) to have `jpackage` sign. `TAU_APP_VERSION` overrides the version the installer carries. Install the result as on the [macOS](./macos.md), [Windows](./windows.md), or [Linux](./linux.md) page.

## If it goes wrong

- **`mvn package` cannot resolve `ai.covia:venue`**: the matching Covia snapshot is not installed. Run step 2 again, installing every listed module together.
- **Compilation fails on language level**: `java -version` and `mvn -version` must both report Java 25 or later. Set `JAVA_HOME` to a JDK 25.
- **`target/tau.jar is missing: run mvn package first`**: `package.sh` was run before `mvn package`.
- **Tau starts but says it is already running**: another Tau holds the port. See [Already running](../help/troubleshooting.md#already-running).
- Anything else: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Build Tau by Covia from source. Check java -version and mvn -version report Java 25+ and
Maven 3.9+. Clone https://github.com/covia-ai/tau.git into ./tau. If <covia.version> in
tau/pom.xml ends in -SNAPSHOT, clone https://github.com/covia-ai/covia.git into ../covia
beside it (branch develop) and run, in ../covia:
.github/scripts/install-convex.sh
mvn -pl venue,workbench,covia-discord,covia-telegram,covia-claude-code,covia-speech -am install -DskipTests
Then in tau run mvn package and confirm target/tau.jar exists. Run mvn test and report
failures. Do not run the jar against ~/.tau and do not change anything in ~/.tau; tell me
when it is ready and I will start it with: java -jar target/tau.jar
```
:::
