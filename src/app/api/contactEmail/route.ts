import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  const body = await request.json();
  const { fullName, email, phone, message,company, service, file, sendTo } = body;

  if (!fullName || !email || !phone || !message || !service) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'outlook',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.INFO_EMAIL_TO,
      subject: `B&B Contacto Web → "Formulario de Contacto"`,
      text: message,
      html: `<p><strong>Nombre:</strong> ${fullName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Teléfono:</strong> ${phone}</p>
             <p><strong>Empresa:</strong> ${company || 'No especificado'}</p>
             <p><strong>Servicio:</strong> ${service}</p>
             <p><strong>Mensaje:</strong> ${message}</p>`,
      attachments: file
        ? [
            {
              filename: file.name,
              content: Buffer.from(file.data, 'base64'),
              contentType: file.type,
            },
          ]
        : [],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Nodemailer error:', error);
    return NextResponse.json({ error: 'Error sending email' }, { status: 500 });
  }
}