# MI website design standard — analytics consent banner (1 January 2027)
 
Applies to all public pages using the shared AnalyticsPrivacy component, and to future public pages. Do not place a large analytics box below the header. Use a compact, non-modal bottom-of-screen banner with MI typography and purple/lavender styling, an underlined bold Privacy choices link and equally prominent Accept and Decline buttons (minimum 44px touch targets). Use this exact visible copy:

May I use Google Analytics to understand website usage? **Privacy choices**

**Accept | Decline**

No separate heading. On desktop use a single compact row; on narrow screens put equal-width Accept and Decline buttons side by side below the compact copy. Aim for approximately 100 CSS px maximum at standard mobile text sizes without shrinking touch targets or clipping text at larger sizes. Deliver the critical banner positioning styles inline with the page HTML to prevent mismatched cached styles. Version changed consent scripts with a new asset filename; do not rely on cache expiry. Account for device safe areas and text zoom, do not block navigation or require a response, reserve the measured banner height so the entire footer and all content remain reachable, and remove the reserved height when the banner disappears. Do not print the banner. Link Privacy choices to the existing analytics controls on the privacy policy. Maintain keyboard focus visibility.

Keep the current versioned local browser preference, expiration, storage-failure blocking, browser exclusion, withdrawal, analytics-cookie clearing, existing GA4 and UTM tracking, and production-only activation. Never load non-essential analytics before affirmative consent or after decline, withdrawal or exclusion. Keep the preference policy version unchanged for this presentation-only amendment.

For amendments, test first-time/returning visitors, both choices, privacy choices and withdrawal/exclusion, desktop and mobile, footer reachability and keyboard access. Verify production and retain the previous deployment/commit for rollback. Preserve all unrelated content, URL routes, tracking and functionality.
