from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String, nullable=False)
    chats = db.Column(db.JSON, nullable=False, default=[])
    username = db.Column(db.String, nullable=False, default=f'کاربر مهمان')
    userid = db.Column(db.String, nullable=False, default='')
    settings = db.Column(db.JSON, nullable=False, default=[])