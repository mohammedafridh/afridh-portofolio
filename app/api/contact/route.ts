
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const { name, email, subject, message } = await request.json();

        const { data, error } = await resend.emails.send({
            from: 'Mohamed Afridh <onboarding@resend.dev>',
            to: ['afridh7788@gmail.com'],
            replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            html: `
        <h2>New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
        });

        if (error) {
            console.error('Resend error:', error);

            return NextResponse.json(
                { success: false, message: 'Failed to send email.' },
                { status: 500 }
            );
        }

//         const { error: confirmationError } = await resend.emails.send({
//             from: 'Mohamed Afridh <onboarding@resend.dev>',
//             to: [email],
//             subject: 'Thank you for contacting me!',
//             html: `
//     <h2>Thank You for Reaching Out!</h2>

//     <p>Hi ${escapeHtml(name)},</p>

//     <p>
//       Thank you for getting in touch through my portfolio.
//       I have successfully received your message and appreciate
//       your interest.
//     </p>

//     <p>
//       I'll review your enquiry and get back to you as soon
//       as possible.
//     </p>

//     <br/>

//     <p>Best Regards,</p>
//     <p><strong>Mohamed Afridh</strong></p>
//     <p>Full Stack Developer</p>
//   `,
//         });

//         if (confirmationError) {
//             console.error('Confirmation email failed:', confirmationError);
//             return NextResponse.json(
//                 {
//                     'success': false,
//                     message: 'Confirmation email failed'
//                 },
//                 { status: 500 }
//             )
//         }

        return NextResponse.json({
            success: true,
            message: 'Email sent successfully!',
            data,
        });

    } catch (error) {
        console.error('Contact API error:', error);

        return NextResponse.json(
            { success: false, message: 'Something went wrong.' },
            { status: 500 }
        );
    }
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[char] || char);
}
