/* ==========================================
   GET CANDIDATE ID
========================================== */

const params = new URLSearchParams(window.location.search);
const candidateId = params.get("id");


/* ==========================================
   ELEMENT REFERENCES
========================================== */

const candidatePhoto = document.getElementById("candidate-photo");
const candidatePosition = document.getElementById("candidate-position");
const candidateName = document.getElementById("candidate-name");
const candidateTagline = document.getElementById("candidate-tagline");
const candidateAge = document.getElementById("candidate-age");
const candidateSection = document.getElementById("candidate-section");

const facebookLink = document.getElementById("facebook-link");
const instagramLink = document.getElementById("instagram-link");

const credentialButtonWrapper = document.getElementById("credential-button-wrapper");
const credentialLink = document.getElementById("credential-link");

/* ==========================================
   CANDIDATE DATABASE
========================================== */

const candidates = {

    president:{

        photo:"images/president.png",

        name:"Julienne Alexis Vejerano",

        position:"President",

        age:"17 Years Old",

        section:"12 - HUMSS HOPE",

        tagline:"A heart full of green, vibrant and keen—tunay na serbisyo ang ibibigay sa atin—that's President Julienne",

        facebook:"https://www.facebook.com/juliennealexis.mikada",

        instagram:"https://www.instagram.com/arekushisuen",

        credential:"https://www.facebook.com/share/p/1Qz2jqveC7/?mibextid=wwXIfr"

    },


    "internal-vp":{

        photo:"images/internal-vp.png",

        name:"Clayeen Niccaella B. Tinio",

        position:"Internal Vice President",

        age:"17 Years Old",

        section:"12 - STEM COMMITMENT",

        tagline:"Yen on duty, ready na internally. Vote wisely, choose me as your Internal Vice-Pressy",

        facebook:"https://www.facebook.com/y.nex.yen",

        instagram:"https://www.instagram.com/ney.x.yen",

        credential:"https://www.facebook.com/share/p/1Cf3Um9TfN/?mibextid=wwXIfr"

    },


    "external-vp":{

        photo:"images/external-vp.png",

        name:"Reign Everard Hizon",

        position:"External Vice President",

        age:"16 Years Old",

        section:"11 - ASSH BLOCK 1",

        tagline:"Reign Beyond Excellence. Beyond Limits. Beyond Boundaries. Reign Externally. Reign for External Vice President.",

        facebook:"https://www.facebook.com/todayisreigny",

        instagram:"https://www.instagram.com/todayisreigny",

        credential:"https://www.facebook.com/share/p/1HcAWR3FAF/?mibextid=wwXIfr"

    },


    secretary:{

        photo:"images/secretary.png",

        name:"Czayhestra Juchell DR. Labrador",

        position:"Secretary",

        age:"16 Years Old",

        section:"11 STEM – Nursing and Allied Health – Block 1",

        tagline:"Sa bawat sulat at tala, si Czay ang bahala! CZAY for ZYcretary, CZAYguradong walang detalyeng sasablay!",

        facebook:"https://www.facebook.com/czystr.jchll",

        instagram:"https://www.instagram.com/_czyhstr.jchll",

        credential:"https://www.facebook.com/share/p/18EqvBcaUH/?mibextid=wwXIfr"

    },


    treasurer:{

        photo:"images/treasurer.png",

        name:"Alyzza Miel A. Parungao",

        position:"Treasurer",

        age:"17 Years Old",

        section:"12 - ABM HONESTY",

        tagline:"TreasurALY committed, financiALY smart. Handling every peso with honesty and heart. Choose ALY for Accountability. Vote TreasurALY!",

        facebook:"https://www.facebook.com/aalyzzaaa",

        instagram:"https://www.instagram.com/alyzzamiel_",

        credential:"https://www.facebook.com/share/p/181PQqf9Ru/?mibextid=wwXIfr"

    },


    "assistant-treasurer":{

        photo:"images/assistant-treasurer.png",

        name:"Lhianne Ashley R. De Guzman",

        position:"Assistant Treasurer",

        age:"17 Years Old",

        section:"12 - ABM HONESTY",

        tagline:"RA peso saved is a peso in hand. Vote for Lhianne, where accountability takes a stand.",

        facebook:"https://www.facebook.com/riveralhia",

        instagram:"https://www.instagram.com/ial.dgr",

        credential:"https://www.facebook.com/share/p/1D7NYMTTC5/?mibextid=wwXIfr"

      },
          auditor:{

        photo:"images/auditor.png",

        name:"Jarlika D. Woffenden",

        position:"Auditor",

        age:"16 Years Old",

        section:"12 - STEM COMMITMENT",

        tagline:"Walang daya, Walang palya. Hindi lang magbibilang, Sisiguraduhing tama rin ang bilang. Transparency in every record, Accountability in every action.",

        facebook:"https://www.facebook.com/jarlika.wffndn",

        instagram:"https://www.instagram.com/wfn_jrlxs/",

        credential:"https://www.facebook.com/share/p/19H4QUAC1Q/?mibextid=wwXIfr"

    },


    "business-manager":{

        photo:"images/business-manager.png",

        name:"George Emmanuel C. Bote",

        position:"Business Manager",

        age:"17 Years Old",

        section:"12 - STEM JUSTICE",

        tagline:"With Emman in charge, funds managed right and service bright! Your business manager leading with passion, budgeting smart, transparency is our rights!",

        facebook:"https://www.facebook.com/emman.botz",

        instagram:"https://www.instagram.com/Geo.zkii/",

        credential:"https://www.facebook.com/share/p/1EKV62tJ6h/?mibextid=wwXIfr"

    },


    "pio-male":{

        photo:"images/pio-male.png",

        name:"Albert Espiritu",

        position:"Public Information Officer (Male)",

        age:"17 Years Old",

        section:"12 - STEM INTEGRITY",

        tagline:"Kay Albert, Lagi kang Alert!",

        facebookName:"Albert Espiritu",

        facebook:"https://www.facebook.com/albert.espiritu1130",

        instagram:"https://www.instagram.com/yukiiees_/",

        credential:"https://www.facebook.com/share/p/1Ls1gNqoEu/?mibextid=wwXIfr"

    },


    "pio-female":{

        photo:"images/pio-female.png",

        name:"Xea Eunice M. Divina",

        position:"Public Information Officer (Female)",

        age:"16 Years Old",

        section:"11 - STEM BLOCK 3",

        tagline:"From headlines to hallways—Xea’s got you covered. Stay informed, stay connected, because communication shouldn’t be complicated.",

        facebook:"https://www.facebook.com/xeaeunice.divina",

        instagram:"https://www.instagram.com/eunieunxi_/",

        credential:"https://www.facebook.com/share/p/1JUVtms1b3/?mibextid=wwXIfr"

    },


    "po-male":{

        photo:"images/po-male.png",

        name:"Mohd. Sharif M. Mohd. Ariffin",

        position:"Peace Officer (Male)",

        age:"18 Years Old",

        section:"12 - STEM COMPETENCE",

        tagline:"Sa Partidong Heneral, Mission: Peace by Commander, Mohd Sharif",

        facebook:"https://www.facebook.com/hzskio",

        instagram:"https://www.instagram.com/hzskio/",

        credential:"https://www.facebook.com/share/p/1Lk7ztN2rd/?mibextid=wwXIfr"

    },


    "po-female":{

        photo:"images/po-female.png",

        name:"Mary Vine G. Sebastian",

        position:"Peace Officer (Female)",

        age:"16 Years Old",

        section:"11 BE BLOCK 3",

        tagline:"VINE on patrol and PEACE is the goal. In every step at a time, my leadership will shine. Vote wisely for your next PEACE OFFICER with discipline and dignity. Stand in line and choose VINE.",

        facebookName:"Mary Vine Sebastian",

        facebook:"https://www.facebook.com/vine.sebastian.3",

        instagram:"https://www.instagram.com/bunszbayn/",

        credential:"https://www.facebook.com/share/p/1G1m5SAUU2/?mibextid=wwXIfr"

    },
        "11-assh":{

        photo:"images/11-assh.png",

        name:"Frances C. Mondala",

        position:"Grade 11 ASSH Representative",

        age:"16 Years Old",

        section:"11 - ASSH BLOCK 2",

        tagline:"ASSHtag with Frances, you’ll always have the best. I’ll take care of you so you don’t have to stress.",

        facebook:"https://www.facebook.com/frances.mondala.3",

        instagram:"https://www.instagram.com/frnc._.z/",

        credential:"https://www.facebook.com/share/p/1EcH2FRayj/?mibextid=wwXIfr"

    },


    "11-be":{

        photo:"images/11-be.png",

        name:"Kyla Eumee F. Parumog",

        position:"Grade 11 BE Representative",

        age:"16 Years Old",

        section:"11 BE BLOCK 3",

        tagline:"Hear the plea, trust EUMEE—let’s BE united, heard, and free. Be the voice behind the choice, vote EUMEE for representative of 11 BE!",

        facebook:"https://www.facebook.com/xosaeia",

        instagram:"https://www.instagram.com/xosaeia/",

        credential: "https://www.facebook.com/share/1MXPjM2p1q/?mibextid=wwXIfr"
    },

    "11-stem":{

        photo:"images/11-stem.png",

        name:"Rowy Jr. T. Javier",

        position:"Grade 11 STEM Representative",

        age:"17 Years Old",

        section:"11 - STEM BLOCK 7",

        tagline:"Row, Row, Row your Vote, let your voices float, Vote Rowy for STEM Rep—Ready, Set, No Regrets! With passion, purpose, and integrity, let’s build a stronger STEM community!",

        facebook:"https://www.facebook.com/rowy.templonuevo.javier",

        instagram:"https://www.instagram.com/r_wsie/",

        credential:"https://www.facebook.com/share/p/1GKYTC6jN4/?mibextid=wwXIfr"

    },

    "12-abm": {

         photo: "images/12-abm.png",

         name: "Jairus Marti F. Tagufa",

         position: "Grade 12 ABM Representative",

         age: "17 Years Old",

         section: "12 - ABM SINCERITY ",

         tagline: "It's Jai bringing you the heat by taking the lead. Coming your way to bring out exellence, leadership, and most of all — compassion.",

         facebook: "https://www.facebook.com/profile.php?id=61576065938768",

         instagram: "https://www.instagram.com/",

         credential: "https://www.facebook.com/share/p/1HA6pu7tKZ/?mibextid=wwXIfr"

},


    "12-humss":{

        photo:"images/12-humss.png",

        name:"Claudin C. De Guzman",

        position:"Grade 12 HUMSS Representative",

        age:"16 Years Old",

        section:"12 - HUMSS WISDOM",

        tagline:"All In with Claudin—vote for Claudin as your Grade 12 HUMSS Representative, where every HUMSS student fits in.",

        facebookName:"De Guzman Claudin",

        facebook:"https://www.facebook.com/claudin.deguzmsnin",

        instagram:"https://www.instagram.com/dg_claudin/",

        credential: "https://www.facebook.com/share/1KRU9RJrY5/?mibextid=wwXIfr"
    },


    "12-stem":{

        photo:"images/12-stem.png",

        name:"Rhyan Figueroa",

        position:"Grade 12 STEM Representative",

        age:"17 Years Old",

        section:"12 - STEM JUSTICE",

        tagline:"Rhyan ang choice, dahil mahalaga ang bawat voice!",

        facebook:"https://www.facebook.com/search/top?q=Rhyan%20Figueroa",

        instagram:"https://www.instagram.com/rrhyancarlo/",

        credential:"https://www.facebook.com/share/p/1EH82Cuyyk/?mibextid=wwXIfr"

    }

};
/* ==========================================
   LOAD CANDIDATE
========================================== */

const candidate = candidates[candidateId];

if (!candidate) {

    window.location.href = "index.html";

}


/* ==========================================
   PAGE TITLE
========================================== */

document.title =
`${candidate.name} | THE GENERALS`;


/* ==========================================
   BASIC INFORMATION
========================================== */

candidatePhoto.src = candidate.photo;
candidatePhoto.alt = candidate.name;

candidateName.textContent = candidate.name;
candidatePosition.textContent = candidate.position;
candidateTagline.textContent = candidate.tagline;

candidateAge.textContent = candidate.age;
candidateSection.textContent = candidate.section;


/* ==========================================
   SOCIAL MEDIA
========================================== */

facebookLink.href = candidate.facebook;

if (candidate.facebookName) {

    facebookLink.textContent =
    candidate.facebookName;

} else {

    facebookLink.textContent = "Facebook";

}

instagramLink.href = candidate.instagram;

if (candidate.instagramHandle) {

    instagramLink.textContent =
    candidate.instagramHandle;

} else {

    instagramLink.textContent = "Instagram";

}


/* ==========================================
   CREDENTIALS
========================================== */

credentialButtonWrapper.hidden = false;

credentialLink.href = candidate.credential;

credentialLink.target = "_blank";

credentialLink.rel = "noopener noreferrer";

/* ==========================================
   OPEN LINKS SECURELY
========================================== */

facebookLink.rel = "noopener noreferrer";
instagramLink.rel = "noopener noreferrer";

if (!candidate.credentialImages) {

    credentialLink.rel = "noopener noreferrer";

}


/* ==========================================
   IMAGE FALLBACK
========================================== */

candidatePhoto.onerror = function () {

    this.src = "images/the-generals-logo.png";

};

/* ==========================================
   SCROLL TO TOP
========================================== */

window.scrollTo({

    top:0,
    behavior:"instant"

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log(

    `${candidate.name} profile loaded successfully.`

);