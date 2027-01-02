// Only these finite, non-personal publication labels may enter MI's daily aggregates.
// Do not send raw referrers, query strings, entered text or visitor identifiers.
export const SOURCES = new Set('facebook linkedin x twitter pinterest threads whatsapp instagram email newsletter direct_or_unknown other_referral internal google bing duckduckgo yahoo chatgpt perplexity copilot gemini native_share mi_validation buffer telegram other'.split(' '));
export const MEDIUMS = new Set('social organic_social referral share email newsletter organic search direct internal messaging whatsapp qa other none'.split(' '));
export const CAMPAIGNS = new Set('new_year_2027 cybersecurity_kenya bank_offline_checklist customer_process_scorecard budget_review_scorecard calendar_2027 one_page_calendar election_2027 business_loan_readiness cash_flow_decision_tool analytics_validation website_share none other'.split(' '));
export const CONTENTS = new Set('about experience free_resources calendar_2027 m3g_initial li_initial x_initial pin_initial threads_initial kbp_news_event scorecard_share facebook_share linkedin_share x_share whatsapp_share pinterest_share email_share native_share copy_link initial validation article resource home budget_review_scorecard bank_offline_checklist customer_process_scorecard cybersecurity_resource_guide business_loan_readiness cash_flow_decision_tool biz_buzz_sme_credit post m3g none other'.split(' '));
export const EVENTS = new Set('page_view pdf_view_click pdf_download_click jpg_view_click jpg_download_click xlsx_download_click resource_share_click share_click copy_link_click comment_click assignment_enquiry_click whatsapp_contact_click email_click linkedin_outbound_click subscribe_link_click'.split(' '));
export const RESOURCE_FILES = Object.freeze({
 '/downloads/cash-flow-decision-tool-excel-v1.0.xlsx':'cash_flow_decision_tool',
 '/downloads/business-loan-readiness-scorecard-v1.0.pdf':'business_loan_readiness',
 '/downloads/business-loan-readiness-scorecard-v1.1.pdf':'business_loan_readiness',
 '/downloads/business-loan-readiness-scorecard-v1.2.pdf':'business_loan_readiness',
 '/downloads/murtaza-insights-budget-review-scorecard-v1.1.pdf':'budget_review_scorecard',
 '/downloads/murtaza-insights-bank-disruption-checklist-v1.1.pdf':'bank_offline_checklist',
 '/downloads/murtaza-insights-customer-process-scorecard-v1.1.pdf':'customer_process_scorecard',
 '/downloads/murtaza-insights-cybersecurity-resource-guide-v1.2.pdf':'cybersecurity_resource_guide',
 '/downloads/MI-2027-calendar-final.pdf':'calendar_2027',
 '/downloads/MI-2027-calendar-final.jpg':'calendar_2027'
});
export const RESOURCE_PAGES = Object.freeze({
 '/business-loan-readiness/':'business_loan_readiness',
 '/cash-flow-decision-tool/':'cash_flow_decision_tool',
 '/budget-review-scorecard/':'budget_review_scorecard',
 '/if-your-bank-goes-offline/':'bank_offline_checklist',
 '/customer-process-scorecard/':'customer_process_scorecard',
 '/cybersecurity-for-kenyan-smes/':'cybersecurity_resource_guide',
 '/2027-one-page-calendar/':'calendar_2027',
 '/free-resources/':'free_resources'
});
export const RESOURCES = new Set(['none',...Object.values(RESOURCE_FILES),...Object.values(RESOURCE_PAGES)]);
export const pick = (set,x,fallback='other') => typeof x==='string'&&set.has(x.toLowerCase())?x.toLowerCase():fallback;
export const isQA = ({source,medium,campaign}) => source==='mi_validation'||medium==='qa'||campaign==='analytics_validation';

