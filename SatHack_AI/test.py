import firebase_admin
from firebase_admin import credentials, db
import random
import time

# Firebase setup
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://sathack-7d9d8-default-rtdb.firebaseio.com/'
})
ref = db.reference('sensor_values')  # Database node

# Typical Patiala weather ranges (approx)
TEMP_BASE = 14        # °C (average, can adjust)
PRESSURE_BASE = 1012  # hPa (average)
HUMIDITY_BASE = 85    # % (average)

def mock_sensor_value(base, variance):
    """Generate a value near the base with random anomaly"""
    return round(base + random.uniform(-variance, variance), 2)

while True:
    mocked_temp = mock_sensor_value(TEMP_BASE, 3)      # ±3°C
    mocked_pres = mock_sensor_value(PRESSURE_BASE, 4)  # ±4 hPa
    mocked_hum = mock_sensor_value(HUMIDITY_BASE, 10)  # ±10%

    data = {
        "temperature": mocked_temp,
        "pressure": mocked_pres,
        "humidity": mocked_hum,
        "timestamp": int(time.time())
    }

    ref.push(data)
    print(f"Pushed: {data}")

    time.sleep(5)  # Push every 5 seconds
