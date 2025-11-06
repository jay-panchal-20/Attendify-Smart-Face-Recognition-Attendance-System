from django.urls import path,include
from .views import take_attendance,get_attendance_history,attendance_report

urlpatterns =[
    path('take_attendance/',take_attendance,name = 'take_attendance'),
    path('get_attendance_history/',get_attendance_history,name = 'get_attendance_history'),
    path('attendance_report/',attendance_report,name='attendance_report'),
    
]