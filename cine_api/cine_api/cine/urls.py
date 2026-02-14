from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import showsViewSet, reservationsViewSet
from .movie_catalog_views import movie_catalog_list_create, movie_catalog_detail
from .reservation_events_views import reservation_events_list_create, reservation_events_detail

router = DefaultRouter()
router.register(r"shows", showsViewSet, basename="shows")
router.register(r"reservations", reservationsViewSet, basename="reservations")

urlpatterns = [
    # Mongo
    path("movie_catalog/", movie_catalog_list_create),
    path("movie_catalog//", movie_catalog_detail),
    path("reservation_events/", reservation_events_list_create),
    path("vehicle-reservation_events//", reservation_events_detail),
]

urlpatterns += router.urls