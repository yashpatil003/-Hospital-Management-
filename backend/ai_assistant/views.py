from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .services import get_ai_response


class SymptomCheckerView(APIView):

    permission_classes = [
        IsAuthenticated
    ]

    def post(self, request):

        symptoms = request.data.get(
            "symptoms"
        )

        answer = get_ai_response(
            symptoms
        )

        return Response(
            {
                "response": answer
            }
        )