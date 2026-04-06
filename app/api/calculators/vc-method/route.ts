import { NextRequest, NextResponse } from 'next/server';
import { calculateVCMethod, type VCMethodInput } from '@/lib/calculators/vc-method';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const input: VCMethodInput = {
      exitValue: parseFloat(body.exitValue),
      timeToExit: parseFloat(body.timeToExit),
      targetReturn: parseFloat(body.targetReturn),
      investmentAmount: parseFloat(body.investmentAmount),
    };

    // Validate inputs
    if (
      isNaN(input.exitValue) ||
      isNaN(input.timeToExit) ||
      isNaN(input.targetReturn) ||
      isNaN(input.investmentAmount)
    ) {
      return NextResponse.json(
        { error: 'All fields must be valid numbers.' },
        { status: 400 }
      );
    }

    const result = calculateVCMethod(input);

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Calculation failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
