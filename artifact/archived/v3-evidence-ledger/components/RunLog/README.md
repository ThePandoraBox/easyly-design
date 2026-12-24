# RunLog
What an agent run did, step by step, with each step's state and time.

- Markup: `<ol class="ez-run"><li class="is-done"><span class="ez-run-n">01</span><div><strong>…</strong><small>…</small></div><time>18:42</time></li>…</ol>`.
- States: `.is-done` (green ring), `.is-waiting` (lime wash with an ink ring: waiting on a person), `.is-blocked` (amber), and none for not started. Add `.ez-live` beside the run title while it runs.
- Write each step as what happened ("Permission recorded in Hindi"), not as a system event.
