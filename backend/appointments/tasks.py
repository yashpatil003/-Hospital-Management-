from celery import shared_task
from django.core.mail import send_mail


@shared_task
def send_appointment_email(
    patient_email,
    doctor_name
):

    print(patient_email)

    send_mail(

        "Appointment Approved",

        f"""
Hello,

Your appointment with
Dr. {doctor_name}

has been approved.

Thank you.
Hospital Team
        """,

        "patilyash3160@gmail.com",

        [patient_email],

        fail_silently=False

    )

    return "Done"