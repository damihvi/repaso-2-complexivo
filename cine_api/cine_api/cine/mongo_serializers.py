from rest_framework import serializers

class movie_catalogSerializer(serializers.Serializer):
    movie_title = serializers.CharField(max_length=120)
    genre  = serializers.CharField(required=False, allow_blank=True)
    duration_min = serializers.IntegerField(required=False)
    rating = serializers.CharField(required=False)
    is_active = serializers.BooleanField(default=True)

class reservation_eventsSerializer(serializers.Serializer):
    reservation_id = serializers.IntegerField()        # ID de Vehiculo (Postgres)
    reservation_event_id = serializers.CharField()       # ObjectId (string) de service_types
    event_type = serializers.CharField(max_length=120)    # Ej: 2026-02-04
    source  = serializers.CharField(max_length=60,required=False)
    note  = serializers.FloatField(required=False)
    created_at = serializers.DateTimeField()