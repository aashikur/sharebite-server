//============================================================================================================
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoClient, ObjectId } = require('mongodb');
const admin = require("firebase-admin");
const serviceAccount = require("./admin-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});


dotenv.config();

// middleware/auth.js // STEP 3 / set middleware to verify Firebase token || JWT
const verifyFirebaseToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  // console.log("STEP 1: Received Authorization header:", authHeader);
  // console.log("STEP 1: Received Authorization header:", req.headers);

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // console.log("STEP 2: No token or bad format");
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const idToken = authHeader.split(' ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
        // console.log("STEP 3: Decoded Firebase user:", decodedToken);
    req.firebaseUser = decodedToken; // You can access user info like uid, email, etc.
    next();
  } catch (error) {
        // console.log("STEP 4: Invalid token");
    return res.status(401).json({ message: 'Unauthorized: Invalid token from catch' });
  }
};



const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;
const uri = process.env.MONGO_URI;

let db, foodsCollection, requestsCollection, usersCollection;

// Connect to MongoDB and set up collections
MongoClient.connect(uri, { useUnifiedTopology: true })
  .then(client => {
    db = client.db('sharebite_db');
    foodsCollection = db.collection('foods');
    requestsCollection = db.collection('requests');
    usersCollection = db.collection('users');

    // Start server after DB is ready
    app.listen(port, () => {
      // console.log(`Server running on port ${port}`);
    });

    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
  })
  .catch(err => {
    // console.error('MongoDB connection error:', err);
  });

// =======================
// ShareBite API ROUTES
// =======================

// 1. Get all available foods
app.get('/foods', async (req, res) => {
  if (!foodsCollection) {
    return res.status(500).json({ error: 'Database not connected' });
  }
  try {
    const foods = await foodsCollection.find({ status: 'available' }).toArray();
    res.send(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// test get users 
app.get('/users', async (req, res) => {
  if (!usersCollection) {
    return res.status(500).json({ error: 'Database not connected' });
  }
  try {
    const users = await usersCollection.find().toArray();
    res.send(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// In your backend (Express) // Update User Profile // Edit Profile
app.put('/users/:email', async (req, res) => {
  const { email } = req.params;
  const update = req.body; // { displayName, photoURL }
  const result = await usersCollection.updateOne(
    { email },
    { $set: update },
    { upsert: true }
  );
  res.json(result);
});


// 2. Get single food details by ID
app.get('/foods/:id', async (req, res) => {
  try {
    const food = await foodsCollection.findOne({ _id: new ObjectId(req.params.id) });
    res.json(food);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Add new food (private, needs auth)
app.post('/foods', verifyFirebaseToken, async (req, res) => {
  try {
    const food = req.body;
    food.donor = {
      email: req.firebaseUser.email,
      displayName: req.firebaseUser.displayName
    };
    const result = await foodsCollection.insertOne(food);
    res.status(201).json({ message: 'Food added!', id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Update food (private, owner only)
app.put('/foods/:id', verifyFirebaseToken, async (req, res) => {
  // TODO: Add owner check
  try {
    const update = req.body;
    const result = await foodsCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: update }
    );
    res.json({ message: 'Food updated!', modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Delete food (private, owner only)
app.delete('/foods/:id', verifyFirebaseToken, async (req, res) => {
  // TODO: Add owner check
  try {
    const result = await foodsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: 'Food deleted!', deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Get all foods added by logged-in user (private)
app.get('/my/foods', verifyFirebaseToken, async (req, res) => {
  // TODO: Get user email from auth
  const userEmail = req.firebaseUser.email; // For now, use query param
    // console.log("STEP 5: User requesting their foods:", userEmail);

  try {
    const foods = await foodsCollection.find({ 'donor.email': userEmail }).sort({_id: -1}).toArray();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Request a food (private)
app.post('/requests', verifyFirebaseToken, async (req, res) => {
  // TODO: Add auth
  try {
    const request = req.body;
    request.requesterEmail = req.firebaseUser.email;
    // console.log("STEP 6: Requesting food:", request, request.req);
    const result = await requestsCollection.insertOne(request);
    // Optionally update food status to "requested"
    await foodsCollection.updateOne(
      { _id: new ObjectId(request.foodId) },
      { $set: { status: 'requested' } }
    );
    res.status(201).json({ message: 'Request created!', id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Get all requests made by logged-in user (private)
app.get('/my/requests', verifyFirebaseToken, async (req, res) => {
  // TODO: Get user email from auth
  const userEmail = req.firebaseUser.email; // For now, use query param
  try {
    const requests = await requestsCollection.find({ requesterEmail: userEmail }).toArray();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('ShareBite API Server!');
});

console.log("😀ShareBite API Server is running...", port);