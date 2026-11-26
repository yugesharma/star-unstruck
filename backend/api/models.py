from django.db import models
from django.contrib.auth.models import User
from django.dispatch import receiver
from django.db.models.signals import post_save

class Profile(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    travel_id=models.CharField(max_length=100, blank=True)

class Location(models.Model):
    name=models.CharField(max_length=255)
    type=models.CharField(max_length=255)

class Ticket(models.Model):
    dep=models.ForeignKey(Location,on_delete=models.SET_DEFAULT, default="unavailable",related_name="departure_location")
    arr=models.ForeignKey(Location,on_delete=models.SET_DEFAULT, default="unavailable",related_name="arrival_location")
    dateOfDep=models.DateTimeField()
    traveler=models.ForeignKey(Profile, on_delete=models.CASCADE)

