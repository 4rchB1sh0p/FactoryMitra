# ADR 004: Work-order state machine and safety boundary

Status: Accepted for demonstration · 2026-12-16

States: Open → Assigned → InProgress → Completed. Assign requires a technician name. Start requires Assigned. Complete requires InProgress and an explicit `SafetyReviewed=true`. Reject invalid jumps and negative or excessive labor/cost. Part consumption requires a valid active work order and enough on-hand quantity. A completed preventive order updates the asset last-service run-hour meter.

The checkbox is a workflow simulation, NOT confirmation of actual isolation, permit authority or safe conditions. A real deployment must track site-approved permits, roles, signatures and evidence. Real safety-critical controls are outside this software.
