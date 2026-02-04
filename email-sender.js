
const nodemailer = require('nodemailer');

async function sendEmail() {
    try {
       
        const transporter = nodemailer.createTransport({
            host: '', 
            port: 587,
            secure: false,
            auth: {
                user: '', // ⚠️ غير هذا
                pass: '' // ⚠️ غير هذا
            }
        });

      
        const mailOptions = {
            from: '"',
            to: '', // 
            subject: 'Test Email from Node.js',
            text: 'Hello from Node.js! This is a test email.',
            html: `
                <h1>Hello from Node.js! 🚀</h1>
                <p>This is a <strong>test email</strong> </p>
                <p>Timestamp: ${new Date().toLocaleString()}</p>
            `
        };

      
        const info = await transporter.sendMail(mailOptions);
        
        console.log('✅ Email sent successfully!');
        console.log('📧 Message ID:', info.messageId);
        console.log('🔗 Preview URL:', nodemailer.getTestMessageUrl(info));
        
    } catch (error) {
        console.error('❌ Error sending email:', error.message);
    }
}

