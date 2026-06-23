from django.db import models
from accounts.models import User


class Appointment(models.Model):

    STATUS_CHOICES = (

    ('pending', 'Pending'),
    ('approved', 'Approved'),
    ('rejected', 'Rejected'),
    ('completed', 'Completed')

)

    patient = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='patient_appointments'
    )

    doctor = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='doctor_appointments'
    )

    appointment_date = models.DateField()

    appointment_time = models.TimeField(
    null=True,
    blank=True
)

    notes = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    appoinment_id = models.TimeField(
        null=True,  
        blank=True

    )

    def __str__(self):

        return f"{self.patient.username} - {self.doctor.username}"