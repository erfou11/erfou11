![erfou11’s crow carrying an orange floppy disk to a lakeside computer](./assets/memory-crow.jpg)

![Hi, I’m erfou11. I build AI agents in Python and work on retrieval.](./assets/typing-en.svg)

I build **AI agents and backend services** in Python. I also use PyTorch to study spatial gene expression.　[中文](./README.md)

Lately I’ve been working on retrieval across turns. When someone asks “Can I still return it?”, the agent needs to remember what “it” means and find the right policy.

### <img src="./assets/terminal.svg" width="24" height="24" alt=""> Tech stack

<p>
  <img src="./assets/stack-ai.svg" width="390" alt="Python, C++, FastAPI, PyTorch, Qdrant">
  <img src="./assets/stack-tools.svg" width="390" alt="MySQL, Redis, Docker, Git, pytest">
</p>

### <img src="./assets/chart.svg" width="24" height="24" alt=""> GitHub stats

<p>
  <img src="./assets/activity-en.svg" width="390" alt="GitHub activity over the past year and public repository count">
  <img src="./assets/languages-en.svg" width="390" alt="Languages in public repositories by byte count, excluding forks">
</p>

<img src="./assets/snake.svg" width="784" alt="An orange snake following my GitHub contribution calendar">

### <img src="./assets/disk.svg" width="24" height="24" alt=""> Selected projects

**[After-sales agent](https://github.com/erfou11/after_sales_agent)**　`RAG` `BM25` `Tool Calling`  
The agent uses conversation history to find and cite return policies. It suggests contacting a human when the evidence is weak.

<details>
<summary>Test case · “I redeemed the game. Can I still return it?”</summary>

The customer mentions the VR headset only in an earlier message. [This test](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L33-L43) checks that the agent recovers the product name, finds the relevant rule and cites it.

[Retrieval](https://github.com/erfou11/after_sales_agent/blob/main/app/rag/service.py) · [Failure cases](https://github.com/erfou11/after_sales_agent/blob/main/tests/test_rag_v3.py#L7-L30) · [Tool calls](https://github.com/erfou11/after_sales_agent/blob/main/app/llm/tool_loop.py)

</details>

**[GeneSPT](https://github.com/erfou11/GeneSPT)**　`PyTorch` `Docker`  
I predict how gene expression varies across tissue and test the model on genes held out from training.

**[Multicore NPU scheduling](https://github.com/erfou11/huaweicup-2026-npu-scheduling)**　`Python` `HEFT`  
I compared schedules across 100 computation graphs to see when the time saved by splitting tasks outweighs the cost of moving data.
