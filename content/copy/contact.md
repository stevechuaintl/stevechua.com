# Contact (/contact and the shared Contact Steve modal)

h1: Contact Steve
body: The best first step is a short note. Share your name, email, and a little about what you're looking for, and Steve will get back to you.

## Form fields (same in the modal and on /contact)
1. First name (required)
2. Last name (required)
3. Email (required)
4. Inquiry type (required dropdown). Placeholder: "Select one". Options come from `site.config.json` → `contact.inquiryTypes`:
   - One-on-One Coaching
   - Small Group
   - Workshops
   - Seminar & Conference Speaking
5. Message
6. Cloudflare Turnstile check (off for now: its vars are unset, so render no widget and the route skips the check)

The CTA that opens the form can preselect the type: the modal takes an `inquiryType` prop, and the page reads `/contact?type=<value>`, e.g. `?type=speaking`.

submit: Send message

## Success and fallback copy (picked server-side by `emailConfigured`)
`emailConfigured` = `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are both set. Compute it on the server and pass only the boolean to the client; never expose the values.

**When emailConfigured is true (normal):**
success: Thanks, your message was received. Steve will get back to you soon.

**When emailConfigured is false (current state; Steve's own Google Workspace sender is pending):**
direct-email line (visible above or under the form, in both the modal and /contact): Prefer email? Write to Steve directly at [stevechuaintl@gmail.com](mailto:stevechuaintl@gmail.com)
- The mailto prefills the subject with the chosen inquiry type: `mailto:stevechuaintl@gmail.com?subject=Website%20inquiry%3A%20<Inquiry type>`. With no type chosen yet, use `?subject=Website%20inquiry`.
success: Thanks, your message has been received. For a faster reply, you can also email [stevechuaintl@gmail.com](mailto:stevechuaintl@gmail.com).
- Never say or imply the message was emailed.
- The address comes from `site.config.json` → `contact.directEmail`; it's public display text, not a secret.

language note (small, under the form): Coaching sessions are conducted in English.

closing: If you know your value, you will add value to whatever you touch. If you don't know your value, you will spend the rest of your days looking for it.

## Email Steve receives
subject: `Website inquiry: <Inquiry type> — <First> <Last>`
body starts with `Inquiry type: <label>`, followed by name, email, message, and the page it was sent from.
