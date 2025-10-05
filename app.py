from flask import Flask, jsonify, request
import datetime

# Initialize the Flask application
app = Flask(__name__)

# --- MOCK DATABASE (Replace this with a real database) ---
# Simulating patient records and a list of doctors
PATIENTS_DB = {
    "P1001": {
        "name": "Alice Johnson",
        "dob": "1990-05-15",
        "allergies": ["Penicillin"],
        "history": ["Flu (2020)", "Broken arm (2015)"],
    },
    "P1002": {
        "name": "Bob Smith",
        "dob": "1985-11-20",
        "allergies": ["None"],
        "history": ["Asthma"],
    },
}

DOCTORS_DB = [
    {"id": "D201", "name": "Dr. Emily Carter", "specialty": "Cardiology"},
    {"id": "D202", "name": "Dr. John Lee", "specialty": "General Practice"},
    {"id": "D203", "name": "Dr. Sarah Chen", "specialty": "Dermatology"},
]

APPOINTMENTS_DB = []

# --- HEALTHCARE ASSISTANCE LOGIC (Simulated) ---

def basic_symptom_triage(symptoms):
    """
    A simple function to simulate symptom checking and provide a recommendation.
    In a real app, this would integrate with a clinical rules engine or an AI model.
    """
    symptoms_text = " ".join(symptoms).lower()
    
    # Simple rule-based checking
    if any(keyword in symptoms_text for keyword in ["chest pain", "severe difficulty breathing", "sudden numbness"]):
        return {
            "urgency": "Emergency",
            "recommendation": "Call emergency services immediately or go to the nearest ER.",
            "code": 500
        }
    elif any(keyword in symptoms_text for keyword in ["fever", "sore throat", "nausea"]):
        return {
            "urgency": "Standard",
            "recommendation": "Book an appointment with a General Practitioner within 1-2 days.",
            "code": 200
        }
    else:
        return {
            "urgency": "Low",
            "recommendation": "Rest, monitor symptoms, and consider an over-the-counter remedy.",
            "code": 100
        }

# --- API ROUTES ---

@app.route('/api/patients/<patient_id>', methods=['GET'])
def get_patient_details(patient_id):
    """Retrieves basic details for a specific patient."""
    patient = PATIENTS_DB.get(patient_id)
    if patient:
        return jsonify(patient), 200
    return jsonify({"error": "Patient not found"}), 404

@app.route('/api/symptom-check', methods=['POST'])
def symptom_check():
    """Accepts a list of symptoms and returns a recommendation."""
    data = request.get_json()
    if not data or 'symptoms' not in data or not isinstance(data['symptoms'], list):
        return jsonify({"error": "Invalid input. Please provide a 'symptoms' list."}), 400
    
    # Perform the simulated triage
    result = basic_symptom_triage(data['symptoms'])
    
    return jsonify({
        "status": "success",
        "symptoms_submitted": data['symptoms'],
        "triage_result": result
    }), 200

@app.route('/api/appointments', methods=['POST'])
def book_appointment():
    """Allows booking a new appointment."""
    data = request.get_json()
    required_fields = ['patient_id', 'doctor_id', 'datetime']
    
    if not all(field in data for field in required_fields):
        return jsonify({"error": f"Missing required fields: {', '.join(required_fields)}"}), 400
    
    # Simple validation and storage
    if data['patient_id'] not in PATIENTS_DB:
         return jsonify({"error": "Invalid patient ID."}), 404
         
    new_appointment = {
        "id": len(APPOINTMENTS_DB) + 1,
        "patient_id": data['patient_id'],
        "doctor_id": data['doctor_id'],
        "datetime": data['datetime'],
        "status": "Scheduled",
        "booked_at": datetime.datetime.now().isoformat()
    }
    
    APPOINTMENTS_DB.append(new_appointment)
    
    return jsonify({
        "status": "success", 
        "message": "Appointment booked successfully.",
        "appointment": new_appointment
    }), 201 # 201 Created

# --- RUNNING THE SERVER ---

if __name__ == '__main__':
    # Run the app on the default host (127.0.0.1) and port (5000)
    app.run(debug=True)