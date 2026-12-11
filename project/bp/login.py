from flask import Blueprint,request,redirect,session,jsonify
import smtplib, random
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.utils import formatdate
import ssl
from config import User, db
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
file_path = os.path.join(base_dir, 'data.txt')

loginBlueprint = Blueprint('api', __name__)

@loginBlueprint.route('/login/send-otp', methods=['POST'])
def apiLogin():
    if session:
        return redirect('/')
    email = request.json.get('email','')
    if email == '':
        return jsonify({
            'success':False,
            'message':'ایمیل نامعتبر.'
        })
    try:
        with open(file_path, encoding='utf-8') as file:
            data = file.readlines()
            senderEmail = data[0].strip()
            appPassword = data[1].strip()
            
        code = str(random.randint(1000,9999))
        msg = MIMEMultipart()
        msg['From'] = senderEmail
        msg['To'] = email
        msg['Subject'] = "Li-Messanger Login"
        msg['Date'] = formatdate(localtime=True)
        msg['Reply-To'] = sender_email
        context = ssl.create_default_context()

        body = f"سلام! شما برای لاگین به پیام رسان Li-Messanger درخواست داده اید.\nکد ورود شما : {code}"
        msg.attach(MIMEText(body, 'plain'))

        user = User.query.filter_by(email=email).first()
        message = ''
        if user:
            message = f'خوش بازگشتید {user.username}!'
        else:
            message = f'خوش آمدید کاربر مهمان!'

        with smtplib.SMTP_SSL('smtp.gmail.com', 465, context=context) as server:
            server.login(senderEmail, appPassword)
            server.sendmail(senderEmail, email, server.as_string())
        session['code'] = code
        session['email'] = email
        return jsonify({
            'success':True,
            'message':'کد با موفقیت به ایمیل شما ارسال شد.',
            'message': message
        })
    except Exception as ex:
        print(ex)
        return jsonify({
            'success':False,
            'message':'خطا در ارسال ایمیل.'
        })

@loginBlueprint.route('/login/confirm', methods=['POST'])
def apiLoginConfirm():
    code = request.form.get('code','')
    if session['code'] == code:

        user = User.query.filter_by(email=email).first()
        if not user:
            user = User(email=session['email'])
            db.session.add(user)
            db.session.commit()

        session['chats'] = user.chats
        session['username'] = user.username
        session['userid'] = user.userid
        session['settings'] = user.settings
        session['login'] = True
        return jsonify({
            'success':True,
            'message':'با موفقیت وارد حساب خود شدید!'
        })
    else:
        return jsonify({
            'success':False,
            'message':'کد وارد شده نامعتبر است'
        })
