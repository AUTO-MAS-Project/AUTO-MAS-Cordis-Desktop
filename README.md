# AUTO-MAS Cordis Desktop

AUTO-MASC 桌面宿主负责窗口、文件对话框、托盘、系统通知和登录启动。它随包提供锁定版本的 AUTO-MAS Runtime 和桌面插件，WebUI 与业务插件由 Runtime 加载。

## 启动与打包

使用 Node.js 24 或更新版本。在 Runtime 和桌面插件发布到 npm 后运行以下命令。

```sh
npm ci
npm start
```

也可使用发行页提供的 `runtime-npm-*.zip` 或 Runtime 项目构建出的本地 npm 归档。将归档及其 `index.json` 放在同一个目录，再执行以下命令。脚本按锁文件校验归档，并用同一份锁文件安装依赖。

```sh
npm run install:local -- "<npm 归档目录>"
npm start
```

Windows 上运行 `npm run package:dir` 生成 `release/win-unpacked`，或运行 `npm run package:desktop` 生成 NSIS 安装包和便携版。两个产物都包含 Runtime 和桌面插件。

GitHub Actions 的「桌面发行」使用同一锁文件构建 Windows x64 安装包和便携版。发布时选择与 `package.json` 版本一致的标签。若使用已公开的 Runtime 归档，可提供归档所在的 Release 标签。

如需连接已经运行的 WebUI，可设置 `MAS_DESKTOP_URL` 为该服务的回环 HTTP 地址，例如 `http://127.0.0.1:5141`。若对应服务要求令牌，还需设置 `MAS_TOKEN`。附着模式退出时，已存在的 Web 服务继续运行。
