export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Validate required fields
  if (!body.name || !body.email || !body.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name, email, and message are required.',
    })
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address.',
    })
  }

  // TODO: Integrate with email service (Resend, SendGrid, etc.)
  // For now, log the submission
  console.log('Contact form submission:', {
    name: body.name,
    email: body.email,
    phone: body.phone || 'Not provided',
    enquiryType: body.enquiryType || 'Not specified',
    message: body.message,
    preferredContact: body.preferredContact || 'email',
    timestamp: new Date().toISOString(),
  })

  return { success: true, message: 'Enquiry received successfully.' }
})
