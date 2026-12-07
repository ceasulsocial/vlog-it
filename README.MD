----------------------------------------------------------------------------------------------------------------------------------------
VlogIt
----------------------------------------------------------------------------------------------------------------------------------------

VlogIT is a platform for IT influencers, built for each and every computer-addled keyboard wizard out there to share what their life
consists of outside of the usual "claude make no mistakes" mantra which we've all come to (hate? tolerate?) accept. Built (mostly) 
with the MERN stack as well as Supabase for video storage, VlogIT manages to incorporate all the major features of your usual slop
social media app, including but not limited to:

    - (Basically) full account system, complete with secure registration through JWT and bcrypt
    - Direct cloud video uploads to Supabase (a postgres database service)
    - Video options such as tags and description for filtering (filtering to be implemented*)
    - Main feed complete with video fetching across all users showing you the most liked posts 
    - A functional like/view system with real-time updates

----------------------------------------------------------------------------------------------------------------------------------------

SETUP

Prerequisites:
    - Node installed (crazy)
    - Express, Mongoose, JWT installed
    - React, Router, Supabase SDK installed
    - MongoDB Atlas account
    - Supabase account
    - 2 eyes (i guess 1 could work as well) and patience

INSTALL COMMANDS:

cd backend
npm install express mongoose cors dotenv bcryptjs jsonwebtoken


cd vlog-it
npm install @supabase/supabase-js react-router-dom


STEPS:

1 Clone the repository

2 Log into your MongoDB account

    2.1 Create a new M0 cluster, default settings
    2.2 Create a user (remember the password and username)
    2.3 Add your current IP address in the Network Access section
    2.4 click connect bro
    2.5 Copy the string that looks like this: "mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority", replacing the <username> and <password> fields with your user and pass

3 Log into your Supabase account

    3.1 Create a new project, set a DB password and everything
    3.2 Left sidebar: Click storage -> Click New bucket
    3.3 Name the bucket "vlogs" (exactly like that), toggle public bucket to ON, and save it
    3.4 Set the bucket policies: New policy -> set SELECT and INSERT as allowed operations, click review, then save

    3.5 Left sidebar: Click Settings -> API
    3.6 Copy the project URL and anon/public key

    3.7 Back to the project: cd to the backend folder, and create a .env file here with this format:

    PORT=5000
    MONGO_URI=paste_your_mongodb_string_here
    JWT_SECRET=any_random_string_here(make it a long one for security sake)

    3.8 Start the backend server: "node server.js" in the terminal (you should see "MongoDB Connected Successfully")

4 Frontend setup (ts the last step i promise)

    4.1 Create a .env file in the vlog-it folder with this format:

    REACT_APP_SUPABASE_URL=paste_your_supabase_project_url_here
    REACT_APP_SUPABASE_ANON_KEY=paste_your_supabase_anon_key_here

    4.2 Start the React server: "npm run start" in (another) terminal (you probably knew this one)

if you have any issues with the setup refer to the aforementioned "claude make no mistakes" part of your software engineer identity

----------------------------------------------------------------------------------------------------------------------------------------

what i learned from this

sincer, proiectul asta chiar m-a dat peste cap destul (ceea ce este un lucru bun in acest context presupun? showing growth
and all that) mai ales din punct de vedere al backendului, aveam deja ceva experience pe partea de front cu react dar numai folosisem
niciodata mongo/postman/etc. si a trebuit sa invat (sau macar sa inteleg cum functioneaza) si sintaxa si detalile de implementare. 
dpdv tehnic asta a fost by far cea mai dificila parte, nu eram deloc instruit pe partea asta si a trebuit sa invat totul as i went; totusi, as u can see, i did get there in the end, si acum vreau sa cred ca (macar) am o vaga idee a cum arata o aplicatie in spate
si pot sa zic mai multe oamenilor decat "server" si "baza de date" daca ma intreaba

partea de front, dupa cum am mentionat deja, este ceva in care deja mai facusem proiecte, dar asta nu inseamna ca a fost usor; my css 
skills were pretty rusty and id be lying if i said i didnt search or ask ai for specific questions like "move ts block a bit to the left" sau "pune un drop shadow". still, am incercat sa scriu totul de la mine initial, de abia dupa cautand daca se putea face intr-un mod mai bun/altcumva in general

in afara de aspectul tehnic proabil cel mai valuable lucru pe care l-am deprins din experienta asta a fost time management: nu stiu cum 
mereu cand fac proiecte de genu subestimez cat de mult dureaza TOT, stadiul de brainstorming, implementare, bug testing si (eventualele) pauze fiindca NU am chef sa scriu acum cod js leave me alone adauga atat de mult timp unui proces care in mintea mea este doar "scriu cod si merge" (the naivete on display). 

credeam ca dupa experienta asta nu o sa mi placa partea de web developement la fel de mult, dar sincer mai mult mi-a oferit o noua aprieciere pentru cat de mult goes into making even the simplest things; detalii de ui, realtime database updates, video uploads, astea sunt aspecte pe care nu le apreciezi mai deloc in software pentru ca sunt destul de uzuale, si totusi exista cineva in spate care trebuie
sa le implementeze, gandindu-se la aspecte micro gen sintaxa pana la lucruri arhitecturale precum care baza de date e optima pentru use caseul acesta

recunosc ca personal nu prea am pus intrebari mentorulului meu (buna costy) si in general am fost mai tacut la intalniri/etc., dar
asta a fost mai mult fiindca nu prea stiam ce sa intreb, orice curiozitate sau intrebare tehnica se gaseste pe internet si in general
taskul mi se parut destul de "straightforward" (la modu uite ce tre sa faci poti sa faci cum vrei have fun). daca as putea sa reiau 
de la inceput proba probabil as fi pus mai multe intrebari mai ales despre backend to save me a headache or two si in general as fi 
incercat sa invat mai multe despre cum se lucreaza intr-o echipa/cu alti oameni (terrifying)

thank u for your time and ill (hopefully) see you in the department!