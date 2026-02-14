from rest_framework import serializers
from .models import shows, reservations

class showSerializer(serializers.ModelSerializer):
    class Meta:
        model = shows
        fields = ["id", "movie_title","room","price","available_seats"]

class reservationSerializer(serializers.ModelSerializer):
    shows_movie_title = serializers.CharField(source="shows.movie_title", read_only=True)

    class Meta:
        model = reservations
        fields = ["id","shows_movie_title", "show", "customer_name", "seats", "status", "created_at", "status"]