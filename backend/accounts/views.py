from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes


@api_view(['GET'])
def test(request):

    return Response({
        "message": "API Working"
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):

    user = request.user

    return Response({

        "username": user.username,
        "email": user.email,
        "role": user.role

    })

from .models import User


@api_view(['GET'])
def doctors(request):

    doctors = User.objects.filter(
        role='doctor'
    ).values(
        'id',
        'username'
    )

    return Response(
        doctors
    )


from rest_framework import generics
from .serializers import RegisterSerializer
from .models import User


class RegisterView(

generics.CreateAPIView

):

    queryset=User.objects.all()

    serializer_class=RegisterSerializer