export type FormType = 'volunteer' | 'transfer_notice' | 'contact';

export interface SubmitFormResponse {
  ok: boolean;
  delivered?: boolean;
  recipient?: string;
  mailtoUrl?: string;
  error?: string;
}

export async function submitFormToBackend(
  payload: Record<string, unknown> & { formType: FormType }
): Promise<SubmitFormResponse> {
  const response = await fetch('/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as SubmitFormResponse;
  if (!response.ok) {
    return {
      ok: false,
      error: data.error || 'Unable to submit form right now. Please try again.',
      recipient: data.recipient,
      mailtoUrl: data.mailtoUrl,
    };
  }
  return data;
}
