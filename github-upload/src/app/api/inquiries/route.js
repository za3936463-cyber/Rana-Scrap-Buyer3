import { NextResponse } from 'next/server';
import { connectDatabase } from '@/lib/db';
import CustomerInquiry from '@/lib/CustomerInquiry';
import { validateInquiryPayload } from '@/lib/validateInquiry';

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const validation = validateInquiryPayload(body);

    if (!validation.ok) {
      return NextResponse.json(
        {
          success: false,
          message: validation.message,
          errors: validation.errors,
        },
        { status: validation.status }
      );
    }

    try {
      await connectDatabase();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message:
            'Database service is currently unavailable. Please send your inquiry directly via WhatsApp.',
        },
        { status: 503 }
      );
    }

    const inquiry = await CustomerInquiry.create({
      ...validation.data,
      submittedAt: new Date(),
      status: 'new',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry saved successfully.',
        data: {
          id: inquiry._id,
          fullName: inquiry.fullName,
          serviceCategory: inquiry.serviceCategory,
          specificService: inquiry.specificService,
          submittedAt: inquiry.submittedAt,
          status: inquiry.status,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          'An internal server error occurred. Please try again or contact us via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
