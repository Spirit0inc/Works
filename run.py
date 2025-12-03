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

    # Install dependencies if node_modules doesn't exist
    if not os.path.exists('node_modules'):
        print("Installing dependencies...")
        try:
            subprocess.run(['npm', 'install'], check=True)
        except subprocess.CalledProcessError:
            print("Failed to install dependencies.")
            sys.exit(1)

    # Create users table if it doesn't exist
    print("Setting up database...")
    try:
        subprocess.run(['node', 'setup_db.js'], check=True)
    except subprocess.CalledProcessError as e:
        print(f"Failed to setup database: {e}")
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
