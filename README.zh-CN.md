## erfou11

南京邮电大学计算机技术硕士在读。平时用 Python 写后端，最近在做 Agent 的检索和工具调用。

正在找实习 · [联系我](mailto:erfou11.revise769@slmails.com) · [博客](https://blog.myopensi.top/) · [English](./README.md)

### 开源贡献

- [蚂蚁 AI Vision](https://github.com/antgroup/ai-vision) · [定价概览](https://github.com/antgroup/ai-vision/pull/654)里，检查 64 个模型的嵌套调用时，全量扫描从 65 次减到 1 次。还修复了 Codex 回放里的[提问重复显示](https://github.com/antgroup/ai-vision/pull/488)和[工具失败漏计](https://github.com/antgroup/ai-vision/pull/494)。
- [腾讯 WeKnora](https://github.com/Tencent/WeKnora) · 给 `read_document` 的文本结果补上了 [`next_offset`](https://github.com/Tencent/WeKnora/pull/7308)，只读文本的 MCP 客户端也能翻页了。
- [腾讯 Cherry Markdown](https://github.com/Tencent/cherry-markdown) · 在 Chrome 里开启 `keepCursor`，给 1,600 行笔记[批量加待办标记](https://github.com/Tencent/cherry-markdown/pull/2103)的耗时中位数从 438 ms 降到 69 ms。
- [阿里 MNN](https://github.com/alibaba/MNN) · 修正了 CPU 版 `GridSample` 在[反射填充模式](https://github.com/alibaba/MNN/pull/5425)下的采样坐标。
- [阿里 OpenGuardrail](https://github.com/alibaba/open-guardrail) · 写了一条 [Python 评审规则](https://github.com/alibaba/open-guardrail/pull/109)，检查写库失败后仍返回成功的代码。
- [marm-memory](https://github.com/Lyellr88/marm-memory) · 给 FastAPI 接口补了[响应模型](https://github.com/Lyellr88/marm-memory/pulls?q=is%3Apr+is%3Amerged+author%3Aerfou11)，为笔记接口加了 [53 项测试](https://github.com/Lyellr88/marm-memory/pull/312)。

[查看全部已合并的 PR](https://github.com/search?q=author%3Aerfou11+is%3Apr+is%3Amerged+-user%3Aerfou11&type=pullrequests)

### 个人项目

- [售后 Agent](https://github.com/erfou11/after_sales_agent) · 根据前几轮对话补全商品信息，查找并引用对应的退货条款。
- [GeneSPT](https://github.com/erfou11/GeneSPT) · 预测未测基因在组织中的表达分布。
- [NPU 多核调度](https://github.com/erfou11/huaweicup-2026-npu-scheduling) · 用 100 张计算图比较多核调度方案。

<details>
<summary>博客文章</summary>

- [12 个请求，只调一次模型](https://blog.myopensi.top/du-yong-shang-redis-liao-zen-yao-huan-diao-liao-12-ci-mo-xing)
- [改完 BM25 还是 46/47](https://blog.myopensi.top/bm25-gai-wan-liao-shou-wei-ming-zhong-huan-shi-46-47)
- [190 元的退款怎么算](https://blog.myopensi.top/bi-190-yuan-de-tui-kuan-de-cong-na-shuang-wa-zi-suan-qi)

</details>
