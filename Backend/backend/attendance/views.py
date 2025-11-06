from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import cv2
from deepface import DeepFace
import os
import csv
from datetime import datetime
import pandas as pd
from rest_framework.decorators import api_view,parser_classes
from rest_framework.response import Response
import glob
from accounts.views import User
    

# Create your views here.

@api_view(['POST'])
def take_attendance(request):
    name= []
    frame_count = 0
    
    # Load face detector
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')

    # Start webcam
    cap = cv2.VideoCapture(0)

    print("🔍 Starting face recognition...")

    while True:
        ret, frame = cap.read()
        if not ret:
            print("❌ Failed to grab frame")
            break
        frame_count += 1

        # if frame_count % 10 == 0:
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        # Detect faces
        faces = face_cascade.detectMultiScale(gray, 1.3, 5)

        for (x, y, w, h) in faces:
            face_img = frame[y:y+h, x:x+w]

            # Save face as temp image
            cv2.imwrite("temp.jpg", face_img)

            try:
                result = DeepFace.find(img_path="temp.jpg", db_path="media/", enforce_detection=False)
                if len(result[0]) > 0:
                    identity_path = result[0].iloc[0]['identity']
                    person_name = os.path.basename(os.path.dirname(identity_path))
                else:
                    person_name = 'Unknown'
            except:
                person_name = "Error"

            name.append(person_name)

            # Draw rectangle and label
            cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
            cv2.putText(frame, person_name, (x, y-10), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (36,255,12), 2)

        cv2.imshow("Face Recognition", frame)

        # Press 'q' to quit
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Clean up
    cap.release()
    cv2.destroyAllWindows()

    # Writing csv file

    csv_file_path = f"csv_files/{datetime.now().strftime('%Y-%m-%d')}.csv"
    # date = '2025-08-11'
    # csv_file_path = f"csv_files/{date}.csv"

    
    all_usernames = list(
        User.objects.filter(role='student').values_list('username', flat=True)
    )
    present_usernames = list(set(name))
    
    with open(csv_file_path, mode="a", newline="") as file:
        writer = csv.writer(file)
        for person in all_usernames:
            now = datetime.now()
            rollno = User.objects.filter(username=person).values_list('rollno', flat=True).first()
            status = 'Present' if person in present_usernames else 'Absent'
            time = now.strftime("%H:%M:%S") if person in present_usernames else '--'
            writer.writerow([rollno,person, now.strftime("%Y-%m-%d"), time, status])
    

    print(name)
    return Response({'usernames':list(set(name))})


@api_view(['POST'])
def get_attendance_history(request):
    username = request.data.get('username')
    date = request.data.get('date')
    status = request.data.get('status')

    folder_path = "csv_files/"
    # all_file = os.listdir(folder_path)
    all_files = glob.glob(os.path.join(folder_path, "*.csv"))

    df_list = []
    for file in all_files:
        df = pd.read_csv(file, header=None, names=['rollno',"username", "date", "time",'status'])
        df_list.append(df)

    if not df_list:
        return Response({"attendance": []})

    full_df = pd.concat(df_list, ignore_index=True)

    # Filter by username
    user_df = full_df[full_df['username'] == username]

    # Sort by date (convert if needed)
    user_df['date'] = pd.to_datetime(user_df['date'], errors='coerce').dt.strftime('%Y-%m-%d')
    user_df = user_df.sort_values(by=["date"], ascending=False)

    # ✅ Calculate summary
    present_count = (user_df['status'].str.lower() == 'present').sum()
    absent_count = (user_df['status'].str.lower() == 'absent').sum()
    total = present_count+absent_count

    if status:
        user_df = user_df[user_df['status'].str.lower() == status.lower()]

    if date:
        user_df = user_df[user_df['date'] == date]
    
    user_df = user_df.drop_duplicates(subset=['date'], keep='last')
    attendance_data = user_df.to_dict(orient="records")
    
    # # ✅ Calculate summary
    # present_count = (user_df['status'].str.lower() == 'present').sum()
    # absent_count = (user_df['status'].str.lower() == 'absent').sum()
    # total = present_count+absent_count

    if total > 0:
        present_percentage = round(float(present_count / total * 100), 2)
        absent_percentage = round(float(absent_count / total * 100), 2)
    else:
        present_percentage = 0.0
        absent_percentage = 0.0

    return Response({
        "attendance": attendance_data,
        "summary": {"present": int(present_count), "absent": int(absent_count),
                    'present_percentage':present_percentage,
                    'absent_percentage':absent_percentage}
    })


@api_view(["POST"])
def attendance_report(request):
    username = request.data.get('username')
    date = request.data.get('date')
    status = request.data.get('status')
    rollno = request.data.get('rollno')
    
    folder_path = "csv_files/"
    all_files = glob.glob(os.path.join(folder_path, "*.csv"))

    df_list = []
    for file in all_files:
        df = pd.read_csv(file, header=None, names=['rollno', "username", "date", "time", 'status'])
        df_list.append(df)

    if not df_list:
        return Response({"attendance": []})

    # Combine all CSVs into one DataFrame
    full_df = pd.concat(df_list, ignore_index=True)

    # Convert date column to proper format
    full_df['date'] = pd.to_datetime(full_df['date'], errors='coerce').dt.strftime('%Y-%m-%d')

    # If no filters, set date to today
    if not any([username, date, status, rollno]):
        date = datetime.now().strftime("%Y-%m-%d")

    # Apply filters if provided
    if username:
        full_df = full_df[full_df['username'] == username]

    if rollno:
        full_df = full_df[full_df['rollno'].astype(str) == str(rollno)]

    if status:
        full_df = full_df[full_df['status'].str.lower() == status.lower()]

    if date:
        full_df = full_df[full_df['date'] == date]

    # Sort by date (latest first)
    full_df = full_df.sort_values(by=["date",], ascending=False)

    full_df = full_df.drop_duplicates(subset=['username', 'date'], keep='last')
    attendance_data = full_df.to_dict(orient="records")
    return Response({"attendance": attendance_data})