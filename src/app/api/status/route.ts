import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Return hello world response
    return NextResponse.json({
      message: 'hello world',
      status: 'success',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Status API error:', error)
    return NextResponse.json(
      {
        message: 'Internal server error',
        status: 'error'
      },
      { status: 500 }
    )
  }
}

