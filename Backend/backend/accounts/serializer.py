from rest_framework import serializers
from .models import User,UserImage,Admin

class UserSerializer(serializers.ModelSerializer):
    class Meta :
        model = User
        fields = "__all__"

class AdminSerializer(serializers.ModelSerializer):
    class Meta :
        model = Admin
        fields = "__all__"


class UserImageSerializer(serializers.ModelSerializer):
    face_image = serializers.SerializerMethodField()

    class Meta:
        model = UserImage
        fields = ['name', 'face_image']

    def get_face_image(self, obj):
        request = self.context.get('request')
        if obj.face_image:
            return request.build_absolute_uri(obj.face_image.url)
        return None