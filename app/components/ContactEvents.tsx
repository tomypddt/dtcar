'use client';

import { useEffect } from 'react';
import { measurementId } from './Analytics';
import { analyticsPageLocation } from '@/app/data/analytics-page-location';

function contactMethod(link: HTMLAnchorElement) {
  if (link.origin === location.origin && link.hash === '#test-drive' && link.dataset.enquiryService) return 'test_drive_form';
  if (link.protocol === 'tel:') return 'phone';
  if (link.protocol === 'mailto:') return 'email';
  if (link.protocol !== 'https:') return;
  if (link.hostname === 'm.me') return 'social_contact';
  if (link.hostname === 'platform.greengsm.ph' &&
      (link.pathname === '/dat_coc_xe' || new URLSearchParams(link.search).get('order-type') === 'rent')) {
    return 'rental_registration';
  }
}

export default function ContactEvents() {
  useEffect(() => {
    function trackContact(method: string, service?: string) {
      try {
        if (localStorage.getItem('dtcar_analytics_choice') !== 'yes') return;
      } catch {
        return;
      }
      const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
      analytics.gtag?.('event', 'dtcar_contact_click', {
        send_to: measurementId,
        contact_method: method,
        ...(service ? { enquiry_service: service } : {}),
        page_location: analyticsPageLocation(window.location),
        page_path: window.location.pathname,
      });
    }
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const method = contactMethod(link);
      if (method) trackContact(method, link.dataset.enquiryService);
    }
    function onSubmit(event: SubmitEvent) {
      const form = event.target;
      if (form instanceof HTMLFormElement && form.dataset.enquiryService && form.action.startsWith('mailto:')) {
        trackContact('email', form.dataset.enquiryService);
      }
    }
    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('submit', onSubmit);
    };
  }, []);
  return null;
}
