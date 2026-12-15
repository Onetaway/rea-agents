# REA: Reverse Engineer Anything (AGH Plugin)

AGH community plugin package for **REA (`rea-agents@7.0.0`)** — reverse engineer native binaries, JavaScript/Electron applications, .NET assemblies, Android APKs, firmware images, network captures, and runtime sessions through REA's MCP server and bundled workflow skill.

## Included in this package

- **`index.mjs`**: Registers the bundled `reverse-engineer-anything` skill into AGH via `ctx.skills.register`.
- **`skills/reverse-engineer-anything/`**: The pinned `SKILL.md` (`rea-agents@7.0.0`) and all 8 workflow reference guides (`references/*.md`).
- **`mcp.json`**: Stdio MCP server configuration launching `npx -y rea-agents@7.0.0 mcp`.
- **`SETUP.md`**: Chinese setup instructions for connecting the REA MCP server (stdio or local HTTP) and configuring optional native analysis engines in AGH.
- **`assets/rea-plugin.png`**: Official REA plugin icon.
- **`DISCLAIMER.md`** & **`LICENSE`**: Upstream responsible-use disclaimer and MIT license.

## Upstream links

- Documentation & getting started: <https://rea.tools/get-started/>
- Source repository: <https://github.com/morluto/rea>
- npm package: <https://www.npmjs.com/package/rea-agents>

## License

MIT — see [`LICENSE`](./LICENSE).
