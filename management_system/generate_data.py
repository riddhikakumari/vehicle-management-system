import json
import random
from datetime import date, timedelta
from pathlib import Path


# ============================================================
# CONFIGURATION
# ============================================================

TOTAL_VEHICLES = 600


# ============================================================
# SAMPLE DATA
# ============================================================

first_names = [
    "Riddhika", "Rahul", "Sneha", "Aman", "Priya",
    "Arjun", "Ananya", "Rohan", "Neha", "Sourav",
    "Puja", "Abhishek", "Karan", "Piyali", "Sayan",
    "Amit", "Shreya", "Raj", "Tanya", "Vivek",
    "Ishani", "Aditya", "Riya", "Rohit", "Swati",
    "Akash", "Nisha", "Siddharth", "Moumita", "Debashis",
    "Soham", "Payel", "Aniket", "Kritika", "Subhajit"
]

last_names = [
    "Kumari", "Das", "Roy", "Dutta", "Ghosh",
    "Bose", "Banerjee", "Mukherjee", "Chatterjee",
    "Sarkar", "Sen", "Paul", "Mandal", "Saha",
    "Ganguly", "Barman", "Mitra", "Datta"
]

vehicle_types = [
    "Car",
    "Bike",
    "Scooter",
    "Auto",
    "Truck",
    "Bus",
    "Van"
]

cities = [
    "Kolkata",
    "Howrah",
    "Salt Lake",
    "Durgapur",
    "Asansol",
    "Siliguri",
    "Kharagpur",
    "Bardhaman",
    "Barrackpore",
    "Serampore"
]

areas = [
    "New Town",
    "Behala",
    "Garia",
    "Dum Dum",
    "Jadavpur",
    "Park Street",
    "Rajarhat",
    "Tollygunge",
    "Lake Town",
    "Kasba",
    "Baguiati",
    "Shyambazar"
]

statuses = [
    "Active",
    "Active",
    "Active",
    "Active",
    "Inactive"
]


# ============================================================
# CREATE OWNERS
# ============================================================

owners = []

for i in range(300):

    first_name = random.choice(first_names)
    last_name = random.choice(last_names)

    owner_name = f"{first_name} {last_name}"

    phone = "9" + "".join(
        random.choices("0123456789", k=9)
    )

    city = random.choice(cities)
    area = random.choice(areas)

    address = f"{area}, {city}, West Bengal"

    owners.append({
        "ownerName": owner_name,
        "phone": phone,
        "address": address
    })


# ============================================================
# VEHICLE NUMBER GENERATOR
# ============================================================

used_vehicle_numbers = set()


def generate_vehicle_number():

    while True:

        district = random.randint(1, 99)

        letters = "".join(
            random.choices("ABCDEFGHIJKLMNOPQRSTUVWXYZ", k=2)
        )

        number = random.randint(1000, 9999)

        vehicle_number = (
            f"WB{district:02d}"
            f"{letters}"
            f"{number}"
        )

        if vehicle_number not in used_vehicle_numbers:

            used_vehicle_numbers.add(vehicle_number)

            return vehicle_number


# ============================================================
# DATE GENERATOR
# ============================================================

start_date = date(2022, 1, 1)
end_date = date(2026, 8, 15)

date_range = (end_date - start_date).days


def generate_registration_date():

    random_days = random.randint(
        0,
        date_range
    )

    registration_date = (
        start_date +
        timedelta(days=random_days)
    )

    return registration_date.isoformat()


# ============================================================
# GENERATE VEHICLES
# ============================================================

vehicles = []


for vehicle_id in range(1, TOTAL_VEHICLES + 1):

    # Randomly select an owner.
    # Since owners can appear multiple times,
    # some owners will have multiple vehicles.

    owner = random.choice(owners)

    vehicle = {

        "id": vehicle_id,

        "ownerName": owner["ownerName"],

        "phone": owner["phone"],

        "vehicleType": random.choice(
            vehicle_types
        ),

        "vehicleNumber": generate_vehicle_number(),

        "address": owner["address"],

        "registrationDate":
            generate_registration_date(),

        "status": random.choice(statuses)
    }

    vehicles.append(vehicle)


# ============================================================
# MAKE SURE YOUR ORIGINAL TEST OWNER HAS MULTIPLE VEHICLES
# ============================================================

vehicles[0] = {
    "id": 1,
    "ownerName": "Riddhika Kumari",
    "phone": "9876543210",
    "vehicleType": "Car",
    "vehicleNumber": "WB12AB1234",
    "address": "Garia, Kolkata, West Bengal",
    "registrationDate": "2026-01-15",
    "status": "Active"
}

vehicles[1] = {
    "id": 2,
    "ownerName": "Riddhika Kumari",
    "phone": "9876543210",
    "vehicleType": "Bike",
    "vehicleNumber": "WB20CD5678",
    "address": "Garia, Kolkata, West Bengal",
    "registrationDate": "2026-02-10",
    "status": "Active"
}

vehicles[2] = {
    "id": 3,
    "ownerName": "Riddhika Kumari",
    "phone": "9876543210",
    "vehicleType": "Scooter",
    "vehicleNumber": "WB06EF9012",
    "address": "Garia, Kolkata, West Bengal",
    "registrationDate": "2026-03-05",
    "status": "Active"
}


# ============================================================
# SAVE TO REACT DATA FOLDER
# ============================================================

output_path = Path("src/data/vehicles.json")

with open(
    output_path,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        vehicles,
        file,
        indent=2,
        ensure_ascii=False
    )


# ============================================================
# RESULT
# ============================================================

print("=" * 50)
print("VEHICLE DATA GENERATED SUCCESSFULLY")
print("=" * 50)

print(f"Total vehicles: {len(vehicles)}")
print(f"Output file: {output_path}")

print("=" * 50)