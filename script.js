// Data emosi & sub-emosi
const emotionData = {
    Sad: {
        sub: ["Feel Ignored", "Hopeless","Feel guilty"],
        images: {
            Feel_Ignored: "hy.jpg",
            Hopeless: ".jpg",
            Feel_Guilty: ""
        }
    },

    Angry: {
        sub: ["jealous", "posessive", "being insulted","being hostile toward someone"],
        images: {
            jealous: "img/kesal.jpg",
            posessive: "img/benci.jpg",
            being_insulted:"",
            being_hostile_toward_someone:""
        }
    },
    worriedafraid: {
        sub: ["overthink what people think about me", "keeping all your problems alone cause scared of being exposed", "surrender before you even try", "feel insecure"],
        images: {
            overthink_what_people_think_about_me: "img/senang.jpg",
            keepinng_all_your_problems_alone_cause_scared_of_being_exposed: "img/bangga.jpg",
            surrender_before_you_even_try:"",
            feel_insecure:""
        }

    },

     unfomfortable: {
        sub: ["avoid everything", "too tired","busy and pressured"],
        images: {
            avoid_everything: "img/kesal.jpg",
            too_tired: "img/benci.jpg",
            busy_and_pressured:""
        }       
    },

     shocked: {
        sub: ["betrayed", "confused", "amazed"],
        images: {
            betrayed: "img/senang.jpg",
            confused: "img/bangga.jpg",
            amazed:""
        }

    },

     tired: {
        sub: ["disgusted", "fed up people's behavior"],
        images: {
            disgusted: "img/senang.jpg",
            fed_up_peoples_behavior: "img/bangga.jpg"
        }

    }
}

// buka halaman sub-emosi
function openEmotion(name) {
    localStorage.setItem("emotion", name);
    window.location.href = "subemotion.html";
}

// load sub-emosi
if (window.location.pathname.includes("subemotion.html")) {
    const emotionName = localStorage.getItem("emotion");
    document.getElementById("title").textContent = "Emosi: " + emotionName;

    const list = document.getElementById("subEmotionList");
    emotionData[emotionName].sub.forEach(sub => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#" onclick="showImage('${emotionName}','${sub}')">${sub}</a>`;
        list.appendChild(li);
    });
}

// tampilkan gambar emosi
function showImage(emotion, subemotion) {
    const imgSrc = emotionData[emotion].images[subemotion];
    alert("Gambar akan ditampilkan: " + imgSrc); 
}