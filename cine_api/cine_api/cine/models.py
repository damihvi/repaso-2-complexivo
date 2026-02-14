from django.db import models

class shows(models.Model):
    movie_title = models.CharField(max_length=120, unique=True, null = False)
    room = models.CharField(max_length=20, null = False)
    price = models.DecimalField(max_digits=10,decimal_places=2, null = False)
    available_seats = models.IntegerField(null=False, blank=True)
    def __str__(self):
        return self.movie_title

class reservations(models.Model):
    
    show = models.ForeignKey(shows, on_delete=models.PROTECT, related_name="shows")
    customer_name = models.CharField(max_length=120, null = False)
    seats = models.IntegerField(null = False)
    status = models.CharField(max_length=20, null = False)
    created_at = models.DateTimeField(auto_now_add=True, null = False)


    def __str__(self):
        return f"{self.shows.movie_title} {self.show} ({self.status})"