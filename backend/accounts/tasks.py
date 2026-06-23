from celery import shared_task

@shared_task
def send_mail_task():
    print("Email sent successfully")