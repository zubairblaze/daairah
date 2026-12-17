# Field

Fields are underline-only on the red chapter, so the form reads like a conversation.

- The label always sits above the field. **No placeholders on red**: translucent white fails contrast (4.1:1 at 85%), and labels already do the job.
- Focus thickens the underline to 3px.
- An error dashes the underline and adds a plain sentence below that says how to fix it, linked by `aria-describedby`.
- Inputs use 16px text, so iOS does not zoom.
