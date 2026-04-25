import sqlite3
import json
from datetime import datetime, timedelta
import bcrypt # type: ignore
from typing import List, Dict, Any, Optional

class Database:
    def __init__(self, db_path='bus_tickets.db'):
        self.db_path = db_path
        self.init_db()
    
    def get_connection(self):
        return sqlite3.connect(self.db_path)
    
    def init_db(self):
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            # Users table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    password_hash TEXT NOT NULL,
                    first_name TEXT NOT NULL,
                    last_name TEXT NOT NULL,
                    phone TEXT,
                    passport_number TEXT,
                    role TEXT DEFAULT 'user',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            
            # Buses table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS buses (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    bus_number TEXT UNIQUE NOT NULL,
                    bus_type TEXT NOT NULL,
                    total_seats INTEGER NOT NULL,
                    amenities TEXT,
                    company TEXT,
                    driver_name TEXT,
                    driver_phone TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            
            # Cities table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS cities (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT UNIQUE NOT NULL,
                    region TEXT,
                    latitude REAL,
                    longitude REAL,
                    description TEXT
                )
            ''')
            
            # Routes table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS routes (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    departure_city_id INTEGER NOT NULL,
                    arrival_city_id INTEGER NOT NULL,
                    bus_id INTEGER NOT NULL,
                    departure_time TIMESTAMP NOT NULL,
                    arrival_time TIMESTAMP NOT NULL,
                    duration_hours REAL,
                    base_price DECIMAL(10, 2) NOT NULL,
                    available_seats INTEGER NOT NULL,
                    is_active BOOLEAN DEFAULT 1,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (departure_city_id) REFERENCES cities (id),
                    FOREIGN KEY (arrival_city_id) REFERENCES cities (id),
                    FOREIGN KEY (bus_id) REFERENCES buses (id)
                )
            ''')
            
            # Bookings table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS bookings (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    booking_number TEXT UNIQUE NOT NULL,
                    user_id INTEGER NOT NULL,
                    route_id INTEGER NOT NULL,
                    seats TEXT NOT NULL,
                    passenger_info TEXT NOT NULL,
                    total_price DECIMAL(10, 2) NOT NULL,
                    payment_method TEXT NOT NULL,
                    payment_status TEXT DEFAULT 'pending',
                    booking_status TEXT DEFAULT 'confirmed',
                    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users (id),
                    FOREIGN KEY (route_id) REFERENCES routes (id)
                )
            ''')
            
            # Payments table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS payments (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    booking_id INTEGER NOT NULL,
                    amount DECIMAL(10, 2) NOT NULL,
                    method TEXT NOT NULL,
                    transaction_id TEXT,
                    status TEXT DEFAULT 'pending',
                    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (booking_id) REFERENCES bookings (id)
                )
            ''')
            
            # Admin settings table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS settings (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    key TEXT UNIQUE NOT NULL,
                    value TEXT NOT NULL,
                    description TEXT
                )
            ''')
            
            conn.commit()
    
    def insert_sample_data(self):
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            # Insert default admin user
            admin_password = self.hash_password('admin123')
            cursor.execute('''
                INSERT OR IGNORE INTO users (username, email, password_hash, first_name, last_name, phone, role)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', ('admin', 'admin@uzbus.uz', admin_password, 'Admin', 'User', '+998901234567', 'admin'))
            
            # Insert cities (Uzbekistan regions)
            cities = [
                ('Toshkent', 'Toshkent shahri', 41.2995, 69.2401, 'Poytaxt shahri'),
                ('Samarqand', 'Samarqand viloyati', 39.6270, 66.9750, 'Moviy gumbazlar shahri'),
                ('Buxoro', 'Buxoro viloyati', 39.7681, 64.4556, 'Qadimiy madaniyat markazi'),
                ('Xiva', 'Xorazm viloyati', 41.3783, 60.3620, 'Tarixiy shahar'),
                ('Urganch', 'Xorazm viloyati', 41.5500, 60.6333, 'Xorazm viloyati markazi'),
                ('Nukus', 'Qoraqalpogʻiston', 42.4531, 59.6103, 'Qoraqalpogʻiston poytaxti'),
                ('Andijon', 'Andijon viloyati', 40.7833, 72.3333, 'Fargʻona vodiysi'),
                ('Fargʻona', 'Fargʻona viloyati', 40.3864, 71.7864, 'Fargʻona viloyati markazi'),
                ('Namangan', 'Namangan viloyati', 40.9983, 71.6726, 'Namangan viloyati markazi'),
                ('Qarshi', 'Qashqadaryo viloyati', 38.8667, 65.8000, 'Qashqadaryo viloyati markazi'),
                ('Termiz', 'Surxondaryo viloyati', 37.2249, 67.2785, 'Surxondaryo viloyati markazi'),
                ('Guliston', 'Sirdaryo viloyati', 40.4897, 68.7842, 'Sirdaryo viloyati markazi'),
                ('Jizzax', 'Jizzax viloyati', 40.1158, 67.8422, 'Jizzax viloyati markazi'),
                ('Navoiy', 'Navoiy viloyati', 40.0844, 65.3792, 'Navoiy viloyati markazi'),
                ('Chirchiq', 'Toshkent viloyati', 41.4689, 69.5822, 'Sanoat shahri')
            ]
            
            cursor.executemany('''
                INSERT OR IGNORE INTO cities (name, region, latitude, longitude, description)
                VALUES (?, ?, ?, ?, ?)
            ''', cities)
            
            # Insert buses
            buses = [
                ('BUS001', 'Luxury', 40, 'WiFi, Air Condition, TV, USB Charger, Refreshments', 'UzBus Luxury', 'Ali Valiyev', '+998901111111'),
                ('BUS002', 'VIP', 30, 'WiFi, Air Condition, TV, USB Charger, Snacks, Blanket', 'UzBus VIP', 'Hasan Husanov', '+998902222222'),
                ('BUS003', 'Standard', 45, 'Air Condition, Water', 'UzBus Standard', 'Jamshid Karimov', '+998903333333'),
                ('BUS004', 'Express', 35, 'WiFi, Air Condition, TV', 'UzBus Express', 'Rustam Sobirov', '+998904444444'),
                ('BUS005', 'Comfort', 38, 'Air Condition, TV, USB Charger', 'UzBus Comfort', 'Shavkat Ismoilov', '+998905555555')
            ]
            
            cursor.executemany('''
                INSERT OR IGNORE INTO buses (bus_number, bus_type, total_seats, amenities, company, driver_name, driver_phone)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', buses)
            
            # Insert sample routes for next 7 days
            from datetime import datetime, timedelta
            
            for day in range(7):
                current_date = datetime.now() + timedelta(days=day)
                
                # Toshkent - Samarqand
                cursor.execute('''
                    INSERT OR IGNORE INTO routes (departure_city_id, arrival_city_id, bus_id, departure_time, arrival_time, duration_hours, base_price, available_seats)
                    SELECT 
                        (SELECT id FROM cities WHERE name='Toshkent'),
                        (SELECT id FROM cities WHERE name='Samarqand'),
                        (SELECT id FROM buses WHERE bus_number='BUS001'),
                        ?, ?,
                        4.0, 60000.00, 40
                ''', (
                    current_date.replace(hour=8, minute=0, second=0, microsecond=0),
                    current_date.replace(hour=12, minute=0, second=0, microsecond=0)
                ))
                
                # Toshkent - Buxoro
                cursor.execute('''
                    INSERT OR IGNORE INTO routes (departure_city_id, arrival_city_id, bus_id, departure_time, arrival_time, duration_hours, base_price, available_seats)
                    SELECT 
                        (SELECT id FROM cities WHERE name='Toshkent'),
                        (SELECT id FROM cities WHERE name='Buxoro'),
                        (SELECT id FROM buses WHERE bus_number='BUS002'),
                        ?, ?,
                        6.0, 85000.00, 30
                ''', (
                    current_date.replace(hour=10, minute=0, second=0, microsecond=0),
                    current_date.replace(hour=16, minute=0, second=0, microsecond=0)
                ))
                
                # Samarqand - Toshkent
                cursor.execute('''
                    INSERT OR IGNORE INTO routes (departure_city_id, arrival_city_id, bus_id, departure_time, arrival_time, duration_hours, base_price, available_seats)
                    SELECT 
                        (SELECT id FROM cities WHERE name='Samarqand'),
                        (SELECT id FROM cities WHERE name='Toshkent'),
                        (SELECT id FROM buses WHERE bus_number='BUS003'),
                        ?, ?,
                        4.0, 60000.00, 45
                ''', (
                    current_date.replace(hour=14, minute=0, second=0, microsecond=0),
                    current_date.replace(hour=18, minute=0, second=0, microsecond=0)
                ))
            
            # Insert settings
            settings = [
                ('company_name', 'UzBus', 'Kompaniya nomi'),
                ('company_email', 'info@uzbus.uz', 'Kompaniya elektron manzili'),
                ('company_phone', '+998901234567', 'Kompaniya telefon raqami'),
                ('booking_expiry_minutes', '30', 'Bron muddati (daqiqa)'),
                ('max_seats_per_booking', '10', 'Bir bron uchun maksimal o\'rindiq'),
                ('refund_percentage', '80', 'Qaytarish foizi'),
                ('tax_percentage', '12', 'Soliq foizi')
            ]
            
            cursor.executemany('''
                INSERT OR IGNORE INTO settings (key, value, description)
                VALUES (?, ?, ?)
            ''', settings)
            
            conn.commit()
    
    def hash_password(self, password: str) -> str:
        """Hash a password for storing."""
        salt = bcrypt.gensalt()
        hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
        return hashed.decode('utf-8')
    
    def verify_password(self, stored_hash: str, provided_password: str) -> bool:
        """Verify a stored password against one provided by user"""
        return bcrypt.checkpw(
            provided_password.encode('utf-8'),
            stored_hash.encode('utf-8')
        )
    
    # User methods
    def create_user(self, username: str, email: str, password: str, first_name: str, last_name: str, phone: str = None) -> Optional[int]:
        """Create a new user and return user ID"""
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                password_hash = self.hash_password(password)
                
                cursor.execute('''
                    INSERT INTO users (username, email, password_hash, first_name, last_name, phone)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', (username, email, password_hash, first_name, last_name, phone))
                
                return cursor.lastrowid
        except sqlite3.IntegrityError:
            return None
    
    def authenticate_user(self, username: str, password: str) -> Optional[Dict[str, Any]]:
        """Authenticate user and return user data if successful"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT id, username, email, password_hash, first_name, last_name, phone, role
                FROM users WHERE username = ? OR email = ?
            ''', (username, username))
            
            user = cursor.fetchone()
            
            if user and self.verify_password(user[3], password):
                return {
                    'id': user[0],
                    'username': user[1],
                    'email': user[2],
                    'first_name': user[4],
                    'last_name': user[5],
                    'phone': user[6],
                    'role': user[7]
                }
            return None
    
    # Route methods
    def search_routes(self, departure_city: str, arrival_city: str, date: str) -> List[Dict[str, Any]]:
        """Search for routes between cities on specific date"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT 
                    r.id,
                    dc.name as departure_city,
                    ac.name as arrival_city,
                    b.bus_number,
                    b.bus_type,
                    b.amenities,
                    r.departure_time,
                    r.arrival_time,
                    r.duration_hours,
                    r.base_price,
                    r.available_seats
                FROM routes r
                JOIN cities dc ON r.departure_city_id = dc.id
                JOIN cities ac ON r.arrival_city_id = ac.id
                JOIN buses b ON r.bus_id = b.id
                WHERE dc.name = ? 
                AND ac.name = ?
                AND DATE(r.departure_time) = ?
                AND r.is_active = 1
                AND r.available_seats > 0
                ORDER BY r.departure_time
            ''', (departure_city, arrival_city, date))
            
            routes = []
            for row in cursor.fetchall():
                routes.append({
                    'id': row[0],
                    'departure': row[1],
                    'arrival': row[2],
                    'bus_number': row[3],
                    'bus_type': row[4],
                    'amenities': row[5].split(', ') if row[5] else [],
                    'departure_time': row[6],
                    'arrival_time': row[7],
                    'duration': row[8],
                    'price': float(row[9]),
                    'available_seats': row[10]
                })
            
            return routes
    
    def get_popular_routes(self, limit: int = 6) -> List[Dict[str, Any]]:
        """Get most popular routes based on booking count"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT 
                    dc.name as departure_city,
                    ac.name as arrival_city,
                    COUNT(b.id) as booking_count,
                    MIN(r.base_price) as min_price
                FROM routes r
                JOIN cities dc ON r.departure_city_id = dc.id
                JOIN cities ac ON r.arrival_city_id = ac.id
                LEFT JOIN bookings b ON r.id = b.route_id
                WHERE r.is_active = 1
                GROUP BY dc.name, ac.name
                ORDER BY booking_count DESC
                LIMIT ?
            ''', (limit,))
            
            popular_routes = []
            for row in cursor.fetchall():
                popular_routes.append({
                    'departure': row[0],
                    'arrival': row[1],
                    'booking_count': row[2],
                    'price': float(row[3])
                })
            
            return popular_routes
    
    # Booking methods
    def create_booking(self, user_id: int, route_id: int, seats: List[int], 
                      passenger_info: Dict[str, Any], total_price: float,
                      payment_method: str) -> Optional[str]:
        """Create a new booking and return booking number"""
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                
                # Generate booking number
                booking_number = f"UZB{datetime.now().strftime('%Y%m%d%H%M%S')}{user_id:06d}"
                
                # Check seat availability
                cursor.execute('SELECT available_seats FROM routes WHERE id = ?', (route_id,))
                route = cursor.fetchone()
                
                if not route or route[0] < len(seats):
                    return None
                
                # Create booking
                cursor.execute('''
                    INSERT INTO bookings (booking_number, user_id, route_id, seats, passenger_info, total_price, payment_method)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                ''', (
                    booking_number,
                    user_id,
                    route_id,
                    json.dumps(seats),
                    json.dumps(passenger_info),
                    total_price,
                    payment_method
                ))
                
                # Update available seats
                cursor.execute('''
                    UPDATE routes 
                    SET available_seats = available_seats - ?
                    WHERE id = ?
                ''', (len(seats), route_id))
                
                # Create payment record
                booking_id = cursor.lastrowid
                cursor.execute('''
                    INSERT INTO payments (booking_id, amount, method, status)
                    VALUES (?, ?, ?, 'pending')
                ''', (booking_id, total_price, payment_method))
                
                conn.commit()
                return booking_number
                
        except Exception as e:
            print(f"Error creating booking: {e}")
            return None
    
    def get_user_bookings(self, user_id: int) -> List[Dict[str, Any]]:
        """Get all bookings for a user"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT 
                    b.booking_number,
                    dc.name as departure_city,
                    ac.name as arrival_city,
                    bus.bus_type,
                    r.departure_time,
                    b.seats,
                    b.total_price,
                    b.booking_status,
                    b.booking_date
                FROM bookings b
                JOIN routes r ON b.route_id = r.id
                JOIN cities dc ON r.departure_city_id = dc.id
                JOIN cities ac ON r.arrival_city_id = ac.id
                JOIN buses bus ON r.bus_id = bus.id
                WHERE b.user_id = ?
                ORDER BY b.booking_date DESC
            ''', (user_id,))
            
            bookings = []
            for row in cursor.fetchall():
                bookings.append({
                    'booking_number': row[0],
                    'departure': row[1],
                    'arrival': row[2],
                    'bus_type': row[3],
                    'departure_time': row[4],
                    'seats': json.loads(row[5]),
                    'total_price': float(row[6]),
                    'status': row[7],
                    'booking_date': row[8]
                })
            
            return bookings
    
    # Admin methods
    def get_dashboard_stats(self) -> Dict[str, Any]:
        """Get dashboard statistics for admin panel"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            stats = {}
            
            # Total bookings
            cursor.execute('SELECT COUNT(*) FROM bookings')
            stats['total_bookings'] = cursor.fetchone()[0]
            
            # Today's bookings
            cursor.execute('''
                SELECT COUNT(*) FROM bookings 
                WHERE DATE(booking_date) = DATE('now')
            ''')
            stats['today_bookings'] = cursor.fetchone()[0]
            
            # Total revenue
            cursor.execute('SELECT SUM(total_price) FROM bookings WHERE booking_status = "confirmed"')
            stats['total_revenue'] = cursor.fetchone()[0] or 0
            
            # Today's revenue
            cursor.execute('''
                SELECT SUM(total_price) FROM bookings 
                WHERE DATE(booking_date) = DATE('now') 
                AND booking_status = "confirmed"
            ''')
            stats['today_revenue'] = cursor.fetchone()[0] or 0
            
            # Active users
            cursor.execute('SELECT COUNT(*) FROM users')
            stats['total_users'] = cursor.fetchone()[0]
            
            # Active routes
            cursor.execute('SELECT COUNT(*) FROM routes WHERE is_active = 1')
            stats['active_routes'] = cursor.fetchone()[0]
            
            return stats
    
    def get_all_bookings(self, limit: int = 50) -> List[Dict[str, Any]]:
        """Get all bookings for admin panel"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT 
                    b.id,
                    b.booking_number,
                    u.username,
                    dc.name as departure_city,
                    ac.name as arrival_city,
                    b.seats,
                    b.total_price,
                    b.booking_status,
                    b.payment_status,
                    b.booking_date
                FROM bookings b
                JOIN users u ON b.user_id = u.id
                JOIN routes r ON b.route_id = r.id
                JOIN cities dc ON r.departure_city_id = dc.id
                JOIN cities ac ON r.arrival_city_id = ac.id
                ORDER BY b.booking_date DESC
                LIMIT ?
            ''', (limit,))
            
            bookings = []
            for row in cursor.fetchall():
                bookings.append({
                    'id': row[0],
                    'booking_number': row[1],
                    'username': row[2],
                    'departure': row[3],
                    'arrival': row[4],
                    'seats': json.loads(row[5]),
                    'total_price': float(row[6]),
                    'booking_status': row[7],
                    'payment_status': row[8],
                    'booking_date': row[9]
                })
            
            return bookings
    
    def update_booking_status(self, booking_number: str, status: str) -> bool:
        """Update booking status"""
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute('''
                    UPDATE bookings 
                    SET booking_status = ?
                    WHERE booking_number = ?
                ''', (status, booking_number))
                
                conn.commit()
                return cursor.rowcount > 0
        except:
            return False
    
    # Utility methods
    def get_all_cities(self) -> List[Dict[str, Any]]:
        """Get all cities"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT id, name, region, description
                FROM cities
                ORDER BY name
            ''')
            
            cities = []
            for row in cursor.fetchall():
                cities.append({
                    'id': row[0],
                    'name': row[1],
                    'region': row[2],
                    'description': row[3]
                })
            
            return cities
    
    def get_settings(self) -> Dict[str, str]:
        """Get all settings"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute('SELECT key, value FROM settings')
            
            settings = {}
            for row in cursor.fetchall():
                settings[row[0]] = row[1]
            
            return settings

# Initialize database
if __name__ == '__main__':
    db = Database()
    db.insert_sample_data()
    print("Database initialized successfully!")