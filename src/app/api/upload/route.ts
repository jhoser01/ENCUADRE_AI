import { NextResponse } from 'next/server';
import { uploadPortfolioImageAction } from '@/server/actions/portfolio';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const result = await uploadPortfolioImageAction(formData);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, imageId: result.imageId });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Upload error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
