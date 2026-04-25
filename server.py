from flask import Flask, request, jsonify, send_from_directory # type: ignore
from flask_cors import CORS # type: ignore
import sqlite3
import json
from datetime import datetime, timedelta
import os
from database import Database

app = Flask(__name__, static_folder='.')
CORS(app)

db = Database()

# Serve static files
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# API Routes
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = db.authenticate_user(data.get('username'), data.get('password'))
    
    if user:
        return jsonify({
            'success': True,
            'user': user
        })
    else:
        return jsonify({
            'success': False,
            'message': 'Foydalanuvchi nomi yoki parol noto\'g\'ri'
        }), 401

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    
    user_id = db.create_user(
        username=data.get('username'),
        email=data.get('email'),
        password=data.get('password'),
        first_name=data.get('firstName'),
        last_name=data.get('lastName'),
        phone=data.get('phone')
    )
    
    if user_id:
        return jsonify({
            'success': True,
            'message': 'Muvaffaqiyatli ro\'yxatdan o\'tdingiz'
        })
    else:
        return jsonify({
            'success': False,
            'message': 'Foydalanuvchi nomi yoki email allaqachon band'
        }), 400

@app.route('/api/search/routes', methods=['POST'])
def search_routes():
    data = request.json
    
    routes = db.search_routes(
        departure_city=data.get('departure'),
        arrival_city=data.get('arrival'),
        date=data.get('date')
    )
    
    return jsonify(routes)

@app.route('/api/popular/routes', methods=['GET'])
def popular_routes():
    routes = db.get_popular_routes(limit=6)
    return jsonify(routes)

@app.route('/api/cities', methods=['GET'])
def get_cities():
    cities = db.get_all_cities()
    return jsonify(cities)

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.json
    
    booking_number = db.create_booking(
        user_id=data.get('userId'),
        route_id=data.get('routeId'),
        seats=data.get('seats'),
        passenger_info=data.get('passengerInfo'),
        total_price=data.get('totalPrice'),
        payment_method=data.get('paymentMethod')
    )
    
    if booking_number:
        return jsonify({
            'success': True,
            'bookingNumber': booking_number
        })
    else:
        return jsonify({
            'success': False,
            'message': 'Bron qilishda xatolik'
        }), 400

@app.route('/api/bookings/<int:user_id>', methods=['GET'])
def get_user_bookings(user_id):
    bookings = db.get_user_bookings(user_id)
    return jsonify(bookings)

# Admin API Routes
@app.route('/api/admin/dashboard', methods=['GET'])
def admin_dashboard():
    # Check admin authorization (simplified)
    auth_header = request.headers.get('Authorization')
    
    stats = db.get_dashboard_stats()
    return jsonify(stats)

@app.route('/api/admin/bookings', methods=['GET'])
def admin_bookings():
    bookings = db.get_all_bookings()
    return jsonify(bookings)

@app.route('/api/admin/bookings/<booking_number>', methods=['PUT'])
def update_booking_status(booking_number):
    data = request.json
    success = db.update_booking_status(booking_number, data.get('status'))
    
    if success:
        return jsonify({'success': True})
    else:
        return jsonify({'success': False}), 400

@app.route('/api/settings', methods=['GET'])
def get_settings():
    settings = db.get_settings()
    return jsonify(settings)

if __name__ == '__main__':
    app.run(debug=True, port=5000)