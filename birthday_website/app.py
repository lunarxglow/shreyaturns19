from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/letter1')
def letter1():
    return render_template("letter1.html")

@app.route('/letter2')
def letter2():
    return render_template("letter2.html")

@app.route('/letter3')
def letter3():
    return render_template("letter3.html")

@app.route('/gallery')
def gallery():
    return render_template("gallery.html")

if __name__ == "__main__":
    app.run(debug=True)
