# PromptLab

Turns a vague request into a clear, structured prompt that you can copy into any AI tool.

**[Try it live](https://elpiro.design/lab/promptlab/)**

![PromptLab: building blocks on the left and the finished prompt on the right](docs/screenshot.png)

## The problem

Vague requests get vague answers. Many people know their prompt could be better, but not what is missing.

## Who it is for

People who use AI tools at work and don't want to study prompt engineering first.

## How it works

1. Pick one of 49 starting points, from project status reports to user interviews, or start from scratch.
2. Fill in the building blocks: role, objective, context, constraints and output format.
3. Compare your prompt with the vague version, improve it with one-click suggestions, then copy or share it.

## Key decisions

| Decision | Why | Trade-off |
| --- | --- | --- |
| Rules instead of an AI model | It runs free, sends no data anywhere and teaches the structure | It checks structure, not quality |
| Three required blocks, the rest optional | Beginners can finish quickly | Some prompts stay basic |
| A vague version beside the structured one | The difference explains the method | The vague examples are written by hand |
| Share links keep the prompt in the part of the link after `#` | Browsers don't send that part to a server | Anyone with the link can read the prompt |

## Limits

- It can't test or score the answers an AI tool gives.
- A clearer structure often helps, but nothing guarantees a better answer.
- Templates are generic, with fictional content.
- I have no user data to report.

## What I would test next

Whether people write a more complete prompt on their own after using it a few times.

## Built with

Plain HTML, CSS and JavaScript, no framework and no dependencies. I built it with AI assistance (Claude Code): I set the problem, scope and limits, and reviewed the result.

## Run it

Open `index.html` in a browser. To run the content checks you need Node.js 20 or newer:

```sh
npm test
```

The checks confirm that every template fills the required blocks and only uses options that exist in the interface.

## Copyright

© 2026 Ellie Piroozi. All rights reserved. The code is here to read and review; please [ask me](https://elpiro.design/contact/) before reusing it. Fonts and icons keep their own licences, see [THIRD_PARTY.md](THIRD_PARTY.md).

---

Made by [Ellie Piroozi](https://elpiro.design). Looking for (AI) Product Manager, Product Owner, AI Enablement or Scrum Master roles. [LinkedIn](https://www.linkedin.com/in/elnaz-piroozi-elliep007)
