from django.urls import path
from .views import get_user,add_user,login_user,get_user_by_username,upload_image,fetch_image,delete_user,get_admins,delete_admin,add_admin

urlpatterns = [
    path('users/',get_user, name = 'get_user'),
    path('register/',add_user, name = 'add_user'),
    path('login/',login_user, name = 'login_user'),
    path('getuser/',get_user_by_username,name = 'get_user_by_username'),
    path('uploadimage/',upload_image,name = 'upload_image'),
    path('fetch_image/',fetch_image, name = 'fetch_image'),
    path('delete_user/<int:rollno>/', delete_user, name='delete_user'),

    path('admins/',get_admins,name = 'get_admins'),
    path('register_admin/',add_admin,name = 'add_admin'),
    path('delete_admin/<str:username>/',delete_admin,name = 'delete_admin')

]