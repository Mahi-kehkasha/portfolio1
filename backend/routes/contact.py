from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

class ContactForm(BaseModel):
    name: str
    email: EmailStr
    message: str

def get_email_credentials():
    """Retrieve and validate email credentials from environment variables."""
    sender_email = os.getenv("EMAIL_USER")
    sender_password = os.getenv("EMAIL_PASS")
    
    if not sender_email or not sender_password:
        raise HTTPException(
            status_code=500, 
            detail="Email configuration is missing. Please contact the administrator."
        )
    
    return sender_email, sender_password

def create_html_email_body(form_data: ContactForm) -> str:
    """Generate HTML email body from form data."""
    return f"""
    <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                <h2 style="color: #6C4DF6; border-bottom: 2px solid #6C4DF6; padding-bottom: 10px;">New Contact Form Submission</h2>
                
                <div style="margin: 20px 0;">
                    <p style="margin: 10px 0;"><strong style="color: #333;">Name:</strong> <span style="color: #666;">{form_data.name}</span></p>
                    <p style="margin: 10px 0;"><strong style="color: #333;">Email:</strong> <a href="mailto:{form_data.email}" style="color: #6C4DF6; text-decoration: none;">{form_data.email}</a></p>
                </div>
                
                <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #6C4DF6; border-radius: 5px;">
                    <p style="margin: 0 0 5px 0;"><strong style="color: #333;">Message:</strong></p>
                    <p style="color: #666; line-height: 1.6; white-space: pre-wrap;">{form_data.message}</p>
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center;">
                    <p style="color: #999; font-size: 12px;">This email was sent from your portfolio contact form</p>
                </div>
            </div>
        </body>
    </html>
    """

def create_text_email_body(form_data: ContactForm) -> str:
    """Generate plain text email body from form data."""
    return f"""
    New Portfolio Contact Form Submission
    
    Name: {form_data.name}
    Email: {form_data.email}
    
    Message:
    {form_data.message}
    
    ---
    This email was sent from your portfolio contact form
    """

def create_email_message(sender_email: str, form_data: ContactForm) -> MIMEMultipart:
    """Create a multipart email message with HTML and plain text versions."""
    message = MIMEMultipart("alternative")
    message["Subject"] = "New Portfolio Contact Form Submission"
    message["From"] = sender_email
    message["To"] = sender_email
    message["Reply-To"] = form_data.email
    
    # Attach both plain text and HTML versions
    text_part = MIMEText(create_text_email_body(form_data), "plain")
    html_part = MIMEText(create_html_email_body(form_data), "html")
    message.attach(text_part)
    message.attach(html_part)
    
    return message

def send_email_via_smtp(sender_email: str, sender_password: str, message: MIMEMultipart):
    """Send email using Gmail SMTP server."""
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, sender_email, message.as_string())

@router.post("/contact")
async def send_contact_email(form_data: ContactForm):
    """Handle contact form submission and send email notification."""
    try:
        sender_email, sender_password = get_email_credentials()
        message = create_email_message(sender_email, form_data)
        send_email_via_smtp(sender_email, sender_password, message)
        
        return {
            "success": True,
            "message": "Email sent successfully"
        }
        
    except smtplib.SMTPAuthenticationError:
        raise HTTPException(
            status_code=500,
            detail="Email authentication failed. Please check your Gmail App Password."
        )
    except smtplib.SMTPException as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to send email: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred: {str(e)}"
        )
