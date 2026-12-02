from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from rest_framework.parsers import JSONParser
from django.views.decorators.csrf import csrf_exempt
from .models import Location,Ticket, Profile
from .serializers import LocationSerializer,TicketSerializer, ProfileSerializer, UserSerializer, LoginSerializer
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.sessions.models import Session
from django.views.decorators.csrf import ensure_csrf_cookie

@csrf_exempt
def location_list(request):
    if request.method=="GET":
        locations=Location.objects.all()
        serializer=LocationSerializer(locations,many=True)
        return JsonResponse(serializer.data, safe=False)
    
    elif request.method=="POST":
        data=JSONParser().parse(request)
        serializer=LocationSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return JsonResponse(serializer.data, status=201)
        return JsonResponse(serializer.errors, status=400)

def profile(request):
    if request.method=="GET":
        if request.user.is_authenticated:
            profile=Profile.objects.filter(user=request.user)
            serializer=ProfileSerializer(profile)
            return JsonResponse(serializer.data)
        else:
            return JsonResponse({"error":"Not logged in"}, status=400)

    if request.method=="POST":
        data=JSONParser().parse(request)
        print(data)
        serializer=ProfileSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return JsonResponse(serializer.data,status=201)
        return JsonResponse(serializer.errors, status=400)

def userLogin(request):
    data=JSONParser().parse(request)
    serializer=LoginSerializer(data=data)
    if serializer.is_valid():
        user=authenticate(request,username=serializer.validated_data['username'],password=serializer.validated_data['password'])

        if user is not None:
            login(request,user)
            userSerializer=UserSerializer
            return JsonResponse({'user':userSerializer(request.user).data},status=200)
        else:
            return JsonResponse({"error":"Incorrect credentials"}, status=401)

    return JsonResponse(serializer.errors, status=400)

def userLogout(request):
    if request.method=="POST":
        if request.user.is_authenticated:
            logout(request)
            return JsonResponse({'alert':"Logged out"},status=200)
        return JsonResponse({'alert':"User not logged in"},status=200)
    else:
        return JsonResponse({'error':"Invalid request"},status=405)

@ensure_csrf_cookie
def me(request):
    if request.user.is_authenticated:
        serializer=UserSerializer
        return JsonResponse({"user":serializer(request.user).data})
    else:
        return JsonResponse({"user":None}, status=200)
