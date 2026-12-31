// Load the approved subscription service only after the visitor chooses to.
// Keep this independent of analytics consent. Never forward form data to GA4.
(() => {
  const formId = '8769f86e-04d2-11f2-9b14-97bba66e435c';
  const button = document.getElementById('mi-load-subscription');
  const container = document.getElementById('mi-subscription-form');
  const template = document.getElementById('mi-subscription-embed');
  const status = document.getElementById('mi-subscription-status');
  if (!button || !container || !template || !status) return;
  const approvedMessage = 'Please check your inbox for a confirmation email. If you cannot find it within a few minutes, please check your Spam or Junk folder.';

  // EmailOctopus emits this event only when its server reports success. Its
  // event also contains subscriber data, which we neither read nor retain.
  document.addEventListener('emailoctopus:form.success', (event) => {
    if (event.detail?.form_id !== formId || !container.querySelector('form')) return;
    // The provider writes its default message synchronously after this event.
    queueMicrotask(() => {
      const message = container.querySelector('.emailoctopus-success-message');
      if (message) {
        message.setAttribute('role', 'status');
        message.setAttribute('aria-live', 'polite');
        message.textContent = approvedMessage;
        status.textContent = '';
      } else {
        status.textContent = approvedMessage;
      }
    });
  });

  button.addEventListener('click', () => {
    if (button.disabled) return;
    if (location.protocol !== 'https:' || location.hostname !== 'murtazainsights.com') {
      status.textContent = 'Subscriptions are available on the live Murtaza Insights website only.';
      return;
    }
    const approved = template.content.querySelector('script');
    if (!approved) return;
    button.disabled = true;
    status.textContent = 'Loading subscription form…';
    const script = document.createElement('script');
    script.src = approved.getAttribute('src');
    script.setAttribute('data-form', approved.getAttribute('data-form'));
    script.async = true;
    const failed = () => {
      status.textContent = 'The subscription form could not load. Please try again.';
      button.disabled = false;
      container.replaceChildren();
    };
    script.addEventListener('error', failed, { once: true });
    script.addEventListener('load', () => {
      if (!container.querySelector('form')) return failed();
      status.textContent = '';
      button.hidden = true;
      container.querySelector('input[type=email]')?.focus();
    }, { once: true });
    container.append(script);
  });
})();
