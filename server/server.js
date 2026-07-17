const express = require("express");
require("dotenv").config();
console.log(process.env.GEMINI_API_KEY);
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const analyzeCode = require("./codeanalyzer");
const aiReview=require("./aiReview");
const app = express();


app.use(cors());
app.use(express.json());


const JWT_SECRET = "ai-code-review-secret";


// Create files
if (!fs.existsSync("reviews.json")) {
  fs.writeFileSync("reviews.json", "[]");
}

if (!fs.existsSync("users.json")) {
  fs.writeFileSync("users.json", "[]");
}




// Multer Setup

const storage = multer.diskStorage({

  destination: function(req, file, cb){
    cb(null,"uploads/");
  },


  filename:function(req,file,cb){

    cb(null, Date.now()+"-"+file.originalname);

  }

});


const upload = multer({storage});






// Home Route

app.get("/",(req,res)=>{

  res.send("Server is running...");

});







// Signup

app.post("/signup", async(req,res)=>{


  const {name,email,password} = req.body;


  let users = JSON.parse(
    fs.readFileSync("users.json","utf8")
  );


  const exist = users.find(
    (user)=> user.email === email
  );


  if(exist){

    return res.json({

      success:false,

      message:"User already exists"

    });

  }



  const hashPassword = await bcrypt.hash(password,10);



  users.push({

    name:name,

    email:email,

    password:hashPassword

  });



  fs.writeFileSync(

    "users.json",

    JSON.stringify(users,null,2)

  );



  res.json({

    success:true,

    message:"Signup successful"

  });



});








// Login

app.post("/login", async(req,res)=>{


  const {email,password}=req.body;



  let users = JSON.parse(

    fs.readFileSync("users.json","utf8")

  );



  const user = users.find(

    (item)=>item.email === email

  );



  if(!user){

    return res.json({

      success:false,

      message:"User not found"

    });

  }




  const checkPassword = await bcrypt.compare(

    password,

    user.password

  );




  if(!checkPassword){

    return res.json({

      success:false,

      message:"Wrong password"

    });

  }




  const token = jwt.sign(

    {email:user.email},

    JWT_SECRET

  );




  res.json({

    success:true,

    message:"Login successful",

    token:token,
    name:user.name,
    email:user.email

  });



});









// Upload File

app.post("/upload", upload.single("file"), async (req,res)=>{

  try{

    const code = fs.readFileSync(
      req.file.path,
      "utf8"
    );


    const staticReview = analyzeCode(code);


    const aiResult = await aiReview(code);


    const review = {

      staticAnalysis: staticReview,

      aiSuggestion: aiResult

    };


    saveReview(code, review);


    res.json({

      success:true,

      message:"File uploaded successfully!",

      file:req.file.filename,

      review:review

    });


  }
  catch(error){

    console.log(error);

    res.status(500).json({

      message:"Upload failed"

    });

  }

});









// Paste Code Review

app.post("/review", async(req,res)=>{

  try{

    const {code}=req.body;


    const staticReview = analyzeCode(code);


    const aiResult = await aiReview(code);


    const review = {

      staticAnalysis: staticReview,

      aiSuggestion: aiResult

    };


    saveReview(code, review);


    res.json({

      success:true,

      review:review

    });


  }

  catch(error){

    console.log(error);

    res.status(500).json({

      message:"AI review failed"

    });

  }

});









// Save Review Function

function saveReview(code,review){


  let reviews = JSON.parse(

    fs.readFileSync("reviews.json","utf8")

  );



  reviews.push({

    code:code,

    review:review,

    date:new Date()

  });



  fs.writeFileSync(

    "reviews.json",

    JSON.stringify(reviews,null,2)

  );


}









// History

app.get("/history",(req,res)=>{


  const history = JSON.parse(

    fs.readFileSync("reviews.json","utf8")

  );


  res.json(history);


});








// Stats

app.get("/stats",(req,res)=>{


  const history = JSON.parse(

    fs.readFileSync("reviews.json","utf8")

  );



  res.json({

    totalReviews:history.length,

    uploadedFiles:history.length,

    averageScore:"85%"

  });


});









const PORT = 5000;


app.listen(PORT,()=>{

 console.log(`Server is running on port ${PORT}`);

});