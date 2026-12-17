from rest_framework import generics
from rest_framework.throttling import AnonRateThrottle
from .models import Message
from .serializers import MessageSerializer


class ContactRateThrottle(AnonRateThrottle):
    scope = "contact"


class MessageCreateView(generics.CreateAPIView):
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    throttle_classes = [ContactRateThrottle]
