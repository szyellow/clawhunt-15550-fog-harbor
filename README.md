# 雾港档案 · 潮汐时刻

一题两案的 Cocos 网页推理解谜游戏。查阅六份港口记录，用最少的事实判断行人的陈述能否成立。同一张卡出现在出口，能证明持卡人本人走过这里吗？

![西堤调查画面](evidence/verified/start.png)

## 从本机启动

已验证 Windows x64、Python 3.12.14、Node.js 24.24.0、Playwright 1.62.1、桌面 Chrome 159 和 Cocos2d-html5 3.12。请从仓库根目录执行。游戏只依赖 Python 标准库静态服务和桌面浏览器，无需 Cocos Creator、账号或联网素材。

```sh
python serve.py
```

打开 [正式游戏](http://127.0.0.1:4179/reference/) 或 [起始工程](http://127.0.0.1:4179/starter/)。仅监听 127.0.0.1。端口冲突时使用 `python serve.py --port 4180` 并相应改地址。不要双击 HTML，Cocos 需要从 HTTP 加载本地模块。用 Ctrl+C 结束。

按 A–F 选取，再按撤销。松开 Enter 核对，成功后再按 Enter 进入下一案或回到首案。R 重置当前案。所有操作也可用鼠标完成。时间轴上的实心点表示积水开始，空心点表示排干。只绘制已选证据。判断不完整时按提示查漏，多选时去掉无关记录。

## 从干净目录验收

```sh
npm ci
node tests/replay.cjs
```

安装测试依赖时需要 npm 包源或本地缓存。测试自动启动和关闭独立的本机随机端口服务，使用系统已安装的 Chrome。若系统未注册 Chrome 或 Python 不在 PATH，可在 PowerShell 设置 `$env:CHROME_PATH` 指向 chrome.exe、`$env:PYTHON` 指向 python.exe 的完整路径。无需手动启动游戏。测试会写入 artifacts/，不会覆盖随包证据。

预期末行包含 passed=true、subsets=128、permutations=384、controls=9、mutationExit=1、mouse=true、rotatedDeck=true 和空错误列表。任一预期不符则命令非零退出。独立逻辑检查可运行 `node tests/logic.cjs`。另运行 `node tests/logic.cjs --mutant` 将只在内存里改坏结束时刻的判断，**预期退出码 1**。它不会修改游戏。完整回放已自动执行这项负例并核查失败内容。

## 工程与材料

| 路径 | 用途 |
|---|---|
| [原始委托与字典](brief/README.md) | 开发题、追加需求、可判定条目与起始包划分 |
| [起始接口](starter/rules.js) | 能启动、读卡及试交，留待实现判定 |
| [成品规则](reference/rules.js) | 按选中事实推演，再逐条移除判断是否最小 |
| [案卷](shared/cases.js) 与 [场景](shared/scene.js) | 数据、程序绘图、Cocos 场景树和键鼠事件 |
| cocos/ | 本地引擎源码及授权文件，仅保留所用模块和启动依赖 |
| [试玩单与评分](PLAYTEST.md) 和 [验收表](acceptance.csv) | 逐步操作、100 分评分表和阻断条件，含答案 |
| [自动回放记录](evidence/verified/results.json) | 逐项预期值、实测值、关键场景截图和 [失败记录](evidence/verified/mutation.txt) |
| [设计和测试过程](evidence/NOTES.md) | 改版、AI 辅助记录、试玩观察和局限 |
| [来源与授权](SOURCES.md) | 原创使用授权、外部依赖与核验方法 |

`evidence/prototype/` 是投标阶段的历史材料，保留原脚本和当时截图，正式场景不加载其中的代码。要体验完整版请使用 /reference/。

