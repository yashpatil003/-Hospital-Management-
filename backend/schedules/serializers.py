from rest_framework import serializers
from .models import DoctorSchedule


class DoctorScheduleSerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = DoctorSchedule

        fields = "__all__"

        extra_kwargs = {

            "doctor": {

                "required": False

            }

        }