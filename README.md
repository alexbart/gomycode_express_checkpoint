# 🚀 Express.js Checkpoint — Working Hours Web Application

This project is a simple Express.js web application that contains multiple pages and uses custom middleware to restrict access during non-working hours.

---

# 📚 Project Objective

The goal of this checkpoint is to:

- Learn Express.js basics
- Create routes and serve pages
- Use middleware
- Serve static CSS files
- Restrict access based on time and day

---

# 🛠️ Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3

---

# 📁 Project Structure

```txt
express-checkpoint/
│
├── public/
│   └── style.css
│
├── views/
│   ├── home.html
│   ├── services.html
│   ├── contact.html
│   └── closed.html
│
├── middleware/
│   └── workingHours.js
│
├── server.js
├── package.json
└── README.md

⚙️ Installation
1️⃣ Clone the project
git clone <your-repository-link>
2️⃣ Navigate into the project folder
cd express-checkpoint
3️⃣ Install dependencies
npm install
▶️ Running the Application

Start the server:

node server.js

You should see:

Server running on http://localhost:3000
🌐 Open in Browser
http://localhost:3000
📄 Pages Included
🏠 Home Page

Route:

/

Contains:

Welcome message
Navigation bar
🛠️ Services Page

Route:

/services

Contains:

Services information
Navigation links
📞 Contact Page

Route:

/contact

Contains:

Contact information
Navigation links
⏰ Working Hours Middleware

The application is only accessible during:

Monday → Friday
9:00 AM → 5:00 PM

Outside these hours, users are redirected to a "Website Closed" page.

📄 Middleware Logic

The custom middleware checks:

Current day
Current hour

If the request is outside working hours:

Access is denied
Closed page is displayed
🎨 Styling

The application uses a custom CSS file located in:

/public/style.css

The styling includes:

Responsive layout
Navigation bar
Dark theme UI
Hover effects
Centered content
📚 Concepts Learned

Through this checkpoint, we practiced:

Express.js setup
Routing
Middleware creation
Serving static files
Using sendFile()
Organizing Node.js projects
Time-based access control
🧠 Example Middleware Flow
Incoming Request
       ↓
Custom Middleware
       ↓
Working Hours?
   YES      NO
   ↓         ↓
Next Route   Closed Page
👨‍💻 Author

Alex Kiprop
Full-Stack Developer 🚀