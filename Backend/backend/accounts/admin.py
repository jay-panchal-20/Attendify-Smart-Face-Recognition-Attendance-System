from django.contrib import admin
from .models import User,UserImage,Admin

# Register your models here.
admin.site.register(User)
admin.site.register(UserImage)
admin.site.register(Admin)