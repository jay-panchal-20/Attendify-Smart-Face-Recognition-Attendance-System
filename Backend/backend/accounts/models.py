from django.db import models

# Create your models here.

def user_directory_path(instance, filename):
    # file will be uploaded to MEDIA_ROOT/<username>/<filename>
    return f"{instance.username}/{filename}"

class User(models.Model):
    name = models.CharField(max_length=100)
    rollno = models.IntegerField(default = 0,unique=True)
    password = models.CharField(max_length=20)
    username = models.CharField(max_length=30,default='tempuser')
    role = models.CharField(max_length=10,default='student')
    def __str__(self):
        return self.name
    
class Admin(models.Model):
    name = models.CharField(max_length=100)
    password = models.CharField(max_length=20)
    username = models.CharField(max_length=30,default='tempuser')
    role = models.CharField(max_length=10,default='admin')
    def __str__(self):
        return self.name
    
class UserImage(models.Model):
    username = models.CharField(max_length=30,default='tempuser')
    image = models.ImageField(upload_to=user_directory_path)
    def __str__(self):
        return self.username