# Repository Guidance

## Agent skills

### Issue tracker

Issues and PRDs live in GitHub Issues for `XiaoSiKe/zero-one-api`. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the five canonical triage labels without aliases. See `docs/agents/triage-labels.md`.

### Domain docs

This is a single-context repository. Read the root `CONTEXT.md` and relevant records in `docs/adr/` before changing product behaviour. See `docs/agents/domain.md`.

### Console updates

上游升级时优先适配新版界面与交互，保留零一品牌、导航结构和已有定制能力。先合入稳定版，再在独立的 UI 提交中更新现有组件和交付入口。旧截图用于发现差异，按实际体验判断哪些变化应当保留。沿用现有视觉审核流程，为已发布资源使用新版本路径，保留历史标签和回退资源。

### Verification

Use `make test-affected` for ordinary changes. The canonical path policy and fallback rules are defined by `docs/adr/0013-affected-verification-policy.md`; `make test` remains the explicit complete-suite entry point.
