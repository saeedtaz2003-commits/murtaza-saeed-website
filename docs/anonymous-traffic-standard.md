# MI anonymous aggregate traffic reporting — January 2027

Run this alongside the existing consent-gated GA4 system, not as a way to send unconsented information to GA4. Count page views and fixed action labels only. Store daily Nairobi-date aggregate rows in the Cloudflare D1 database, not individual event records. The only dimensions are allowlisted canonical page, event, resource, source, medium, campaign and content, plus a separate QA marker. No names, contact details, user/session identifiers, raw URL or query strings, IP addresses, user agents, cookies, fingerprints or timestamps of individual activity. Cloudflare hosting/security separately handles operational connection data. Disable analytics endpoint invocation/request logging; never log bodies. Respect local browser exclusion, unavailable preference storage, GPC and DNT; reject known automated access and obvious client spoofing. Browser JS only, known bot signals checked transiently, never stored. Bot filtering and page-load counts are estimates, not unique visitors or verified humans. Counts are not combined arithmetically with GA4. New public routes are discovered from canonical build output. Register any new UTM labels, file resource slugs or action classifiers in the finite taxonomy rather than accepting arbitrary query values, identifiers or form data. Privacy policy must explain both data sources and the browser exclusion. Keep existing GA4 consent and rollback intact. On preview hosts do not record. Anonymous endpoint must never block normal website access or publicly expose actual traffic counts. QA uses mi_validation / qa or analytics_validation and is excluded from reporting.
 
Deployment: create free Cloudflare D1 database mi-traffic, bind as MI_TRAFFIC only to the Pages production configuration, disable invocation/log capture; no paid plan. Function creates its table on first use. The public analytics endpoint accepts only a bounded, validated POST and returns no actual traffic details. QA can retrieve just the synthetic bucket count. D1 dashboard queries are private to account users. Example report SQL:
 
```sql
SELECT day, page, source, campaign, content, SUM(count) AS pageviews
FROM mi_traffic_daily WHERE qa=0 AND event='page_view'
GROUP BY day,page,source,campaign,content ORDER BY day DESC,pageviews DESC;
SELECT day, resource, event, SUM(count) AS clicks
FROM mi_traffic_daily WHERE qa=0 AND event<>'page_view'
GROUP BY day,resource,event ORDER BY day DESC,clicks DESC;
```

Keep anonymous pageviews and consenting GA4 sessions as separate metrics in one report; distinguish PDF button clicks from completed downloads. Campaign attribution applies to the tagged landing page and actions on that page only, with no visitor identifier or cross-page session tracking. Preserve clean canonical URLs, sitemap, indexing, all content and original resource/share links.
