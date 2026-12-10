from flask import Flask,render_template,redirect,session,request,url_for
from dotenv import load_dotenv
from config import User, db
import os
from bp.login import loginBlueprint

load_dotenv('../.env')

app = Flask(__name__)
app.secret_key = os.environ['SECRET_KEY']
app.config['SQLALCHEMY_DATABASE_URI'] = (os.environ['DATABASE_URL'])
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

app.register_blueprint(loginBlueprint)

with app.app_context():
    db.create_all()

@app.route('/')
def home():
    if not session:
        return redirect('/auth?action_redirector=/')
    return render_template('index.html')

@app.route('/auth')
def login():
    if session:
        return redirect('/')
    action_redirector = request.args.get('action_redirector', '/')
    email = request.args.get('email','')
    return render_template('user/login.html',action_redirector=action_redirector)

if __name__ == '__main__':
    app.run(debug=True)
