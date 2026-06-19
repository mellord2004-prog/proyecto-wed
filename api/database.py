import pyodbc

def get_connection():
    conex = pyodbc.connect(
        'DRIVER={ODBC Driver 18 for SQL Server};'
        r'SERVER=.\SQLEXPRESS;'
        'DATABASE=ambarDB;'
        'Trusted_Connection=yes;'
        'TrustServerCertificate=yes;'
    )
    return conex