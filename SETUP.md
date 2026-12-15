# REA (Reverse Engineer Anything) MCP 接入配置指南

本插件为 AGH 提供 **REA（`rea-agents@7.0.0`）** 的 `reverse-engineer-anything` 技能及其全部 8 份参考文档，并附带 `mcp.json` 作为 REA 本地 MCP 服务器接入模板。

## 1. 关于 MCP URL 与 API Key

- **无需注册账号或远程 API Key**：REA 是本地运行的开源逆向分析 CLI 与 MCP 服务器，所有静态分析、反编译桥接与证据生成均在本机执行，不需要云端服务 API Key。
- **运行前提**：本机需安装受支持的 Node.js（`^22.23.4 || ^24.22.1 || >=26.12.1`）。官方文档与安装说明见：
  - 入门指南：<https://rea.tools/get-started/>
  - GitHub 仓库：<https://github.com/morluto/rea>
  - npm 包页：<https://www.npmjs.com/package/rea-agents>

## 2. 配置方式一：通过 stdio 接入本地 REA MCP（推荐）

插件根目录中的 [`mcp.json`](./mcp.json) 默认提供与官方一致的 stdio 启动配置：

```json
{
  "mcpServers": {
    "rea": {
      "command": "npx",
      "args": [
        "-y",
        "rea-agents@7.0.0",
        "mcp"
      ]
    }
  }
}
```

### 在 AGH 中注册

可直接使用 `agh mcp add` 将该 stdio 服务注册到当前 AGH Profile：

```bash
agh mcp add rea --name "REA" --stdio npx --arg -y --arg rea-agents@7.0.0 --arg mcp --yes
```

如果你已经全局安装或从源码构建了 `rea-agents`，也可以直接将 `mcp.json` 中的 `command` 与 `args` 修改为本机 Node 与入口脚本的绝对路径（避免桌面应用 PATH 差异）：

```json
{
  "mcpServers": {
    "rea": {
      "command": "/absolute/path/to/node",
      "args": [
        "/absolute/path/to/rea-agents/scripts/rea.mjs",
        "mcp"
      ]
    }
  }
}
```

## 3. 配置方式二：通过本地 Streamable HTTP MCP URL 接入

如果希望先独立启动 REA 的本地 HTTP MCP 服务，可在本机终端运行：

```bash
npx -y rea-agents@7.0.0 mcp --http --host 127.0.0.1 --port 8765
```

服务启动后会监听本地回环地址（默认 host 为 `127.0.0.1`，可通过 `--host` / `--port` 或环境变量 `MCP_HOST` / `MCP_PORT` 指定）。随后在 AGH 中填写该本地 MCP URL：

```bash
agh mcp add rea --name "REA" --http http://127.0.0.1:8765/mcp --yes
```

如需将远程或自定义端口的 MCP URL 写入 `mcp.json`，请直接编辑本插件目录（或 AGH MCP 配置）中 `mcpServers.rea` 对应的 `url` 字段。

## 4. 可选分析引擎与环境变量配置

JavaScript/Electron、ASAR、归档包、.NET 托管程序集与多种文件格式分析可开箱即用；原生二进制深度反编译可按需在本机配置以下外部引擎环境变量（在 `mcpServers.rea.env` 中填写，请勿写入任何真实密钥）：

| 环境变量 | 说明 |
| --- | --- |
| `GHIDRA_INSTALL_DIR` | 本机 Ghidra 安装目录 |
| `HOPPER_LAUNCHER_PATH` | 本机 Hopper 启动器路径 |
| `REA_KUNA_COMMAND` | 本机 Kuna 可执行命令路径 |
| `REA_JADX_MCP_JAR` | 本机 JADX MCP Bridge JAR 路径 |
| `REA_WABT_BIN_DIRECTORY` | WebAssembly 分析所需的 WABT 工具目录 |
| `REA_MCP_TOOL_FAMILIES` | 按逗号分隔限制暴露的工具族，减少上下文占用 |
| `REA_MCP_OUTPUT_SCHEMA_PROFILE` | 输出 Schema 模式（`off` 或 `compact`） |
| `REA_MCP_TOOL_CATALOG_PROFILE` | 工具目录模式（`full` 或 `hot-cold`） |

> **超时提示**：原生反编译（如 Ghidra 冷启动默认 330 秒）耗时较长，建议将客户端单次工具调用超时设置为至少 **450 秒**（450000 ms）。

## 5. 合规与责任声明

使用本插件进行二进制、应用、固件或网络包分析前，请阅读 [`DISCLAIMER.md`](./DISCLAIMER.md) 与 [`LICENSE`](./LICENSE)。仅对您拥有或获得明确授权的目标开展分析；商业反编译工具（如 IDA Pro、Hopper、JEB）需自行合法获取授权。
