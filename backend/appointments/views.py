from rest_framework import generics, status
from accounts.permissions import IsDoctor
from rest_framework.response import Response
from prescriptions.models import Prescription
from rest_framework.permissions import IsAuthenticated
from accounts.permissions import (
    IsDoctor,
    IsPatient
)
from rest_framework.views import APIView

from .tasks import send_appointment_email
from .models import Appointment
from .serializers import AppointmentSerializer


class AppointmentListCreateView(
    generics.ListCreateAPIView
):

    queryset = Appointment.objects.all()

    serializer_class = AppointmentSerializer

    permission_classes = [
        IsDoctor | IsPatient
    ]

    def perform_create(
        self,
        serializer
    ):

        serializer.save(
            patient=self.request.user
        )



class DoctorAppointmentsView(
    APIView
):

    permission_classes = [
        IsDoctor
    ]

    def get(
        self,
        request
    ):

        appointments = Appointment.objects.filter(
            doctor=request.user
        )

        serializer = AppointmentSerializer(

            appointments,

            many=True

        )

        return Response(
            serializer.data
        )



class UpdateAppointmentStatusView(
    APIView
):

    permission_classes = [
        IsDoctor
    ]

    def post(
        self,
        request,
        pk
    ):

        appointment = Appointment.objects.get(
            id=pk
        )

        appointment.status = request.data.get(
            "status"
        )

        appointment.save()


        if(
            appointment.status
            ==
            "approved"
        ):

            send_appointment_email.delay(

                appointment.patient.email,

                appointment.doctor.username

            )


        return Response({

            "message":
            "updated"

        })



class DashboardStatsView(
    APIView
):

    permission_classes = [
        IsAuthenticated
    ]

    def get(
        self,
        request
    ):

        appointments = Appointment.objects.filter(
            patient=request.user
        )

        return Response({

            "total":
            appointments.count(),

            "pending":
            appointments.filter(
                status="pending"
            ).count(),

            "approved":
            appointments.filter(
                status="approved"
            ).count(),

            "rejected":
            appointments.filter(
                status="rejected"
            ).count()

        })
    

class MedicalHistoryView(
    APIView
):

    permission_classes = [IsAuthenticated]

    def get(
        self,
        request
    ):

        appointments = Appointment.objects.filter(
            patient=request.user
        )

        prescriptions = Prescription.objects.filter(
            patient=request.user
        )

        return Response({

            "total_appointments":
            appointments.count(),

            "approved":
            appointments.filter(
                status="approved"
            ).count(),

            "pending":
            appointments.filter(
                status="pending"
            ).count(),

            "rejected":
            appointments.filter(
                status="rejected"
            ).count(),

            "prescriptions":
            prescriptions.count()

        })