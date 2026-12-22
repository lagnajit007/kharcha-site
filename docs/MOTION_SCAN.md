# Transitions Agent 0.12.0

Score 35 to 35/100 across 148 scanned files. The scanner includes vendored Stageshow source. The hosted Polish service returned a backend error on the original request, a retry and a scoped retry. No hosted changes or quota charges were reported.

## Components

- src\stageshow\controls\Badge.css:50 [Notification badge](https://transitions.dev/transitions/notification-badge) mismatch · / ms · mounts with no enter motion (CSS transitions do not run on mount)
- src\stageshow\controls\Tabs.css:23 [Tabs sliding](https://transitions.dev/transitions/tabs-sliding) available · 350/ ms ·
- src\stageshow\motion\Collapse.css:13 [Accordion expand](https://transitions.dev/transitions/accordion) off · 500/420 ms ·  open 500ms easing cubic-bezier(0.45, 0, 0.2, 1)
- src\stageshow\motion\Collapse.css:79 [Accordion expand](https://transitions.dev/transitions/accordion) available · /300 ms ·
- src\stageshow\motion\Popover.css:4 [Dropdown menu](https://transitions.dev/transitions/menu-dropdown) off · 180/300 ms ·  close 300ms easing ease
- src\stageshow\parts\Toast.css:4 [Toast](https://transitions.dev/transitions/toast-open-close) mismatch · 350/350 ms · animates margin (layout) close 350ms easing ease
- src\stageshow\parts\Tooltip.css:4 [Tooltip](https://transitions.dev/transitions/tooltip-open-close) off · 150/100 ms ·  close 100ms delay 0ms

## hover-without-transition (3)

- src\app\globals.css:323 ".primary:hover" changes background with no transition. The change snaps instead of easing.
- src\app\globals.css:326 ".secondary:hover" changes background with no transition. The change snaps instead of easing.
- src\app\globals.css:326 ".on-dark:hover" changes background with no transition. The change snaps instead of easing.

## recipe-mismatch (2)

- src\stageshow\controls\Badge.css:50 Notification badge mounts with no enter motion (CSS transitions do not run on mount). The transitions.dev Notification badge recipe: 500ms in, 180ms out.
- src\stageshow\parts\Toast.css:4 Toast animates margin (layout). The transitions.dev Toast open / close recipe: 350ms in, 250ms out, scale from 0.97, smooth ease-out.

## recipe-available (2)

- src\stageshow\controls\Tabs.css:23 Hand-rolled tabs sliding. The transitions.dev Tabs sliding recipe: 250ms in, smooth ease-out.
- src\stageshow\motion\Collapse.css:79 Hand-rolled accordion expand. The transitions.dev Accordion expand recipe: 250ms in, smooth ease-out, grid-rows height.

## off-scale (8)

- src\stageshow\motion\Collapse.css:102 accordion expand open: 500ms -> 250ms (var(--duration-fast)). Opening this slow makes the UI feel laggy
- src\stageshow\motion\Collapse.css:102 accordion expand easing: cubic-bezier(0.45, 0, 0.2, 1) -> var(--ease-smooth-out) (cubic-bezier(0.22, 1, 0.36, 1)). Ease-in starts slow, so the surface feels late
- src\stageshow\motion\Popover.css:18 dropdown menu close: 300ms -> 150ms (var(--duration-quick)). Closes should get out of the way, quicker than opens
- src\stageshow\motion\Popover.css:41 dropdown menu easing: ease -> var(--ease-smooth-out) (cubic-bezier(0.22, 1, 0.36, 1))
- src\stageshow\parts\Toast.css:21 toast close: 350ms -> 250ms (var(--duration-fast)). Closes as slowly as it opens; the recipe closes in 250ms after a 350ms open
- src\stageshow\parts\Toast.css:21 toast easing: ease -> var(--ease-smooth-out) (cubic-bezier(0.22, 1, 0.36, 1))
- src\stageshow\parts\Tooltip.css:20 tooltip close: 100ms -> 50ms. Closes should get out of the way, quicker than opens
- src\stageshow\parts\Tooltip.css:30 tooltip delay: 0ms -> 80ms (var(--duration-micro)). A short intent delay stops a passing cursor from triggering it

## hardcoded-duration (155)

- src\app\globals.css:36 Literal duration in "transition:
    background-color 0.2s,
    color 0.2s,
    s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\globals.css:173 Literal duration in "transition: border-color 0.2s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\globals.css:205 Literal duration in "transition: min-height 0.24s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\globals.css:255 Literal duration in "transition: scale 0.24s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:3 Literal duration in "animation: enter 0.5s both ease-out". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:18 Literal duration in "animation: rise 0.5s 0.4s ease-out both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:21 Literal duration in "animation: pop 0.5s 0.65s cubic-bezier(0.18, 0.88, 0.28, 1.3". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:24 Literal duration in "animation: drift 6s ease-in-out infinite alternate". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:27 Literal duration in "animation-duration: 5s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:30 Literal duration in "animation-duration: 7s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:33 Literal duration in "animation-duration: 8s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:36 Literal duration in "animation-duration: 5.6s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:65 Literal duration in "animation: run 60s linear infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:71 Literal duration in "animation: expand 0.24s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\motion.css:74 Literal duration in "animation: expand 0.24s ease reverse". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\app\sections.css:494 Literal duration in "transition: rotate 0.24s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:95 Literal duration in "transition: translate 0.48s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:135 Literal duration in "transition:
    translate 0.5s ease,
    opacity 0.4s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:159 Literal duration in "transition: background 0.24s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:175 Literal duration in "transition: 0.36s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:191 Literal duration in "animation: ripple 0.5s forwards". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:204 Literal duration in "transition:
    height 0.4s,
    opacity 0.35s,
    translat". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:224 Literal duration in "transition: opacity 0.25s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:238 Literal duration in "transition:
    opacity 0.4s,
    translate 0.4s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:255 Literal duration in "animation: read 2s ease both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:259 Literal duration in "animation: appear 0.6s 0.6s ease both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:262 Literal duration in "animation: appear 0.5s 0.7s both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:265 Literal duration in "animation: choose 0.5s 0.3s both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:337 Literal duration in "transition:
    width 0.5s,
    background 0.24s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:355 Literal duration in "transition: opacity 0.3s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:380 Literal duration in "transition: 0.42s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\demos\scenes.css:414 Literal duration in "transition:
      opacity 0.6s,
      translate 0.6s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:14 Literal duration in "transition: opacity 0.25s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:19 Literal duration in "transition: opacity 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:28 Literal duration in "transition: d 0.8s cubic-bezier(0.45, 0, 0.2, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:32 Literal duration in "transition: d 0.8s cubic-bezier(0.45, 0, 0.2, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:43 Literal duration in "transition: opacity 0.2s ease, transform 0.2s ease, cx 0.8s ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\chart.css:53 Literal duration in "transition: y 0.7s cubic-bezier(0.25, 0.8, 0.25, 1), height ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\code.css:33 Literal duration in "transition: opacity 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Badge.css:24 Literal duration in "transition: background-color 0.35s ease, color 0.35s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Button.css:34 Literal duration in "transition:
      transform 180ms cubic-bezier(0.2, 0.8, 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Button.css:96 Literal duration in "transition:
      width 220ms cubic-bezier(0.22, 1, 0.36, 1". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Draft.css:29 Literal duration in "transition: padding 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Draft.css:62 Literal duration in "transition: opacity 0.12s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Draft.css:84 Literal duration in "animation: ss-draft-caret 1.06s steps(1) 0.5s infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:31 Literal duration in "transition: box-shadow 0.2s ease, padding 0.35s cubic-bezier". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:67 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:112 Literal duration in "transition:
      padding 0.35s cubic-bezier(0.45, 0, 0.1, ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:124 Literal duration in "transition: opacity 0.25s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:145 Literal duration in "transition: background-color 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:151 Literal duration in "transition:
      margin 0.35s cubic-bezier(0.45, 0, 0.1, 1". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:170 Literal duration in "transition: margin 0.35s cubic-bezier(0.45, 0, 0.1, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:176 Literal duration in "animation: ss-caret 1.06s steps(1) 0.5s infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Field.css:195 Literal duration in "animation: ss-draw 0.35s cubic-bezier(0.65, 0, 0.35, 1) both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Segmented.css:22 Literal duration in "transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Segmented.css:34 Literal duration in "transition: color 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Slot.css:7 Literal duration in "transition: height 0.45s cubic-bezier(0.45, 0, 0.2, 1), marg". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Slot.css:32 Literal duration in "transition: opacity 0.15s ease-out". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Slot.css:37 Literal duration in "transition: opacity 0.16s ease-out 0.3s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Tabs.css:16 Literal duration in "transition: color 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Tabs.css:31 Literal duration in "transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Toggle.css:12 Literal duration in "transition: background-color 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\controls\Toggle.css:30 Literal duration in "transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:11 Literal duration in "transition: opacity 0.25s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:18 Literal duration in "transition-duration: 0.6s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:26 Literal duration in "transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:31 Literal duration in "transition: transform 0.08s ease-out". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:38 Literal duration in "transition: transform 0.2s ease, opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:58 Literal duration in "transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:68 Literal duration in "transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:76 Literal duration in "transition: opacity 0.08s linear". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:105 Literal duration in "transition: background 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:110 Literal duration in "transition: background 0.15s ease, width 0.2s cubic-bezier(0". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:161 Literal duration in "transition: opacity 0.4s ease, transform 0.45s cubic-bezier(". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:178 Literal duration in "transition: opacity 0.16s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:189 Literal duration in "transition: opacity 0.14s ease, transform 0.16s cubic-bezier". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:196 Literal duration in "transition: background 0.08s ease, transform 0.1s ease-out". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\cursor.css:240 Literal duration in "animation: ss-ripple 0.55s cubic-bezier(0.25, 0.8, 0.25, 1) ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\ios.css:70 Literal duration in "transition: background-color 0.12s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\keys.css:13 Literal duration in "transition: opacity 0.16s ease, transform 0.2s cubic-bezier(". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\keys.css:53 Literal duration in "transition: transform 0.08s ease-out, box-shadow 0.08s ease-". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:82 Literal duration in "transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), heig". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:95 Literal duration in "transition: opacity 0.3s ease 0.06s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:108 Literal duration in "transition: margin-bottom 0.45s cubic-bezier(0.22, 1, 0.36, ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:128 Literal duration in "transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), heig". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:132 Literal duration in "transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), heig". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:156 Literal duration in "transition: transform 0.45s cubic-bezier(0.22, 1.4, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:176 Literal duration in "transition: transform 0.16s ease, opacity 0.14s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:189 Literal duration in "animation: ss-bubble-in 0.45s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:193 Literal duration in "animation: ss-bubble-fill 0.45s cubic-bezier(0.22, 1, 0.36, ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:256 Literal duration in "animation: ss-fade-in 0.28s ease both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:269 Literal duration in "transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), op". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:290 Literal duration in "animation: ss-tail-in 0.32s cubic-bezier(0.25, 1, 0.5, 1) 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:322 Literal duration in "animation: ss-typing 1.2s ease-in-out infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:380 Literal duration in "animation: ss-receipt-out 0.3s ease both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:384 Literal duration in "animation: ss-receipt-in 0.4s cubic-bezier(0.25, 1, 0.5, 1) ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\messages.css:388 Literal duration in "transition-duration: 0.45s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Collapse.css:17 Literal duration in "transition: grid-template-rows 0.42s cubic-bezier(0.4, 0, 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Collapse.css:23 Literal duration in "transition: grid-template-rows 0.46s cubic-bezier(0.4, 0, 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Collapse.css:59 Literal duration in "transition: grid-template-rows 0.46s cubic-bezier(0.4, 0, 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Collapse.css:87 Literal duration in "transition: transform 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Collapse.css:96 Literal duration in "transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:20 Literal duration in "transition: stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35,". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:31 Literal duration in "transition: stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35,". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:36 Literal duration in "transition: stroke-dashoffset 0s 0.25s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:49 Literal duration in "transition: opacity 0.25s ease, stroke-dashoffset 0s 0.25s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:61 Literal duration in "transition: opacity 0.2s ease, transform 0.3s cubic-bezier(0". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:81 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:93 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:111 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Connector.css:126 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Fly.css:33 Literal duration in "animation: ss-fly-bud 0.2s ease-out both". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Follow.css:10 Literal duration in "transition: opacity 0.18s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Popover.css:35 Literal duration in "transition: transform 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Popover.css:46 Literal duration in "transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Popover.css:58 Literal duration in "transition: opacity 0.24s ease, transform 0.24s cubic-bezier". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:20 Literal duration in "transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:44 Literal duration in "animation: ss-roll-in 0.42s cubic-bezier(0.32, 0.72, 0, 1) b". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:50 Literal duration in "animation: ss-roll-out 0.42s cubic-bezier(0.32, 0.72, 0, 1) ". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:65 Literal duration in "animation-duration: 0.35s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:71 Literal duration in "animation-duration: 0.16s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Roll.css:81 Literal duration in "transition-duration: 0.4s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Scroll.css:36 Literal duration in "transition: opacity 0.5s ease 0.6s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Scroll.css:43 Literal duration in "transition: opacity 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\States.css:30 Literal duration in "transition: opacity 0.15s ease, filter 0.15s ease, transform". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\States.css:37 Literal duration in "transition: opacity 0.25s ease-out 0.07s, filter 0.25s ease-". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\States.css:47 Literal duration in "transition: opacity 0.12s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\motion\Stream.css:10 Literal duration in "transition: opacity 0.35s ease, filter 0.35s ease, backgroun". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Avatar.css:22 Literal duration in "transition: background 0.3s ease, color 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Avatar.css:62 Literal duration in "transition: box-shadow 0.35s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Avatar.css:86 Literal duration in "transition: opacity 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Avatar.css:87 Literal duration in "animation: ss-avatar-wait 1.1s linear infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:18 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:30 Literal duration in "animation: ss-spin 0.8s linear infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:31 Literal duration in "transition: opacity 0.18s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:45 Literal duration in "transition: opacity 0.2s ease, transform 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:51 Literal duration in "transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), o". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:56 Literal duration in "transition-duration: 0.08s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:72 Literal duration in "transition: opacity 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Check.css:84 Literal duration in "transition: stroke-dashoffset 0.32s cubic-bezier(0.65, 0, 0.". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Chip.css:19 Literal duration in "transition: width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) 0.1s". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Chip.css:26 Literal duration in "transition: width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), mar". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Chip.css:59 Literal duration in "transition: background-color 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Menu.css:18 Literal duration in "transition: background-color 0.12s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Menu.css:27 Literal duration in "transition: background-color 0.15s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Meter.css:17 Literal duration in "transition: clip-path 0.8s cubic-bezier(0.45, 0, 0.2, 1)". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Meter.css:32 Literal duration in "transition: opacity 0.4s ease, background-color 0.4s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Pin.css:19 Literal duration in "transition: box-shadow 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Row.css:25 Literal duration in "transition: background 0.2s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\parts\Spinner.css:6 Literal duration in "animation: ss-spin 0.8s linear infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\phone.css:257 Literal duration in "transition: color 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\phone.css:332 Literal duration in "transition: color 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\phone.css:433 Literal duration in "animation: ss-banner-in 520ms cubic-bezier(0.2, 0.9, 0.25, 1". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\stage.css:334 Literal duration in "transition: opacity 0.3s ease". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.
- src\stageshow\window.css:387 Literal duration in "animation: ss-term-blink 1.06s steps(1) infinite". Use a motion token (var(--duration-fast) etc. from the transitions.dev scale) so the whole app moves consistently.

## inconsistent-durations (1)

- (project):0 37 different animation durations in use (50ms, 60ms, 70ms, 100ms, 120ms, 140ms, 160ms, 180ms, ...). Consolidate to 2 or 3 motion tokens.
