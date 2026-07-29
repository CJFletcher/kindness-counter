# Bags of Blessings Counter ✨

A big, fun progress tracker for a youth service project: **1,200 origami hearts, 1,200
friendship bracelets, and 1,200 notes of affirmation**.

**Use it here:** https://blessings.fletchers.studio/
(backup link: https://cjfletcher.github.io/kindness-counter/ — same page, same live counts)

It asks for the team password the first time on each laptop — ask your leader for it.
The password is checked by the server, so counts can only be changed by the team.

## How it works

- Tap a big **+1** button, or press **1** (hearts), **2** (bracelets), **3** (notes) on
  the keyboard.
- **Hardware buttons:** most USB "big red button" style devices act as a keyboard and
  send a keystroke. Program each button to send `1`, `2` or `3` and they'll just work.
- One **charm** lights up on the string for every 100 made. Every 100 also fires
  confetti. Hitting 1,200 throws a full confetti party; all three at 1,200 fills the
  screen.
- **＋ add a bunch** opens a little window where you type how many just came in (e.g. a
  bag of 45 bracelets gets dropped off).
- **undo** reverses the last thing *this laptop* did to that column — if someone just
  added 500 by mistake, one click takes the 500 back out.
- **Counts are shared live across every laptop.** All open copies of the page talk to
  one shared counter (a small Cloudflare Worker, `sync/`) and refresh every few
  seconds — every laptop sees every tap, and milestone confetti fires everywhere at
  once. If the wifi drops, taps are saved on that laptop and catch up automatically
  when it reconnects. (Heads up: there's no login, so anyone with the link can tap.)
- The little **↺** in the bottom-right corner starts everything over from zero — it
  asks "are you sure" first, and it resets every laptop, not just yours.

## Preview mode

Open [`#demo`](https://cjfletcher.github.io/kindness-counter/#demo) to see what a
mid-project day looks like with fake numbers — nothing gets saved in demo mode.
