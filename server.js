const express = require("express");
const session = require("express-session")
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"));


// setup session.
app.use(session({
    secret:"mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 100*60*30}
}));

// middleware prevents back button after logout.

app.use((req,res,next)=>{
    res.set("Cache-Control","no-store");
    next();
})


app.get("/login",(req, res)=>{
    if(req.session.user){
        return res.redirect("/home");
    }
    res.render("login");
});


app.post("/login",(req, res)=>{
    const {username, password} = req.body;
    if(username === "sabin" && password ==="111"){
        req.session.user = username;
        res.render("home", {user : username});
    }
    else{
        res.render("login", {error:"Invalid credentials, try again!"})
    }
});

// protected home page
app.get("/home",(req, res)=>{
    if(!req.session.user){
        return res.redirect("/login");
    }
    res.render("home", {user: req.session.user});
})

// logout

app.get("/logout", (req,res)=>{
    req.session.destroy(()=>{
        res.redirect("/login");
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`server running at http://localhost:${PORT}`))
