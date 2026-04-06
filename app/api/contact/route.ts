import { NextResponse } from 'next/server';

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

/* -------------------------------------------------------------------------- */
/*  Validation                                                                 */
/* -------------------------------------------------------------------------- */

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(data: ContactFormData): string | null {
  if (!data.name?.trim()) return 'Full name is required.';
  if (!data.email?.trim()) return 'Email address is required.';
  if (!validateEmail(data.email)) return 'A valid email address is required.';
  if (!data.message?.trim()) return 'Message is required.';
  return null;
}

/* -------------------------------------------------------------------------- */
/*  POST handler                                                               */
/* -------------------------------------------------------------------------- */

// TODO: Add rate limiting (e.g., using upstash/ratelimit or a simple
// in-memory store) to prevent abuse.

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactFormData;

    // Server-side validation
    const validationError = validate(body);
    if (validationError) {
      return NextResponse.json(
        { success: false, error: validationError },
        { status: 400 },
      );
    }

    // TODO: Send email via Resend, SendGrid, or similar service.
    // Example with Resend:
    //
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    //
    // await resend.emails.send({
    //   from: 'Bridgeland Advisors <noreply@bridgeland-advisors.com>',
    //   to: ['eran@bridgeland-advisors.com'],
    //   replyTo: body.email,
    //   subject: `New Contact Form: ${body.service || 'General Inquiry'} - ${body.name}`,
    //   text: `
    //     Name: ${body.name}
    //     Email: ${body.email}
    //     Phone: ${body.phone || 'Not provided'}
    //     Service Interest: ${body.service || 'Not specified'}
    //     Message: ${body.message}
    //   `,
    // });

    console.log('Contact form submission:', {
      name: body.name,
      email: body.email,
      service: body.service,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          'Your message has been received. We will respond within 2 hours during business hours.',
      },
      { status: 200 },
    );
  } catch {
    console.error('Contact form error');
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 },
    );
  }
}
