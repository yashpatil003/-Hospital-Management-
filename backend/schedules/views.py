from rest_framework import generics
from accounts.permissions import IsDoctor

from .models import DoctorSchedule
from .serializers import DoctorScheduleSerializer


class DoctorScheduleCreateView(
    generics.ListCreateAPIView
):

    serializer_class = DoctorScheduleSerializer

    permission_classes = [
        IsDoctor
    ]

    def get_queryset(self):

        return DoctorSchedule.objects.filter(
            doctor=self.request.user
        )

    def perform_create(
        self,
        serializer
    ):

        serializer.save(
            doctor=self.request.user
        )