---
name: vue-workflow
description: 'Guide a developer through implementing, debugging, and validating Vue 3 feature changes in this repository.'
argument-hint: What Vue component, page, or feature do you want to work on?
disable-model-invocation: true
---

This skill helps you work through a Vue 3 change in the current repository, from scope definition to validation. Use it when you want a structured workflow for component updates, bug fixes, or feature additions.

## Workflow

1. Identify the target
   - Clarify the exact component, view, page, store, router, or API involved.
   - If this is a bug, describe the observed behavior and expected behavior.

2. Inspect the current code
   - Open the relevant file(s) under `src/view`, `src/stores`, `src/router`, or `src/apis`.
   - Note existing props, emits, state, and API interactions.

3. Choose the implementation approach
   - For UI issues, update the template and bindings first.
   - For data/state issues, inspect stores, lifecycle hooks, and API calls.
   - For component events, prefer non-`on-` event names and use `emit('save')` / `@save`.

4. Make the change
   - Update template, script, and/or styles as needed.
   - Keep logic simple and reactive: use `ref`, `reactive`, `computed`, `watch`, and `toRefs` correctly.
   - For arrays or nested objects, ensure changes happen on reactive proxies.

5. Verify behavior
   - Run the app locally with `npm run dev`.
   - Reproduce the scenario in the browser and check console/network logs.
   - Confirm the UI updates, data flows, and user interactions behave as expected.

6. Final quality checks
   - Confirm there are no syntax or lint issues in the changed files.
   - Validate that event names are consistent and not using `on-` prefixes.
   - If applicable, ensure new data is correctly persisted in stores or API state.

## Completion criteria

- The target component or feature behaves as expected.
- No JavaScript or Vue template errors are present in the browser console.
- Changes are isolated to the relevant files and do not introduce regressions.
- The user can clearly describe what changed and why.

## Example prompts

- "Help me update the category view so clicking a category loads the right products."
- "I want to debug the home page component; it renders but the data list never updates."
- "Guide me through adding a new store state and using it in `HomeProduct.vue`."
