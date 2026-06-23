from rest_framework import serializers
from .models import Appointment
from schedules.models import DoctorSchedule
from datetime import datetime


class AppointmentSerializer(
    serializers.ModelSerializer
):

    doctor_name = serializers.CharField(
        source="doctor.username",
        read_only=True
    )

    patient_name = serializers.CharField(
        source="patient.username",
        read_only=True
    )

    class Meta:

        model = Appointment

        fields = "__all__"

        extra_kwargs = {

            "patient": {
                "required": False
            }

        }

    def validate(self, data):

        doctor = data.get("doctor")

        appointment_date = data.get(
            "appointment_date"
        )

        appointment_time = data.get(
            "appointment_time"
        )

        day_name = appointment_date.strftime(
            "%A"
        )

        schedule = DoctorSchedule.objects.filter(
            doctor=doctor,
            day=day_name
        ).first()

        if not schedule:

            raise serializers.ValidationError(
                "Doctor not available on this day."
            )

        if not (
            schedule.start_time
            <=
            appointment_time
            <=
            schedule.end_time
        ):

            raise serializers.ValidationError(
                f"Doctor available only between "
                f"{schedule.start_time} and "
                f"{schedule.end_time}"
            )

        return data