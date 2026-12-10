from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), nullable=False)
    chats = db.Column(db.JSON, nullable=False, default=list)
    username = db.Column(db.String(100), nullable=False, default='ﮎﺍﺮﺑﺭ ﻢﻬﻣﺎﻧ')
    userid = db.Column(db.String(100), nullable=False, default='')
    settings = db.Column(db.JSON, nullable=False, default=list)
