import subprocess
import sys
import os

def main():
    # Check if Node.js is installed
    try:
        subprocess.run(['node', '--version'], check=True, capture_output=True)
    except subprocess.CalledProcessError:
        print("Node.js is not installed. Please install Node.js first.")
        sys.exit(1)

    # Check if PostgreSQL is running and database exists
    try:
        result = subprocess.run(['psql', '-h', 'localhost', '-U', 'postgres', '-d', 'digitalcorp', '-c', 'SELECT 1;'],
                              capture_output=True, text=True, check=True)
    except subprocess.CalledProcessError:
        print("PostgreSQL database 'digitalcorp' is not accessible. Please ensure PostgreSQL is running and the database exists.")
        sys.exit(1)

    # Create users table if it doesn't exist
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        username VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP
    );
    """
    try:
        subprocess.run(['psql', '-h', 'localhost', '-U', 'postgres', '-d', 'digitalcorp', '-c', create_table_sql],
                      check=True, capture_output=True)
        print("Database table 'users' created or already exists.")
    except subprocess.CalledProcessError as e:
        print(f"Failed to create database table: {e}")
        sys.exit(1)

    # Install dependencies if node_modules doesn't exist
    if not os.path.exists('node_modules'):
        print("Installing dependencies...")
        try:
            subprocess.run(['npm', 'install'], check=True)
        except subprocess.CalledProcessError:
            print("Failed to install dependencies.")
            sys.exit(1)

    # Start the server
    print("Starting the server...")
    try:
        subprocess.run(['node', 'server.js'], check=True)
    except subprocess.CalledProcessError:
        print("Failed to start the server.")
        sys.exit(1)

if __name__ == "__main__":
    main()
