from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Profile, Location, Ticket

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["id","username","email","password"]
        extra_kwargs={"password":{"write_only":True}}

class LoginSerializer(serializers.Serializer):
    username=serializers.CharField()
    password=serializers.CharField()    

class ProfileSerializer(serializers.ModelSerializer):
    user=UserSerializer()
    class Meta:
        model=Profile
        fields=["id","user","travel_id"]
    
    def create(self,validated_data):
        user_data=validated_data.pop('user')
        user=User.objects.create_user(**user_data)
        profile=Profile.objects.create(user=user,**validated_data)
        return profile

class LocationSerializer(serializers.ModelSerializer):
    class Meta:
        model=Location
        fields=['id','name','type']

class TicketSerializer(serializers.ModelSerializer):
    class Meta:
        model=Ticket
        fields=['id','dep','arr','dateOfDep','traveler']
        extra_kwargs={"traveler":{"read_only":True}}