import express from "express";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(siteDefaults);

app.set("view engine", "ejs");

app.use((req, res, next) => {
    console.log(
        `[PawPrint] ${req.method} ${req.path}`
    );

    next();
});

app.use(express.static("public"));
const PORT = process.env.PORT || 3330;

const pets = [
    {
        id: 1,
        name: "Maple",
        breed: "Dog",
        age: "3"
    },
    {
        id: 2,
        name: "Piston",
        breed: "Cat",
        age: "16"
    },
    {
        id: 3,
        name: "Penny",
        breed: "Dog",
        age: "11"
    }
];

function siteDefaults(req, res, next) {
  res.locals.appName = "PawPrints";
  res.locals.tagline = "Less paperwork. More playtime. 🐾";
  res.locals.currentPath = req.path; // Great for highlighting the active link in your navbar!

  next();
}

app.get("/pet-of-the-month", (req, res) => {
  const monthlyWinners = [
    {
      month: "January",
      name: "Maple",
      breed: "Pembroke Welsh Corgi",
      funFact: "Can hear a cheese wrapper open from three rooms away.",
      image: "/images/maple.jpg"
    },
    {
      month: "February",
      name: "Blue",
      breed: "Lab",
      funFact: "Finds a swamp to swim in anywhere he goes.",
      image: "/images/Blue.jpg"
    },
    {
      month: "March",
      name: "Penny",
      breed: "Pitty Mix",
      funFact: "Gets mad if you don't feed her by her dinner time.",
      image: "/images/Penny.jpg"
    },
  ];

  res.render("pet-of-the-month", {
    pageTitle: "PawPrints — Pet of the Month",
    winners: monthlyWinners
  });
});

app.get("/api/pets", (req, res) => {
    res.json(pets);
});

app.get("/home", (req, res) => {
  res.render("home", {
    pageTitle: "PawPrints — Welcome to Their World",
    headline: "Welcome to their world! 🐾",
    subheadline: "The place where the important stuff lives—and the silly stuff belongs too.",
    description: "Keep track of the details that help you care for your pet, while leaving plenty of room for the things that make them them.",
    sentiment: "Because life with pets is equal parts responsibility, chaos, and unconditional love."
  });
});

// Optional: also allow visiting "/" to show the home page
app.get("/", (req, res) => {
  res.redirect("/home");
});

app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "Behind the Paws",
        welcomeMessage:
            "Because caring for your pet shouldn't mean digging through crumpled paperwork, buried emails, and scattered phone notes. PawPrints keeps health records, reminders, and goofy quirks organized together so you can spend less time searching and more time making memories."
    });
});



app.get("/pet-info", (req, res) => {
  res.render("pet-info", {
    pageTitle: "Meet the VIPs of the Household 🐾",
    welcomeMessage: "Every pet has a story. Fill in the details below to keep track of everything that makes your pet uniquely them."
  });
});


app.get("/owner-info", (req, res) => {
  res.render("owner-info", {
    pageTitle: "The Human Behind the Treats 🐾",
    welcomeMessage: "Keep your contact details up to date so sitters, clinics, and microchip registries always know how to reach you."
  });
});


app.get("/vet-info", (req, res) => {
  res.render("vet-info", {
    pageTitle: "Their Healthcare Heroes 🐾",
    welcomeMessage: "Keep clinic contacts, emergency ER info, and medical records in one handy spot."
  });
});

app.get("/pet-of-the-month", (req, res) => {
  res.render("pet-of-the-month", {
    pageTitle: "PawPrints — Pet of the Month",
    winners: monthlyWinners
  });
});

app.post("/pet-info", (req, res) => {
    const { petName, breed, favoriteFood, favoriteToy } = req.body;

    res.render("pet-confirmation", {
        pageTitle: "Profile Saved!",
        petName: petName,
        breed: breed,
        favoriteFood: favoriteFood,
        favoriteToy: favoriteToy
    });
});


app.post("/owner-info", (req, res) => {
  const { fullName, preferredContact } = req.body;

  res.render("owner-confirmation", {
    pageTitle: "Owner Info Saved!",
    fullName: fullName,
    preferredContact: preferredContact
  });
});


app.post("/vet-info", (req, res) => {
  const { clinicName, primaryVet, clinicPhone } = req.body;

  res.render("vet-confirmation", {
    pageTitle: "Healthcare Team Saved!",
    clinicName: clinicName,
    primaryVet: primaryVet,
    clinicPhone: clinicPhone
  });
});

app.post("/pet-of-the-month", (req, res) => {
  const { month, name, breed, funFact, image } = req.body;

  monthlyWinners.push({
    month: month,
    name: name,
    breed: breed,
    funFact: funFact,
    image: image || "/images/PawPrints.png"
  });

  res.redirect("/pet-of-the-month");
});

app.get("/test-error", (req, res, next) => {
  next(new Error("Testing the 500 error page!"));
});

app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "PawPrints — 404 Page Not Found"
  });
});

app.use((err, req, res, next) => {
  console.error("[PawPrints Error]:", err.stack);
  res.status(500).render("500", {
    pageTitle: "PawPrints — Something Went Wrong"
  });
});

app.listen(PORT, () => {
  console.log(`PawPrint server running at http://localhost:${PORT}`);
});
