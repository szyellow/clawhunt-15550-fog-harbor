# 来源及许可

## 本题原创部分

《雾港档案·潮汐时刻》的虚构人物、案卷、需求、关卡逻辑、场景绘制、静态服务器、验收程序、试验记录与游戏画面由本项目使用 AI 辅助原创制作。原创部分按下列 MIT 条款提供。允许客户为 AI 训练、评测、内部分析、改写、加工、再出题及分发使用这些原创内容。适用第三方组件仍遵循其各自许可证。无真实通行记录、其他客户材料或外部购买素材。

Copyright (c) 2026 Fog Harbor contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## 随包引擎

- [Cocos2d-html5 v3.12 上游固定版本](https://github.com/cocos2d/cocos2d-html5/tree/4e9596e72a389b8f0502fffbd4cd75d397bdeb2c)。按 moduleConfig.json 的 cocos2d 依赖树选取本地源码、启动文件及许可，逐文件比对原压缩包。保留 [引擎 MIT 授权](cocos/licenses/LICENSE_cocos2d-html5.txt)、[Cocos2d-x 授权](cocos/licenses/LICENSE_cocos2d-x.txt)、[作者名单](cocos/AUTHORS.txt) 与源文件头。
- 引擎内部数学模块 Kazmath 适用各文件头的 BSD 条款。压缩模块的 [zlib.js](cocos/licenses/LICENSE_zlib.js.txt) 使用 MIT。Jacob Codec 的 base64、gzip、ZipUtils 按文件头的双许可选择 MIT，保留 Stefan Rusterholz 的版权与上列 MIT 条款。引擎目录之外没有重打包其他游戏源码。

## 本机工具与素材

- 测试用 [Playwright 与 playwright-core 1.62.1](https://github.com/microsoft/playwright) 通过 package-lock.json 锁定，Apache-2.0，许可及 NOTICE 副本见 licenses/。可选依赖 fsevents 用于 macOS，本次 Windows 测试没有安装。node_modules 不入库。
- [Python](https://www.python.org/psf/license/) 3.12、[Node.js](https://github.com/nodejs/node/blob/main/LICENSE) 24 和 [Google Chrome](https://www.google.com/chrome/terms/) 是用户本机工具，不随包分发。字体由系统提供，未附字体文件。程序绘图不下载图片、音频或其他外链资产。
- 投标原型 game.js 的 SHA-256 为 `ce71d17c3c4d6983c177340b5cf00848250e4759d441817063f4074b07701e7d`。可用 `Get-FileHash evidence/prototype/game.js` 复核。全包文件校验见 SHA256SUMS。

