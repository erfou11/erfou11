![erfou11’s crow carrying an orange floppy disk to a lakeside computer](./assets/memory-crow.jpg)

![Hi, I’m erfou11. I build AI agents in Python and work on retrieval.](./assets/typing-en.svg)

I build **AI agents and backend services** in Python. I also use PyTorch to study spatial gene expression. &nbsp; [Chinese version](./README.zh-CN.md)

**Looking for an internship** · Contact me at [erfou11.revise769@slmails.com](mailto:erfou11.revise769@slmails.com)

**[Blog](https://blog.myopensi.top/)** (in Chinese) · [12 requests, one LLM call](https://blog.myopensi.top/du-yong-shang-redis-liao-zen-yao-huan-diao-liao-12-ci-mo-xing) · [BM25 and reranking](https://blog.myopensi.top/bm25-gai-wan-liao-shou-wei-ming-zhong-huan-shi-46-47) · [A ¥190 refund](https://blog.myopensi.top/bi-190-yuan-de-tui-kuan-de-cong-na-shuang-wa-zi-suan-qi)

### <img src="./assets/terminal.svg" width="24" height="24" alt=""> Tech stack

<p>
  <img src="./assets/stack-ai.svg" width="390" alt="Python, C++, FastAPI, PyTorch, Qdrant">
  <img src="./assets/stack-tools.svg" width="390" alt="MySQL, Redis, Docker, Git, pytest">
</p>

### <img src="./assets/chart.svg" width="24" height="24" alt=""> GitHub stats

<p>
  <img src="./assets/activity-en.svg" width="390" alt="GitHub activity over the past year and public repository count">
  <img src="./assets/languages-en.svg" width="390" alt="">
</p>

<img src="./assets/snake.svg" width="784" alt="An orange snake following my GitHub contribution calendar">

### <img src="./assets/disk.svg" width="24" height="24" alt=""> Selected projects

**[Customer support agent](https://github.com/erfou11/after_sales_agent)** &nbsp; `RAG` `BM25` `Tool Calling`<br>
The agent uses conversation history to find and cite the relevant return policy. If it can’t find a clear answer, it suggests contacting a support specialist.

<details>
<summary>Test case · “I’ve already redeemed the game code. Can I still return it?”</summary>

The customer mentions a VR headset in an earlier message but never names it in the follow-up. [This test](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L33-L43) checks whether the agent identifies the headset and cites the right rule.

[Retrieval](https://github.com/erfou11/after_sales_agent/blob/main/app/rag/service.py) · [Failure cases](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L7-L30) · [Tool calls](https://github.com/erfou11/after_sales_agent/blob/main/app/llm/tool_loop.py)

</details>

**[GeneSPT](https://github.com/erfou11/GeneSPT)** &nbsp; `PyTorch` `Docker`<br>
GeneSPT predicts spatial expression patterns for unmeasured genes. I evaluate it on genes held out from training.

**[Multicore NPU scheduling](https://github.com/erfou11/huaweicup-2026-npu-scheduling)** &nbsp; `Python` `HEFT`<br>
I compared scheduling strategies across 100 computation graphs to see when the benefits of parallelism outweigh the cost of moving data.
