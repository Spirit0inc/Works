@echo off
echo Creating digitalcorp database...
psql -U postgres -f setup-database.sql
echo Database setup complete!
pause