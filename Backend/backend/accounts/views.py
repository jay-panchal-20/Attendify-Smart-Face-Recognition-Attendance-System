from django.shortcuts import render

# Create your views here.

from rest_framework.decorators import api_view,parser_classes
from rest_framework.response import Response
from rest_framework import status
from .models import User,UserImage,Admin
from .serializer import UserSerializer,UserImageSerializer,AdminSerializer
from rest_framework.parsers import MultiPartParser, FormParser

@api_view(['GET'])
def get_user(request):
    users = User.objects.all().order_by('rollno')
    serializedData = UserSerializer(users, many = True).data
    return Response(serializedData)

@api_view(['GET'])
def get_admins(request):
    admins = Admin.objects.all()
    serializedData = AdminSerializer(admins, many=True).data
    return Response(serializedData)

@api_view(['POST'])
def add_user(request):
    print("Received data:", request.data) 
    data = request.data.copy()

    try:
        name_part = data.get('name', '').split(' ')[0]
        birth_part = data.get('birthDate', '').replace('/', '')[:4]
        data['username'] = name_part+"@"+ birth_part
    except Exception as e:
        return Response({'error': f'Invalid data format: {str(e)}'}, status=status.HTTP_400_BAD_REQUEST)
    
    serializer = UserSerializer(data = data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = status.HTTP_201_CREATED)
    return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def add_admin(request):
    print("Received data:", request.data) 
    data = request.data.copy()

    try:
        name_part = data.get('name', '').split(' ')[0]
        birth_part = data.get('birthDate', '').replace('/', '')[:4]
        data['username'] = name_part+"@"+ birth_part
    except Exception as e:
        return Response({'error': f'Invalid data format: {str(e)}'}, status=status.HTTP_400_BAD_REQUEST)
    
    serializer = AdminSerializer(data = data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = status.HTTP_201_CREATED)
    return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def login_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    rollno = request.data.get('rollno')

    try:
        if rollno:
            user = User.objects.get(username=username, password=password,rollno=rollno)
            return Response({"message": "Login successful", "username": username,'rollno':rollno,'role':user.role}, status=status.HTTP_200_OK)
        else:
            admin = Admin.objects.get(username=username, password=password)
            return Response({"message": "Login successful", "username": admin.username,'role':admin.role}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
    


@api_view(['POST'])
def get_user_by_username(request):
    username = request.data.get('username')

    # Try User first
    try:
        user = User.objects.get(username=username)
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        pass  # Continue to check Admin

    # Try Admin next
    try:
        admin = Admin.objects.get(username=username)
        serializer = AdminSerializer(admin)  # You’ll need an AdminSerializer
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Admin.DoesNotExist:
        return Response({"error": "Invalid username"}, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def upload_image(request):
    username = request.data.get('username')
    image = request.FILES.get('image')

    if not username or not image:
        return Response({"error": "Username and image are required"}, status=400)

    user = UserImage.objects.create(username=username, image=image)
    return Response({"message": "image uploaded"})



@api_view(['POST'])
def fetch_image(request):
    username = request.data.get('username')
    image = UserImage.objects.filter(username = username).first()

    if not image:
        return Response({'error': 'User image not found'}, status=404)
    image_url = image.image.url  
    return Response({'image_url': request.build_absolute_uri(image_url)})


@api_view(['DELETE'])
def delete_user(request, rollno):
    try:
        user = User.objects.get(rollno=rollno)
        username = user.username
        
        # Delete UserImage if exists
        UserImage.objects.filter(username=username).delete()
        
        # Delete User
        user.delete()
        
        return Response({'message': 'User deleted successfully'}, status=status.HTTP_200_OK)
    
    except User.DoesNotExist:
        return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
    

@api_view(['DELETE'])
def delete_admin(request, username):
    try:
        admin = Admin.objects.get(username=username)
        username = admin.username
        
        # Delete UserImage if exists
        UserImage.objects.filter(username=username).delete()
        
        # Delete User
        admin.delete()
        
        return Response({'message': 'Admin deleted successfully'}, status=status.HTTP_200_OK)
    
    except Admin.DoesNotExist:
        return Response({'error': 'Admin not found'}, status=status.HTTP_404_NOT_FOUND)