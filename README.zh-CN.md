![erfou11 的存档鸦叼着橙色软盘，停在湖边的复古电脑旁](./assets/memory-crow.jpg)

![嗨，我是 erfou11。我在写会查资料的 Agent，也在教它说「查不到」。](./assets/typing-zh.svg)

我用 Python 做 **AI Agent 和后端开发**，也用 PyTorch 研究空间基因表达预测。　[English](./README.md)

### <img src="./assets/terminal.svg" width="24" height="24" alt=""> 技术栈

<p>
  <img src="./assets/stack-ai.svg" width="390" alt="Python、C++、FastAPI、PyTorch、Qdrant">
  <img src="./assets/stack-tools.svg" width="390" alt="MySQL、Redis、Docker、Git、pytest">
</p>

### <img src="./assets/chart.svg" width="24" height="24" alt=""> GitHub 统计

<p>
  <img src="./assets/activity-zh.svg" width="390" alt="公开仓库、近一年贡献次数和活跃天数">
  <img src="./assets/languages-zh.svg" width="390" alt="">
</p>

<img src="./assets/snake.svg" width="784" alt="橙色贪吃蛇沿着我的 GitHub 贡献日历吃掉亮格">

### <img src="./assets/disk.svg" width="24" height="24" alt=""> 精选项目

**[售后 Agent](https://github.com/erfou11/after_sales_agent)**　`RAG` `BM25` `Tool Calling`<br>
根据对话查找售后条款并引用规则编号，依据不足时建议转人工。

<details>
<summary>看测试 · 领了赠送的游戏，还能退吗？</summary>

用户只在上一轮提过 VR 头显。[这条测试](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L33-L43)检查 Agent 能否补全商品名、找到对应条款，并在回答中引用它。

[检索与回答](https://github.com/erfou11/after_sales_agent/blob/main/app/rag/service.py) · [超时与拒答测试](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L7-L30) · [工具调用](https://github.com/erfou11/after_sales_agent/blob/main/app/llm/tool_loop.py)

</details>

**[GeneSPT](https://github.com/erfou11/GeneSPT)**　`PyTorch` `Docker`<br>
预测未测基因在组织中的表达分布，用训练时没见过的基因检验预测效果。

**[NPU 多核调度](https://github.com/erfou11/huaweicup-2026-npu-scheduling)**　`Python` `HEFT`<br>
用 100 张计算图比较多核调度方案，衡量拆分任务节省的时间和额外的数据搬运成本。

### <img src="./assets/pull-request.svg" width="24" height="24" alt=""> 开源贡献

**[阿里 OpenGuardrail](https://github.com/alibaba/open-guardrail)**　[#109 · 已合并](https://github.com/alibaba/open-guardrail/pull/109)<br>
[用 SQLite 复现](https://github.com/alibaba/open-guardrail/pull/109#issuecomment-7901356499)时，下单接口返回了 `201`，订单表里却一条记录都没有。我写了一条 Python 代码评审规则，检查写入失败后仍然返回成功的情况。

**[marm-memory](https://github.com/Lyellr88/marm-memory)**　[5 个 PR 已合并](https://github.com/Lyellr88/marm-memory/pulls?q=is%3Apr+is%3Amerged+author%3Aerfou11)<br>
为日志、索引任务、推理摘要和笔记等 FastAPI 接口补上 Pydantic 响应模型。我给 6 种笔记操作写了 [53 个测试](https://github.com/Lyellr88/marm-memory/pull/312)。比如，原来省略的字段如果改成返回 `null`，测试就会失败。

**[Datawhale How-Agentic](https://github.com/datawhalechina/how-agentic)**　[#17 · 待评审](https://github.com/datawhalechina/how-agentic/pull/17)<br>
第 4 章的实验里，搜“九溪村”能找到一段原文，展开时却恰好截掉了村名。我改成分次读取长片段，拼好后再高亮整个命中范围。
