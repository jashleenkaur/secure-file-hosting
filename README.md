# Secure File Hosting Web Application

This project is a simple secure file hosting system where users can register, log in, upload files, download files, view public files, view their own uploaded files, and delete files. The backend is built using Node.js, Express, MongoDB, Multer, and JWT authentication. The frontend uses plain HTML, CSS, and JavaScript. This README provides setup instructions, endpoint documentation, and clear steps to run the project exactly as required by the assignment.

## Project Folder Structure
 repository  contain:
backend/
frontend/
uploads/

backend → Node.js + Express API  
frontend → HTML, CSS, JavaScript  
uploads → where uploaded files are stored

## How to Run the Project

1. Install Node.js  
Download from https://nodejs.org/

2. Open a terminal and go to the backend folder:
cd backend

3. Install dependencies:
npm install

4. Create a .env file inside backend/ with the following:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

5. Start the backend server:
npm start

You should see:
Server running on port 5000  
MongoDB connected  

6. Open the frontend  
You do not need a frontend server. Open these files directly in a browser:
frontend/register.html  
frontend/login.html  
frontend/upload.html  
frontend/my-files.html  
frontend/downloads.html  

## How to Use the Application 
The demonstration must show the following actions in order:
so, basically I have used the live server . after the backend starts running click on register.html and select open with live server.
After, it will open and then we can register using name,email and password.
After, registering, we can do the log in with the same credentials and it will show" log in successfull"
it will automatically take us to the upload file page ,where we can upload from out file explorer(any pdf or mp4).
Then, it will say upload successful if it is done otherwise it will create message like "something went wrong".
After we can see my files where we can download it or delete it as well.
later there is a public files option where we can see all the public files and we can download them.
there, is a logout button on every page , if we press that we will go back to login page .

SO,BASICALLY:

1. Register → open register.html and create a user  
2. Login → open login.html and log in (token is saved in localStorage)  
3. Upload a file → open upload.html, choose a file, select privacy public or private, upload  
4. View my files → open my-files.html to see uploaded files  
5. Delete a file → delete button removes a file you own  
6. Download → each file has a download link  
7. View public files → open downloads.html  
8. Logout → clear localStorage or close browser  

## API Endpoint Documentation

### Register
POST /api/register  
Body:
{
 "username": "example",
 "email": "example@email.com",
 "password": "123456"
}

### Login
POST /api/login  
Returns:
{
 "token": "jwt_token_here"
}

### Upload File
POST /api/upload  
Headers:
Authorization: Bearer <token>  
Form-data:
file: <file>
privacy: public or private

### List Public Files
GET /api/public-files

### List User Files
GET /api/my-files  
Headers:
Authorization: Bearer <token>

### Download File
GET /api/files/:id/download

### Delete File
DELETE /api/files/:id  
Headers:
Authorization: Bearer <token>  
Only the owner can delete the file.

## Technologies Used
Node.js, Express.js, MongoDB, Mongoose, Multer, JWT, HTML, CSS, JavaScript

## Notes for Instructor
- Backend must be running before opening frontend pages.  
- The frontend does not require any build tools—simply open HTML files in the browser.  
- All assignment-required features are implemented: authentication, secure upload, access control, file deletion, database integration, and frontend integration.  
- The code structure allows easy testing on any system.

## Demo Video Requirements
The video must include:
1. Register  
2. Login  
3. Upload  
4. View my files  
5. Download  
6. Delete  
7. View public files  
8. Logout  

## Contact
If there are issues running the project, please reach out.
