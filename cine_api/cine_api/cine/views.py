from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import shows, reservations
from .serializers import reservationSerializer, showSerializer
from .permissions import IsAdminOrReadOnly

class showsViewSet(viewsets.ModelViewSet):
    queryset = shows.objects.all().order_by("id")
    serializer_class = showSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["movie_title","room","price","available_seats"]
    ordering_fields = ["id", "nombre"]

class reservationsViewSet(viewsets.ModelViewSet):
    queryset = reservations.objects.select_related("show").all().order_by("-id")
    serializer_class = reservationSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["show"]
    search_fields = [ "show", "customer_name", "seats", "status", "created_at", "status"]
    ordering_fields = ["id", "shows_movie_title", "show", "customer_name", "seats", "status", "created_at", "status"]

    def get_queryset(self):
        qs = super().get_queryset()
        seats_min = self.request.query_params.get("seats_min")
        seats_max = self.request.query_params.get("seats_max")
        if seats_min:
            qs = qs.filter(seats__gte=int(seats_min))
        if seats_max:
            qs = qs.filter(seats__lte=int(seats_max))
        return qs

    def get_permissions(self):
        # Público: SOLO listar
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()