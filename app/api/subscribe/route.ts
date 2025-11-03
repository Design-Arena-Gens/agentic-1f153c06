import { NextResponse } from 'next/server'

let subscribers: string[] = []

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    if (!subscribers.includes(email)) {
      subscribers.push(email)
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed!'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Subscription failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    subscriberCount: subscribers.length
  })
}
