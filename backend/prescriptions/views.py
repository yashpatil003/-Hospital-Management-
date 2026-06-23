from django.http import HttpResponse

from reportlab.pdfgen import canvas

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from .models import Prescription
from .serializers import PrescriptionSerializer


class PrescriptionCreateView(
    generics.CreateAPIView
):

    queryset = Prescription.objects.all()

    serializer_class = PrescriptionSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def perform_create(
        self,
        serializer
    ):

        serializer.save(
            doctor=self.request.user
        )


class PrescriptionListView(
    generics.ListAPIView
):

    serializer_class = PrescriptionSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Prescription.objects.filter(
            patient=self.request.user
        )


class PrescriptionPDFView(
    APIView
):

    # Authentication removed temporarily
    permission_classes = []

    def get(
        self,
        request,
        pk
    ):

        prescription = Prescription.objects.get(
            id=pk
        )

        response = HttpResponse(
            content_type="application/pdf"
        )

        response[
            "Content-Disposition"
        ] = f'attachment; filename="prescription_{pk}.pdf"'

        p = canvas.Canvas(response)

        p.setTitle(
            f"Prescription {pk}"
        )

        p.setFont(
            "Helvetica-Bold",
            18
        )

        p.drawString(
            100,
            800,
            "Hospital Management System"
        )

        p.line(
            100,
            790,
            500,
            790
        )

        p.setFont(
            "Helvetica",
            12
        )

        p.drawString(
            100,
            760,
            f"Prescription ID: {prescription.id}"
        )

        p.drawString(
            100,
            730,
            f"Doctor: {prescription.doctor.username}"
        )

        p.drawString(
            100,
            700,
            f"Patient: {prescription.patient.username}"
        )

        p.drawString(
            100,
            670,
            f"Date: {prescription.created_at.strftime('%d-%m-%Y')}"
        )

        p.drawString(
            100,
            620,
            "Medicines:"
        )

        p.drawString(
            120,
            600,
            str(prescription.medicines)
        )

        p.drawString(
            100,
            550,
            "Notes:"
        )

        p.drawString(
            120,
            530,
            str(prescription.notes or "N/A")
        )

        p.drawString(
            100,
            450,
            "Doctor Signature: __________________"
        )

        p.save()

        return response