from flask import Flask, render_template, request, redirect
from config import get_connection

app = Flask(__name__)

@app.route('/')
def index():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM universite")
    universites = cursor.fetchall()
    cursor.close()
    conn.close()
    return render_template('index.html', universites=universites)

@app.route('/connexion')
def connexion():
    return render_template('connexion.html')

@app.route('/inscription')
def inscription():
    return render_template('inscription.html')

@app.route('/universites')
def universites():
    return render_template('universite_details.html')

@app.route('/programme')
def programme():
    return render_template('programme.html')


if __name__ == '__main__':
    app.run(debug=True)
