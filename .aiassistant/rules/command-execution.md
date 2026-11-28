---
apply: always
---

- Do not automatically execute post-edit commands, terminal scripts, test suites, or build tasks (such as pytest, build_project, or uv sync) after modifying code.
- If dependency synchronization or testing is required, only use the project's native tooling:
    - Dependencies: `uv sync`
    - Start server: `uv run start.py`
    - Run tests: `uv run pytest`
- Rely on manual user verification for small-scale changes instead of running automated validation loops.