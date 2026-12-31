export interface LeadEmailPayload {
  kind: 'website_enquiry' | 'chat_lead';
  name: string;
  email: string;
  business?: string;
  website?: string;
  services?: string[];
  budget?: string;
  startDate?: string;
  message?: string;
  sourcePage: string;
  summary?: string;
}

const LEAD_RECIPIENT = 'davidjason1820@gmail.com';

/**
 * Sends a plain-text notification email via Resend when RESEND_API_KEY is configured.
 * Failures are caught and never block or lose a lead.
 */
export async function sendLeadNotificationEmail(
  payload: LeadEmailPayload
): Promise<{ sent: boolean; skipped?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, skipped: 'RESEND_API_KEY not configured' };
  }

  const fromAddress = 'DYNAMIC. Leads <onboarding@resend.dev>';

  const subject =
    payload.kind === 'website_enquiry'
      ? `New website enquiry: ${payload.name} (${payload.business || 'Business'})`
      : `New chat lead (consented): ${payload.name}`;

  const lines =
    payload.kind === 'website_enquiry'
      ? [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Business: ${payload.business || ''}`,
          `Website: ${payload.website || 'Not provided'}`,
          `Services: ${payload.services?.length ? payload.services.join(', ') : 'None selected'}`,
          `Budget: ${payload.budget || 'Not specified'}`,
          `Start date: ${payload.startDate || 'Not specified'}`,
          `Page: ${payload.sourcePage}`,
          '',
          'Message:',
          payload.message || '',
        ]
      : [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Consent: Yes`,
          `Page: ${payload.sourcePage}`,
          `Summary: ${payload.summary || 'None provided'}`,
        ];

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [LEAD_RECIPIENT],
        reply_to: payload.email,
        subject,
        text: lines.join('\n'),
      }),
    });

    if (!res.ok) {
      return { sent: false, skipped: `Resend HTTP ${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, skipped: 'Network error' };
  }
}
