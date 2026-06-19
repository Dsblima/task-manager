# Research: taskflow-cards

Date: 2026-06-19

Summary

This research resolves the open technical clarifications from the feature spec (position ordering on columns and comment threading depth) and documents recommended approaches, rationale, and alternatives.

Decision 1 — Card Position Ordering

- Decision: Use an explicit numeric `position` field on cards within a column. The `position` is a floating-point or high-precision decimal value that determines ordering; when inserting between two cards, compute the midpoint (e.g., (posA + posB) / 2). Persist `position` as a decimal/float in the DB but expose it as stringified decimal in APIs to avoid JS precision issues.

- Rationale:
  - Drag-and-drop UIs require stable ordering and efficient reordering without rewriting all sibling records.
  - Floating/decimal positions allow O(1) updates for common moves and avoid gap-reindexing for most operations.
  - This is the pattern used by many board systems (e.g., Trello-like implementations). It balances simplicity, performance, and implementability in relational DBs.

- Alternatives considered:
  - Integer index with periodic reindexing: simpler but may require O(N) updates when many inserts occur between neighbors.
  - Linked-list approach (prev/next pointers): constant updates but more complex to maintain and harder to query ranges.

- Implementation notes:
  - Use a high-precision decimal column (Postgres `numeric` with sufficient scale) or store as string if precision must be exact.
  - Provide a server-side fallback to reindex a column when many insertions reduce precision (reassign positions using an algorithm that spaces values evenly).

Decision 2 — Comment Threading Depth

- Decision: Support single-level replies (two-level threading): comments and replies. The system records `parentCommentId` for replies; replies cannot themselves be replied-to (no deep nesting).

- Rationale:
  - Two-level threading is sufficient for most card discussion flows and keeps UI/UX simpler and performant.
  - Deeply nested threading increases UI complexity and complicates moderation, pagination, and notification rules.
  - Single-level replies allow grouping of related responses while preserving a flat timeline for activity and notifications.

- Alternatives considered:
  - Unlimited nesting with recursive queries: more expressive but higher implementation cost.
  - No threading (flat comments): simplest but loses context for direct replies.

- Implementation notes:
  - Enforce a validation rule preventing parentCommentId pointing to a reply.
  - Include `threadRootId` if needed later for grouping; not required initially.

Conclusion

Both decisions favor pragmatic, low-complexity implementations that suit a first-version product while leaving migration paths for later improvements (reindexing for positions, optional deeper threading in a future version).
