const translations = {

    de:{
    home:"Start",
    about:"Über uns",
    services:"Leistungen",
    team:"Geschäftsführungsteam",
    contact:"Kontakt",
    
    hero_title:"Wir bauen die Zukunft",
    hero_sub:"Ingenieurbüro & Bauunternehmen",
    
    about_title:"Über uns",
    about_1:"My Ingenieurs GmbH steht für moderne Ingenieurleistungen.",
    about_2:"Wir verbinden Planung, Statik und Technik.",
    about_3:"Ganzheitliche Projektumsetzung.",
    about_4:"Von der Idee bis zur Fertigstellung.",
    
    special_title:"Was uns besonders macht",
    special_1:"Integration aller Gewerke",
    special_2:"Planung + Statik + Ausführung",
    special_3:"Ein Ansprechpartner",
    special_4:"Effizienz",
    special_5:"Qualität",
    
    vision:"Ziel: führender Generalunternehmer in Deutschland",
    values:"Qualität • Verantwortung • Lösungen",
    
    services_title:"Unsere Leistungen",
    s1:"Planung",
    s2:"Statik & TGA",
    s3:"Brandschutz",
    s4:"Bauleitung",
    s5:"Bauausführung",
    s6:"Gutachten",
    
    contact_title:"Kontakt"
    },
    
    en:{
    home:"Home",
    about:"About",
    services:"Services",
    team:"Management Team",
    contact:"Contact",
    
    hero_title:"We build the future",
    hero_sub:"Engineering & Construction Company",
    
    about_title:"About Us",
    about_1:"Modern engineering company.",
    about_2:"We combine structure and planning.",
    about_3:"Full project execution.",
    about_4:"From concept to completion.",
    
    special_title:"What makes us special",
    special_1:"Integrated systems",
    special_2:"Planning + Engineering + Execution",
    special_3:"One contact person",
    special_4:"Efficiency",
    special_5:"Quality",
    
    vision:"Goal: leading general contractor in Germany",
    values:"Quality • Responsibility • Solutions",
    
    services_title:"Our Services",
    s1:"Planning",
    s2:"Structural & MEP",
    s3:"Fire protection",
    s4:"Site management",
    s5:"Construction",
    s6:"Reports",
    
    contact_title:"Contact"
    }
    };
    
    let lang="de";
    
    function setLang(l){
    lang=l;
    update();
    }
    
    function update(){
    document.querySelectorAll("[data-i18n]").forEach(el=>{
    let key=el.getAttribute("data-i18n");
    if(translations[lang][key]){
    el.innerText=translations[lang][key];
    }
    });
    }
    
    /* DARK MODE */
    function toggleTheme(){
    document.body.classList.toggle("dark");
    }
    
    /* INIT */
    window.onload=update;