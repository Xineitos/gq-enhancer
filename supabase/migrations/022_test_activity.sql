-- Test activity ("Details" on the admin student page): while a student answers a pool test, the
-- browser records how often they leave the page (tab/window switch, minimise) and for how long, and
-- copy / cut / paste / right-click / screenshot-key events. lib/pools/activity.ts adds them here.
--
-- Shape: { left, awayMs, copy, cut, paste, rightClick, screenshot, events: [{ t, type, ms? }] }
-- (events capped at 300). Written only by the server (service role); students can't read or edit it.

alter table topic_test_sessions add column if not exists activity jsonb not null default '{}'::jsonb;
