# ODIN-4 · Accepted decision
Use a stable checkout ID within the merchant namespace. Create it before the first attempt and reuse it across reconnects. A timestamp varies by attempt. A customer ID collapses separate orders.

If C-104 commits and the response is lost, two retries should both return its original receipt. C-105 is a new purchase. Reject reuse with a different amount. A production implementation needs atomic reservation, gateway reconciliation and receipt persistence.

This decision does not implement ODIN-5. ODIN-3 still needs to exercise five concurrent attempts for C-104 alongside one for C-105.
